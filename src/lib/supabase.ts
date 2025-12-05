import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env.local file.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false
  },
});

export const createServerSupabaseClient = () => {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

export const formatPhoneToE164 = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('1') && cleaned.length === 11) {
    return `+${cleaned}`;
  } else if (cleaned.length === 10) {
    return `+1${cleaned}`;
  }
  
  return cleaned.startsWith('1') ? `+${cleaned}` : `+1${cleaned}`;
};

export const formatPhoneForDisplay = (phone: string): string => {
  const cleaned = phone.replace(/^\+1/, '').replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  return phone;
};

export const formatPhoneForDatabase = (phone: string): string => {
  return phone.replace(/^\+1/, '').replace(/\D/g, '');
};

export const signInWithPhone = async (phone: string, userType?: 'client' | 'worker') => {
  try {
    const supabaseClient = createServerSupabaseClient();
    
    const { data, error } = await supabaseClient.auth.signInWithOtp({
      phone,
      options: {
        shouldCreateUser: true,
        data: userType ? { user_type: userType } : undefined,
      },
    });
    
    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
};

export const verifyPhoneOTP = async (phone: string, token: string) => {
  try {
    const supabaseClient = createServerSupabaseClient();
    
    const { data, error } = await supabaseClient.auth.verifyOtp({
      phone,
      token,
      type: 'sms',
    });
    
    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
};

const ensureClientRecordExists = async (userId: string, supabaseClient: any) => {
  try {
    const { data: existingClient, error: checkClientError } = await supabaseClient
      .from('clients')
      .select('id, user_id')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (existingClient && !checkClientError) {
      return existingClient;
    }
    
    const { data: newClient, error: clientError } = await supabaseClient
      .from('clients')
      .insert({ user_id: userId })
      .select()
      .single();
    
    if (clientError) {
      // If it's a duplicate error, try to fetch the existing record
      if (clientError.code === '23505') {
        const { data: existingClient2, error: fetchError } = await supabaseClient
          .from('clients')
          .select('id, user_id')
          .eq('user_id', userId)
          .maybeSingle();
        
        if (existingClient2 && !fetchError) {
          return existingClient2;
        }
      }
      
      // Don't fail - user is still created
      return null;
    } else {
      return newClient;
    }
  } catch (error) {
    return null;
  }
};

export const checkUserExists = async (userId: string, accessToken?: string) => {
  try {
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const usingServiceKey = !!supabaseServiceKey;
    
    const supabaseClient = createClient(supabaseUrl, clientKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: usingServiceKey ? {} : (accessToken ? {
          Authorization: `Bearer ${accessToken}`,
        } : {}),
      },
    });
    
    const { data, error } = await supabaseClient
      .from('all_users')
      .select('id, full_name, user_type, phone_number, email')
      .eq('id', userId)
      .maybeSingle();
    
    if (error) {
      if (usingServiceKey) {
        const { data: altData, error: altError } = await supabaseClient
          .from('all_users')
          .select('id, full_name, user_type, phone_number, email')
          .eq('id', userId)
          .limit(1);
        
        if (altData && altData.length > 0 && !altError) {
          return { exists: true, user: altData[0], error: null };
        }
      }
      
      return { exists: false, error };
    }
    
    if (!data) {
      return { exists: false, user: null, error: null };
    }
    
    const exists = !!data && !!data.id;
    
    return { exists, user: data, error: null };
  } catch (error) {
    return { exists: false, error };
  }
};

export const registerNewClient = async (userId: string, phoneNumber: string, accessToken: string) => {
  try {
    const cleanedPhone = phoneNumber.replace(/\D/g, '');
    if (cleanedPhone.length !== 10) {
      return { 
        data: null, 
        error: new Error(`Invalid phone number format. Expected 10 digits, got ${cleanedPhone.length}`) 
      };
    }
    
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const usingServiceKey = !!supabaseServiceKey;
    
    const supabaseClient = createClient(supabaseUrl, clientKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: usingServiceKey ? {} : {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    });
    
    const { data: existingUser, error: checkError } = await supabaseClient
      .from('all_users')
      .select('id, phone_number, user_type, full_name, email')
      .eq('id', userId)
      .maybeSingle();
    
    if (existingUser && !checkError) {
      // Ensure client record exists
      await ensureClientRecordExists(userId, supabaseClient);
      return { data: existingUser, error: null };
    }
    
    if (checkError) {
      const { data: userByPhone, error: phoneError } = await supabaseClient
        .from('all_users')
        .select('id, phone_number, user_type, full_name, email')
        .eq('phone_number', cleanedPhone)
        .maybeSingle();
      
      if (userByPhone && !phoneError) {
        await ensureClientRecordExists(userId, supabaseClient);
        return { data: userByPhone, error: null };
      }
      
      return { data: null, error: checkError };
    }
    
    const tempEmail = `temp-${userId}@qleanme.temp`;
    const userData = {
      id: userId,
      phone_number: cleanedPhone,
      user_type: 'client',
      full_name: '',
      email: tempEmail,
    };
    
    const { data: newUser, error: insertError } = await supabaseClient
      .from('all_users')
      .insert(userData)
      .select()
      .single();
    
    if (insertError) {
      if (insertError.code === '23505' || insertError.code === '23502') {
        const { data: existingUserById, error: findByIdError } = await supabaseClient
          .from('all_users')
          .select('id, phone_number, user_type, full_name, email')
          .eq('id', userId)
          .maybeSingle();
        
        if (existingUserById && !findByIdError) {
          await ensureClientRecordExists(userId, supabaseClient);
          return { data: existingUserById, error: null };
        }
        
        const { data: existingUserByPhone, error: findError } = await supabaseClient
          .from('all_users')
          .select('id, phone_number, user_type, full_name, email')
          .eq('phone_number', cleanedPhone)
          .maybeSingle();
        
        if (existingUserByPhone && !findError) {
          await ensureClientRecordExists(userId, supabaseClient);
          return { data: existingUserByPhone, error: null };
        }
      }
      
      return { data: null, error: insertError };
    }
    
    await ensureClientRecordExists(userId, supabaseClient);
    
    return { data: newUser, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const getServiceTypeByName = async (
  serviceTypeName: string,
  accessToken?: string
) => {
  try {
    // Use service role key if available, otherwise use access token
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const supabaseClient = createClient(supabaseUrl, clientKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: supabaseServiceKey ? {} : {
          Authorization: `Bearer ${accessToken || ''}`,
        },
      },
    });
    
    const nameMapping: Record<string, string[]> = {
      'regular cleaning': ['Standard House Cleaning', 'Regular Cleaning', 'Regular cleaning'],
      'regular': ['Standard House Cleaning', 'Regular Cleaning', 'Regular cleaning'],
      'standard house cleaning': ['Standard House Cleaning'],
      'deep cleaning': ['Deep Cleaning', 'Deep cleaning'],
      'deep': ['Deep Cleaning', 'Deep cleaning'],
      'move in/out cleaning': ['Move-in/Move-out Cleaning', 'Move-in/Move-out cleaning'],
      'move in/out': ['Move-in/Move-out Cleaning', 'Move-in/Move-out cleaning'],
      'move': ['Move-in/Move-out Cleaning', 'Move-in/Move-out cleaning'],
    };

    const normalizedName = serviceTypeName.toLowerCase().trim();
    const possibleNames = nameMapping[normalizedName] || [serviceTypeName];
    
    let data: { id: string; name: string } | null = null;
    let error: any = null;

    for (const nameToTry of possibleNames) {
      const { data: exactData, error: exactError } = await supabaseClient
        .from('service_types')
        .select('id, name')
        .eq('name', nameToTry)
        .single();

      if (!exactError && exactData) {
        data = exactData;
        error = null;
        break;
      }
    }

    if (error || !data) {
      for (const nameToTry of possibleNames) {
        const { data: caseData, error: caseError } = await supabaseClient
          .from('service_types')
          .select('id, name')
          .ilike('name', nameToTry)
          .single();
        
        if (!caseError && caseData) {
          data = caseData;
          error = null;
          break;
        }
      }
    }
    
    if (error || !data) {
      return { data: null, error: error || new Error(`Service type not found: ${serviceTypeName}`) };
    }
    
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const calculateCleaningDuration = (
  serviceType: string,
  bedrooms: number = 0,
  bathrooms: number = 0,
  otherRooms: number = 0,
  additionalServices: string[] = []
): number => {
  let baseTime = 120;

  const serviceTypeLower = serviceType.toLowerCase();
  
  if (serviceTypeLower.includes('move')) {
    baseTime = 180;
  } else if (serviceTypeLower.includes('deep')) {
    baseTime = 150;
  } else if (serviceTypeLower.includes('standard') || serviceTypeLower.includes('regular') || serviceTypeLower.includes('house')) {
    baseTime = 120;
  }

  const totalRooms = bedrooms + bathrooms + Math.max(0, otherRooms - 1);
  const additionalRoomTime = totalRooms * 30;

  let additionalServiceTime = 0;
  additionalServices.forEach(service => {
    if (service === 'Appliances Cleaning' || service === 'Appliance interior cleaning') {
      additionalServiceTime += 30;
    } else if (service === 'Windows Washing' || service === 'Window cleaning') {
      additionalServiceTime += 60;
    } else if (service === 'Pets Cleaning' || service === 'Pet cleanup services') {
      additionalServiceTime += 30;
    }
  });

  const totalTime = baseTime + additionalRoomTime + additionalServiceTime;

  const hasWindowsWashing = additionalServices.some(s => 
    s === 'Windows Washing' || s === 'Window cleaning'
  );
  const maxTime = hasWindowsWashing ? 420 : 360;

  const finalTime = Math.min(totalTime, maxTime);

  return finalTime;
};

export const addClientAddressForOrder = async (
  userId: string,
  address: {
    street_address: string;
    apartment?: string;
    city: string;
    province: string;
    postal_code: string;
    country: string;
    buzzer?: string;
    bedrooms?: number;
    bathrooms?: number;
    other_rooms?: number;
  },
  accessToken: string
) => {
  try {
    // Use service role key if available, otherwise use access token
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const supabaseClient = createClient(supabaseUrl, clientKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: supabaseServiceKey ? {} : {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    });
    
    let client = await ensureClientRecordExists(userId, supabaseClient);
    
    if (!client) {
      const { data: fetchedClient, error: fetchError } = await supabaseClient
        .from('clients')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (fetchedClient && !fetchError) {
        client = fetchedClient;
      } else {
        return { data: null, error: fetchError || new Error('Client profile not found and could not be created') };
      }
    }
    
    const addressData = {
      client_id: client.id,
      street_address: address.street_address,
      apartment: address.apartment || null,
      city: address.city,
      province: address.province,
      postal_code: address.postal_code,
      country: address.country,
      buzzer: address.buzzer || null,
      bedrooms: address.bedrooms || null,
      bathrooms: address.bathrooms || null,
      other_rooms: address.other_rooms || null,
      is_temporary: true,
      is_default: false,
      nickname: 'Order Address',
    };
    
    const { data, error } = await supabaseClient
      .from('client_addresses')
      .insert(addressData)
      .select()
      .single();
    
    if (error) {
      return { data: null, error };
    }
    
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const createCleaningOrder = async (
  userId: string,
  orderData: {
    address: {
      street_address: string;
      apartment?: string;
      city: string;
      province: string;
      postal_code: string;
      country: string;
      buzzer?: string;
      bedrooms?: number;
      bathrooms?: number;
      other_rooms?: number;
    };
    serviceTypeName: string;
    scheduledDate: string; // ISO datetime string
    totalPrice: number;
    specialInstructions?: string;
    additionalServices?: string[];
    paymentIntentId: string;
    bedrooms?: number;
    bathrooms?: number;
    otherRooms?: number;
  },
  accessToken: string
) => {
  try {
    // Use service role key if available, otherwise use access token
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const usingServiceKey = !!supabaseServiceKey;
    
    const supabaseClient = createClient(supabaseUrl, clientKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      global: {
        headers: usingServiceKey ? {} : {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    });
    
    let client = await ensureClientRecordExists(userId, supabaseClient);
    
    if (!client) {
      const { data: fetchedClient, error: fetchError } = await supabaseClient
        .from('clients')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (fetchedClient && !fetchError) {
        client = fetchedClient;
      } else {
        return { data: null, error: fetchError || new Error('Client profile not found and could not be created') };
      }
    }
    
    const addressResult = await addClientAddressForOrder(userId, orderData.address, accessToken);
    if (addressResult.error || !addressResult.data) {
      return { data: null, error: addressResult.error || new Error('Failed to create address') };
    }
    
    const addressId = addressResult.data.id;
    
    const serviceTypeResult = await getServiceTypeByName(orderData.serviceTypeName, accessToken);
    if (serviceTypeResult.error || !serviceTypeResult.data) {
      return { data: null, error: new Error(`Service type not found: ${orderData.serviceTypeName}`) };
    }
    
    const serviceTypeId = serviceTypeResult.data.id;
    
    const duration = calculateCleaningDuration(
      orderData.serviceTypeName,
      orderData.bedrooms || 0,
      orderData.bathrooms || 0,
      orderData.otherRooms || 0,
      orderData.additionalServices || []
    );
    
    const now = new Date().toISOString();
    const orderInsertData = {
      client_id: client.id,
      address_id: addressId,
      service_type_id: serviceTypeId,
      order_date: now.split('T')[0],
      scheduled_date: orderData.scheduledDate,
      scheduled_duration_minutes: duration,
      total_price: orderData.totalPrice,
      special_instructions: orderData.specialInstructions || null,
      payment_intent_id: orderData.paymentIntentId,
      status: 'pending',
      is_paid: true,
    };

    const { data: order, error: orderError } = await supabaseClient
      .from('cleaning_orders')
      .insert(orderInsertData)
      .select(`
        *,
        client:clients(*),
        address:client_addresses(*),
        service_type:service_types(*)
      `)
      .single();
    
    if (orderError) {
      return { data: null, error: orderError };
    }
    
    if (orderData.additionalServices && orderData.additionalServices.length > 0) {
      const { data: serviceTypes, error: serviceTypesError } = await supabaseClient
        .from('service_types')
        .select('id, name')
        .in('name', orderData.additionalServices);
      
      if (!serviceTypesError && serviceTypes && serviceTypes.length > 0) {
        const addonsToInsert = serviceTypes.map(serviceType => ({
          order_id: order.id,
          service_type_id: serviceType.id,
        }));
        
        await supabaseClient
          .from('orders_addons')
          .insert(addonsToInsert);
      }
    }
    
    return { data: order, error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) };
  }
};

