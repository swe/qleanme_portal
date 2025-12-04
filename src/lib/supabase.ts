import { createClient } from '@supabase/supabase-js';

// Validate environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Optional, for admin operations

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env.local file.'
  );
}

// Warn if service key is not set (important for production)
if (!supabaseServiceKey) {
  console.warn('⚠️ SUPABASE_SERVICE_ROLE_KEY is not set. Some operations may fail due to RLS policies.');
  console.warn('⚠️ Please set SUPABASE_SERVICE_ROLE_KEY in your environment variables for production.');
}

// Initialize Supabase client for client-side usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false
  },
});

// Server-side Supabase client (for API routes)
export const createServerSupabaseClient = () => {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

// Utility functions for phone number formatting
export const formatPhoneToE164 = (phone: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Add +1 prefix if not present
  if (cleaned.startsWith('1') && cleaned.length === 11) {
    return `+${cleaned}`;
  } else if (cleaned.length === 10) {
    return `+1${cleaned}`;
  }
  
  // If already has country code, just add +
  return cleaned.startsWith('1') ? `+${cleaned}` : `+1${cleaned}`;
};

export const formatPhoneForDisplay = (phone: string): string => {
  // Handle E.164 format (+1XXXXXXXXXX) and convert to (XXX) XXX-XXXX
  const cleaned = phone.replace(/^\+1/, '').replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  return phone;
};

export const formatPhoneForDatabase = (phone: string): string => {
  // Convert E.164 format to just digits (no +1 prefix)
  return phone.replace(/^\+1/, '').replace(/\D/g, '');
};

// Authentication functions
export const signInWithPhone = async (phone: string, userType?: 'client' | 'worker') => {
  try {
    console.log('📱 Signing in with phone:', phone, 'User type:', userType);
    
    const supabaseClient = createServerSupabaseClient();
    
    const { data, error } = await supabaseClient.auth.signInWithOtp({
      phone,
      options: {
        shouldCreateUser: true,
        data: userType ? { user_type: userType } : undefined, // Pass user type as metadata
      },
    });
    
    console.log('📱 Auth response:', data ? 'Success' : 'Failed', error ? error.message : '');
    
    return { data, error };
  } catch (error) {
    console.error('Error in signInWithPhone:', error);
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
    console.error('Error in verifyPhoneOTP:', error);
    return { data: null, error };
  }
};

// Helper function to ensure client record exists
const ensureClientRecordExists = async (userId: string, supabaseClient: any) => {
  try {
    // Check if client record already exists
    const { data: existingClient, error: checkClientError } = await supabaseClient
      .from('clients')
      .select('id, user_id')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (existingClient && !checkClientError) {
      console.log('✅ Client record already exists:', { id: existingClient.id, user_id: existingClient.user_id });
      return existingClient;
    }
    
    // Create client record if it doesn't exist
    console.log('📝 Creating client record...');
    const { data: newClient, error: clientError } = await supabaseClient
      .from('clients')
      .insert({ user_id: userId })
      .select()
      .single();
    
    if (clientError) {
      // If it's a duplicate error, try to fetch the existing record
      if (clientError.code === '23505') {
        console.log('⚠️ Client record already exists (duplicate key), fetching...');
        const { data: existingClient2, error: fetchError } = await supabaseClient
          .from('clients')
          .select('id, user_id')
          .eq('user_id', userId)
          .maybeSingle();
        
        if (existingClient2 && !fetchError) {
          console.log('✅ Found existing client record:', existingClient2);
          return existingClient2;
        }
      }
      
      console.error('❌ Error creating client record:', clientError);
      console.error('❌ Error code:', clientError.code);
      console.error('❌ Error message:', clientError.message);
      // Don't fail - user is still created
      return null;
    } else {
      console.log('✅ Client record created:', { id: newClient?.id, user_id: newClient?.user_id });
      return newClient;
    }
  } catch (error) {
    console.error('💥 Error in ensureClientRecordExists:', error);
    return null;
  }
};

// Check if user exists in database
export const checkUserExists = async (userId: string, accessToken?: string) => {
  try {
    console.log('🔍 Checking if user exists:', userId);
    console.log('🔑 Service key available:', !!supabaseServiceKey);
    console.log('🔑 Access token available:', !!accessToken);
    
    // Use service role key if available (bypasses RLS), otherwise use anon key with access token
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
    
    // Check if user exists in all_users table
    // Use maybeSingle() instead of single() to avoid errors when no rows found
    const { data, error } = await supabaseClient
      .from('all_users')
      .select('id, full_name, user_type, phone_number, email')
      .eq('id', userId)
      .maybeSingle();
    
    if (error) {
      // Other errors (RLS, permissions, etc.)
      console.error('❌ Error checking user existence:', error);
      console.error('❌ Error code:', error.code);
      console.error('❌ Error message:', error.message);
      console.error('❌ Error details:', (error as any)?.details);
      console.error('❌ Error hint:', (error as any)?.hint);
      
      // If we have service key but still get error, it might be a different issue
      // Try alternative approach - check auth.users table
      if (usingServiceKey) {
        console.log('🔄 Service key available but query failed, trying alternative check...');
        // Try without .single() to see if we get any results
        const { data: altData, error: altError } = await supabaseClient
          .from('all_users')
          .select('id, full_name, user_type, phone_number, email')
          .eq('id', userId)
          .limit(1);
        
        if (altData && altData.length > 0 && !altError) {
          console.log('✅ Found user with alternative query:', altData[0]);
          return { exists: true, user: altData[0], error: null };
        }
      }
      
      return { exists: false, error };
    }
    
    // If no data and no error, user doesn't exist
    if (!data) {
      console.log('ℹ️ User not found in database');
      return { exists: false, user: null, error: null };
    }
    
    console.log('📋 User data found:', { 
      id: data?.id, 
      hasFullName: !!data?.full_name, 
      fullName: data?.full_name,
      phoneNumber: data?.phone_number,
      userType: data?.user_type
    });
    
    // User exists if we got data (regardless of full_name - user might be in the process of registration)
    const exists = !!data && !!data.id;
    
    console.log('✅ User exists check result:', exists);
    
    return { exists, user: data, error: null };
  } catch (error) {
    console.error('💥 Error in checkUserExists:', error);
    return { exists: false, error };
  }
};

// Register new client user (simplified version for web portal)
export const registerNewClient = async (userId: string, phoneNumber: string, accessToken: string) => {
  try {
    console.log('📝 Registering new client:', { 
      userId, 
      phoneNumber,
      phoneNumberLength: phoneNumber?.length,
      hasServiceKey: !!supabaseServiceKey,
      hasAccessToken: !!accessToken 
    });
    
    // Validate phone number format (should be digits only, no +1 prefix)
    const cleanedPhone = phoneNumber.replace(/\D/g, '');
    if (cleanedPhone.length !== 10) {
      console.error('❌ Invalid phone number format:', phoneNumber, '-> cleaned:', cleanedPhone);
      return { 
        data: null, 
        error: new Error(`Invalid phone number format. Expected 10 digits, got ${cleanedPhone.length}`) 
      };
    }
    
    // Use service role key if available (bypasses RLS), otherwise use access token
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const usingServiceKey = !!supabaseServiceKey;
    
    console.log('🔑 Using client key type:', usingServiceKey ? 'SERVICE_ROLE_KEY' : 'ANON_KEY');
    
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
    
    // Check if user record already exists in all_users table
    console.log('🔍 Checking if user already exists in all_users...');
    const { data: existingUser, error: checkError } = await supabaseClient
      .from('all_users')
      .select('id, phone_number, user_type, full_name, email')
      .eq('id', userId)
      .maybeSingle();
    
    if (existingUser && !checkError) {
      console.log('⚠️ User already exists in all_users:', existingUser);
      // Ensure client record exists
      await ensureClientRecordExists(userId, supabaseClient);
      return { data: existingUser, error: null };
    }
    
    if (checkError) {
      console.error('❌ Error checking existing user:', checkError);
      // Try to find by phone number as fallback
      console.log('🔄 Trying to find user by phone number as fallback...');
      const { data: userByPhone, error: phoneError } = await supabaseClient
        .from('all_users')
        .select('id, phone_number, user_type, full_name, email')
        .eq('phone_number', cleanedPhone)
        .maybeSingle();
      
      if (userByPhone && !phoneError) {
        console.log('✅ Found user by phone number:', userByPhone);
        await ensureClientRecordExists(userId, supabaseClient);
        return { data: userByPhone, error: null };
      }
      
      // If we still have an error and no user found, return the error
      return { data: null, error: checkError };
    }
    
    // Create user record in all_users table
    // Use temporary unique email based on userId to satisfy NOT NULL constraint
    // Email will be updated later when user provides it
    const tempEmail = `temp-${userId}@qleanme.temp`;
    const userData = {
      id: userId,
      phone_number: cleanedPhone, // Format: digits only (no +1 prefix)
      user_type: 'client',
      full_name: '', // Will be filled later in the app
      email: tempEmail, // Temporary unique email to satisfy NOT NULL constraint
    };
    
    console.log('📝 Inserting user data:', userData);
    
    const { data: newUser, error: insertError } = await supabaseClient
      .from('all_users')
      .insert(userData)
      .select()
      .single();
    
    if (insertError) {
      console.error('❌ Error inserting into all_users:', insertError);
      console.error('❌ Error code:', insertError.code);
      console.error('❌ Error message:', insertError.message);
      console.error('❌ Error details:', insertError.details);
      console.error('❌ Error hint:', insertError.hint);
      
      // If it's a duplicate key error or NOT NULL constraint error, try to find the existing user
      if (insertError.code === '23505' || insertError.code === '23502') {
        console.log(`🔄 ${insertError.code === '23505' ? 'Duplicate key' : 'NOT NULL constraint'} error - trying to find existing user...`);
        
        // Try by ID first
        const { data: existingUserById, error: findByIdError } = await supabaseClient
          .from('all_users')
          .select('id, phone_number, user_type, full_name, email')
          .eq('id', userId)
          .maybeSingle();
        
        if (existingUserById && !findByIdError) {
          console.log('✅ Found existing user by ID after error:', existingUserById);
          await ensureClientRecordExists(userId, supabaseClient);
          return { data: existingUserById, error: null };
        }
        
        // Try by phone number
        const { data: existingUserByPhone, error: findError } = await supabaseClient
          .from('all_users')
          .select('id, phone_number, user_type, full_name, email')
          .eq('phone_number', cleanedPhone)
          .maybeSingle();
        
        if (existingUserByPhone && !findError) {
          console.log('✅ Found existing user by phone after error:', existingUserByPhone);
          await ensureClientRecordExists(userId, supabaseClient);
          return { data: existingUserByPhone, error: null };
        }
      }
      
      return { data: null, error: insertError };
    }
    
    console.log('✅ all_users record created:', { 
      id: newUser?.id, 
      phone_number: newUser?.phone_number,
      user_type: newUser?.user_type 
    });
    
    // Ensure client record exists
    await ensureClientRecordExists(userId, supabaseClient);
    
    console.log('✅ Client registration completed successfully');
    return { data: newUser, error: null };
  } catch (error) {
    console.error('💥 Error in registerNewClient:', error);
    if (error instanceof Error) {
      console.error('💥 Error message:', error.message);
      console.error('💥 Error stack:', error.stack);
    }
    return { data: null, error };
  }
};

// Get service type ID by name (case-insensitive with fallback and name mapping)
export const getServiceTypeByName = async (
  serviceTypeName: string,
  accessToken?: string
) => {
  try {
    console.log('🔍 Looking up service type:', serviceTypeName);
    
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
    
    // Map common UI names to database names (as used in RNRNRN)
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

    // Get normalized search term
    const normalizedName = serviceTypeName.toLowerCase().trim();
    const possibleNames = nameMapping[normalizedName] || [serviceTypeName];

    console.log('🔍 Trying names:', possibleNames);
    
    // Try exact matches first (including mapped names)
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
        console.log(`✅ Found service type (exact match: "${nameToTry}"):`, data);
        break;
      }
    }

    // If exact match failed, try case-insensitive
    if (error || !data) {
      console.log('⚠️ Exact match not found, trying case-insensitive...');
      for (const nameToTry of possibleNames) {
        const { data: caseData, error: caseError } = await supabaseClient
          .from('service_types')
          .select('id, name')
          .ilike('name', nameToTry)
          .single();
        
        if (!caseError && caseData) {
          data = caseData;
          error = null;
          console.log(`✅ Found service type (case-insensitive: "${nameToTry}"):`, data);
          break;
        }
      }
    }
    
    if (error || !data) {
      console.error('❌ Error finding service type:', error);
      console.error('❌ Searched for:', serviceTypeName);
      console.error('❌ Tried variations:', possibleNames);
      // List all available service types for debugging
      const { data: allServices } = await supabaseClient
        .from('service_types')
        .select('name, is_active')
        .eq('is_active', true);
      console.log('📋 Available active service types:', allServices?.map(s => s.name));
      return { data: null, error: error || new Error(`Service type not found: ${serviceTypeName}`) };
    }
    
    console.log('✅ Found service type:', data);
    return { data, error: null };
  } catch (error) {
    console.error('❌ Exception finding service type:', error);
    return { data: null, error };
  }
};

// Calculate cleaning duration
export const calculateCleaningDuration = (
  serviceType: string,
  bedrooms: number = 0,
  bathrooms: number = 0,
  otherRooms: number = 0,
  additionalServices: string[] = []
): number => {
  // Base times by service type (in minutes)
  let baseTime = 120; // Default for Standard House Cleaning

  const serviceTypeLower = serviceType.toLowerCase();
  
  if (serviceTypeLower.includes('move')) {
    baseTime = 180;
  } else if (serviceTypeLower.includes('deep')) {
    baseTime = 150;
  } else if (serviceTypeLower.includes('standard') || serviceTypeLower.includes('regular') || serviceTypeLower.includes('house')) {
    baseTime = 120;
  }

  // Add time for additional rooms
  const totalRooms = bedrooms + bathrooms + Math.max(0, otherRooms - 1); // First other room is +0
  const additionalRoomTime = totalRooms * 30;

  // Add time for additional services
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

  // Calculate total time
  const totalTime = baseTime + additionalRoomTime + additionalServiceTime;

  // Apply maximum limits
  const hasWindowsWashing = additionalServices.some(s => 
    s === 'Windows Washing' || s === 'Window cleaning'
  );
  const maxTime = hasWindowsWashing ? 420 : 360;

  const finalTime = Math.min(totalTime, maxTime);

  return finalTime;
};

// Add client address (for order creation)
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
    console.log('🏠 Adding client address for order:', address);
    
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
    
    // Get client ID - ensure it exists
    let client = await ensureClientRecordExists(userId, supabaseClient);
    
    if (!client) {
      // Try to fetch it again
      const { data: fetchedClient, error: fetchError } = await supabaseClient
        .from('clients')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (fetchedClient && !fetchError) {
        client = fetchedClient;
      } else {
        console.error('❌ Client not found when creating address:', {
          userId,
          error: fetchError,
          errorCode: (fetchError as any)?.code,
          errorMessage: (fetchError as any)?.message,
        });
        return { data: null, error: fetchError || new Error('Client profile not found and could not be created') };
      }
    }
    
    console.log('✅ Client found/created for address creation:', client.id);
    
    // Create temporary address for order
    const addressData = {
      client_id: client.id,
      street_address: address.street_address,
      apartment: address.apartment || null,
      city: address.city,
      province: address.province,
      postal_code: address.postal_code,
      country: address.country,
      buzzer: address.buzzer || null,
      bedroms: address.bedrooms || null, // Note: typo in DB field name
      bathrooms: address.bathrooms || null,
      other_rooms: address.other_rooms || null,
      is_temporary: true, // Always temporary for web orders
      is_default: false,
      nickname: 'Order Address',
    };
    
    const { data, error } = await supabaseClient
      .from('client_addresses')
      .insert(addressData)
      .select()
      .single();
    
    if (error) {
      console.error('❌ Error creating address:', {
        error,
        errorCode: (error as any)?.code,
        errorMessage: (error as any)?.message,
        errorDetails: (error as any)?.details,
        errorHint: (error as any)?.hint,
        addressData,
      });
      return { data: null, error };
    }
    
    console.log('✅ Address created successfully:', data.id);
    return { data, error: null };
  } catch (error) {
    console.error('💥 Error adding client address:', error);
    return { data: null, error };
  }
};

// Create cleaning order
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
    console.log('📝 Creating cleaning order:', {
      userId,
      hasServiceKey: !!supabaseServiceKey,
      serviceTypeName: orderData.serviceTypeName,
      totalPrice: orderData.totalPrice,
      hasAddress: !!orderData.address,
    });
    
    // Use service role key if available, otherwise use access token
    const clientKey = supabaseServiceKey || supabaseAnonKey;
    const usingServiceKey = !!supabaseServiceKey;
    
    console.log('🔑 Using client key type:', usingServiceKey ? 'SERVICE_ROLE_KEY' : 'ANON_KEY');
    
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
    
    // Get client ID - ensure it exists
    console.log('🔍 Looking up client for user:', userId);
    let client = await ensureClientRecordExists(userId, supabaseClient);
    
    if (!client) {
      // Try to fetch it again
      const { data: fetchedClient, error: fetchError } = await supabaseClient
        .from('clients')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      
      if (fetchedClient && !fetchError) {
        client = fetchedClient;
      } else {
        console.error('❌ Client not found and could not be created:', {
          userId,
          error: fetchError,
          errorCode: (fetchError as any)?.code,
          errorMessage: (fetchError as any)?.message,
        });
        return { data: null, error: fetchError || new Error('Client profile not found and could not be created') };
      }
    }
    
    console.log('✅ Client found/created:', client.id);
    
    // Create address
    const addressResult = await addClientAddressForOrder(userId, orderData.address, accessToken);
    if (addressResult.error || !addressResult.data) {
      console.error('❌ Failed to create address:', addressResult.error);
      return { data: null, error: addressResult.error || new Error('Failed to create address') };
    }
    
    const addressId = addressResult.data.id;
    console.log('✅ Address created:', addressId);
    
    // Get service type ID
    const serviceTypeResult = await getServiceTypeByName(orderData.serviceTypeName, accessToken);
    if (serviceTypeResult.error || !serviceTypeResult.data) {
      console.error('❌ Service type not found:', orderData.serviceTypeName);
      return { data: null, error: new Error(`Service type not found: ${orderData.serviceTypeName}`) };
    }
    
    const serviceTypeId = serviceTypeResult.data.id;
    console.log('✅ Service type ID found:', serviceTypeId);
    
    // Calculate duration
    const duration = calculateCleaningDuration(
      orderData.serviceTypeName,
      orderData.bedrooms || 0,
      orderData.bathrooms || 0,
      orderData.otherRooms || 0,
      orderData.additionalServices || []
    );
    console.log('🕐 Calculated duration:', duration, 'minutes');
    
    // Prepare order data
    const now = new Date().toISOString();
    const orderInsertData = {
      client_id: client.id,
      address_id: addressId,
      service_type_id: serviceTypeId,
      order_date: now.split('T')[0], // Date only (YYYY-MM-DD)
      scheduled_date: orderData.scheduledDate,
      scheduled_duration_minutes: duration,
      total_price: orderData.totalPrice,
      special_instructions: orderData.specialInstructions || null,
      payment_intent_id: orderData.paymentIntentId,
      status: 'pending',
      is_paid: true, // Payment already completed
    };

    console.log('📝 Inserting order with data:', JSON.stringify(orderInsertData, null, 2));

    // Create order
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
      console.error('❌ Error creating order:', orderError);
      console.error('❌ Error code:', (orderError as any)?.code);
      console.error('❌ Error message:', (orderError as any)?.message);
      console.error('❌ Error details:', (orderError as any)?.details);
      console.error('❌ Error hint:', (orderError as any)?.hint);
      console.error('❌ Full error object:', JSON.stringify(orderError, null, 2));
      console.error('❌ Order data that failed:', JSON.stringify(orderInsertData, null, 2));
      return { data: null, error: orderError };
    }
    
    console.log('✅ Order created successfully:', order.id);
    
    // Add additional services if provided
    if (orderData.additionalServices && orderData.additionalServices.length > 0) {
      console.log('🔧 Adding additional services:', orderData.additionalServices);
      
      const { data: serviceTypes, error: serviceTypesError } = await supabaseClient
        .from('service_types')
        .select('id, name')
        .in('name', orderData.additionalServices);
      
      if (serviceTypesError) {
        console.error('❌ Error fetching service types:', serviceTypesError);
      } else if (serviceTypes && serviceTypes.length > 0) {
        const addonsToInsert = serviceTypes.map(serviceType => ({
          order_id: order.id,
          service_type_id: serviceType.id,
        }));
        
        const { error: addonsError } = await supabaseClient
          .from('orders_addons')
          .insert(addonsToInsert);
        
        if (addonsError) {
          console.error('❌ Error adding additional services:', addonsError);
        } else {
          console.log('✅ Additional services added successfully');
        }
      }
    }
    
    return { data: order, error: null };
  } catch (error) {
    console.error('💥 Error creating cleaning order:', error);
    if (error instanceof Error) {
      console.error('💥 Error message:', error.message);
      console.error('💥 Error stack:', error.stack);
    }
    return { data: null, error: error instanceof Error ? error : new Error(String(error)) };
  }
};

