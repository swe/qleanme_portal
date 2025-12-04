import { NextRequest, NextResponse } from 'next/server';
import { createCleaningOrder } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { 
            userId, 
            accessToken, 
            orderData,
            paymentIntentId 
        } = body;

        console.log('📦 Received order creation request:', {
            hasUserId: !!userId,
            userId: userId,
            hasAccessToken: !!accessToken,
            accessTokenLength: accessToken?.length,
            hasOrderData: !!orderData,
            hasPaymentIntentId: !!paymentIntentId,
            paymentIntentId: paymentIntentId,
            orderDataKeys: orderData ? Object.keys(orderData) : [],
            orderDataCleaning: orderData?.cleaning,
            orderDataServiceAddress: orderData?.serviceAddress,
            orderDataBedrooms: orderData?.bedrooms,
            orderDataBathrooms: orderData?.bathrooms,
        });

        if (!userId || !accessToken || !orderData || !paymentIntentId) {
            console.error('❌ Missing required fields:', {
                userId: !!userId,
                accessToken: !!accessToken,
                orderData: !!orderData,
                paymentIntentId: !!paymentIntentId,
            });
            return NextResponse.json(
                { error: 'Missing required fields: userId, accessToken, orderData, paymentIntentId' },
                { status: 400 }
            );
        }

        // Parse address from serviceAddress string
        // Format: "Street, City, ZIP" or "Street, City, Province ZIP" or "Street, City, Province, ZIP"
        const parseAddress = (addressString: string): {
            street_address: string;
            city: string;
            province: string;
            postal_code: string;
            country: string;
            apartment?: string;
            buzzer?: string;
        } => {
            if (!addressString || addressString.trim() === '') {
                return {
                    street_address: '',
                    city: 'Vancouver',
                    province: 'BC',
                    postal_code: '',
                    country: 'Canada',
                };
            }
            
            const parts = addressString.split(',').map(p => p.trim()).filter(p => p);
            
            // Try to extract postal code (Canadian format: A1A 1A1 or A1A1A1)
            const postalCodeMatch = addressString.match(/\b([A-Z]\d[A-Z]\s?\d[A-Z]\d)\b/i);
            const postalCode = postalCodeMatch ? postalCodeMatch[1].replace(/\s/g, '').toUpperCase() : '';
            
            // Remove postal code from parts
            const partsWithoutPostal = parts.map(p => p.replace(/\b[A-Z]\d[A-Z]\s?\d[A-Z]\d\b/i, '').trim()).filter(p => p);
            
            // Extract province if present (BC, ON, etc.)
            let province = 'BC';
            const provinceMatch = addressString.match(/\b(BC|ON|AB|QC|MB|SK|NS|NB|NL|PE|YT|NT|NU)\b/i);
            if (provinceMatch) {
                province = provinceMatch[1].toUpperCase();
            }
            
            return {
                street_address: partsWithoutPostal[0] || addressString,
                city: partsWithoutPostal[1] || 'Vancouver',
                province: province,
                postal_code: postalCode || '',
                country: 'Canada',
            };
        };

        const parsedAddress = parseAddress(orderData.serviceAddress || '');
        
        // Add apartment and buzzer from orderData if provided
        if (orderData.apartment) {
            parsedAddress.apartment = orderData.apartment;
        }
        if (orderData.buzzer) {
            parsedAddress.buzzer = orderData.buzzer;
        }

        // Map cleaning type to service type name (must match database exactly)
        const getServiceTypeName = (cleaning: string) => {
            const cleaningLower = cleaning.toLowerCase();
            if (cleaningLower.includes('regular')) {
                return 'Standard House Cleaning'; // As used in RNRNRN project
            } else if (cleaningLower.includes('deep')) {
                return 'Deep Cleaning';
            } else if (cleaningLower.includes('move')) {
                return 'Move-in/Move-out Cleaning';
            }
            return 'Standard House Cleaning'; // Default
        };

        // Map addon IDs to service names (must match database exactly as in RNRNRN)
        const mapAddonNames = (addonIds: string[]): string[] => {
            const addonMap: Record<string, string> = {
                'windows': 'Windows Washing', // As used in RNRNRN
                'appliances': 'Appliances Cleaning', // As used in RNRNRN
                'pet': 'Pets Cleaning', // As used in RNRNRN
            };
            
            return addonIds
                .map(id => addonMap[id])
                .filter(Boolean) as string[];
        };

        // Combine date and time into ISO datetime string
        const combineDateTime = (date: string, time: string): string => {
            // Date format: YYYY-MM-DD
            // Time format: "X:XX AM/PM"
            const [timePart, period] = time.split(' ');
            const [hours, minutes] = timePart.split(':').map(Number);
            
            let hour24 = hours;
            if (period === 'PM' && hours !== 12) hour24 += 12;
            if (period === 'AM' && hours === 12) hour24 = 0;
            
            return `${date}T${hour24.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
        };

        const serviceTypeName = getServiceTypeName(orderData.cleaning || 'Regular cleaning');
        const scheduledDate = combineDateTime(orderData.serviceDate, orderData.serviceTime);
        const additionalServices = mapAddonNames(orderData.selectedAddons || []);

        console.log('📋 Prepared order data:', {
            serviceTypeName,
            scheduledDate,
            additionalServices,
            parsedAddress,
            bedrooms: orderData.bedrooms,
            bathrooms: orderData.bathrooms,
            otherRooms: orderData.otherRooms,
            totalPrice: orderData.totalPrice,
        });

        // Create order
        const result = await createCleaningOrder(
            userId,
            {
                address: {
                    ...parsedAddress,
                    bedrooms: orderData.bedrooms,
                    bathrooms: orderData.bathrooms,
                    other_rooms: orderData.otherRooms,
                },
                serviceTypeName,
                scheduledDate,
                totalPrice: parseFloat(orderData.totalPrice),
                specialInstructions: orderData.description || undefined,
                additionalServices,
                paymentIntentId,
                bedrooms: orderData.bedrooms,
                bathrooms: orderData.bathrooms,
                otherRooms: orderData.otherRooms,
            },
            accessToken
        );

        if (result.error) {
            console.error('❌ Error creating order:', result.error);
            console.error('❌ Error type:', typeof result.error);
            console.error('❌ Error details:', JSON.stringify(result.error, null, 2));
            
            // Extract detailed error information
            let errorMessage = 'Failed to create order';
            let errorDetails: any = null;
            
            if (result.error instanceof Error) {
                errorMessage = result.error.message;
                errorDetails = {
                    message: result.error.message,
                    name: result.error.name,
                    stack: result.error.stack,
                };
            } else if (typeof result.error === 'object' && result.error !== null) {
                const errorObj = result.error as any;
                errorMessage = errorObj.message || errorMessage;
                errorDetails = {
                    code: errorObj.code,
                    message: errorObj.message,
                    details: errorObj.details,
                    hint: errorObj.hint,
                };
            }
            
            return NextResponse.json(
                { 
                    error: errorMessage,
                    details: errorDetails,
                },
                { status: 500 }
            );
        }

        console.log('✅ Order created successfully:', result.data?.id);
        
        return NextResponse.json({
            success: true,
            order: result.data,
        }, { status: 200 });

    } catch (error) {
        console.error('💥 Error in create order API:', error);
        return NextResponse.json(
            { error: 'Internal server error. Please try again later.' },
            { status: 500 }
        );
    }
}

