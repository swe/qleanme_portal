import { NextRequest, NextResponse } from 'next/server';
import { verifyPhoneOTP, formatPhoneToE164, checkUserExists, registerNewClient, formatPhoneForDatabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { phone, code } = body;

        if (!phone || !code) {
            return NextResponse.json(
                { error: 'Phone number and code are required' },
                { status: 400 }
            );
        }

        // Validate code format (should be 6 digits)
        if (!/^\d{6}$/.test(code)) {
            return NextResponse.json(
                { error: 'Invalid code format. Please enter a 6-digit code.' },
                { status: 400 }
            );
        }

        // Convert phone to E.164 format for Supabase
        const e164Phone = formatPhoneToE164(phone);

        // Verify OTP via Supabase Auth
        const result = await verifyPhoneOTP(e164Phone, code);

        if (result.error) {
            // Handle specific Supabase errors
            let errorMessage = 'Invalid verification code. Please try again.';
            
            if (result.error instanceof Error) {
                const errorMsg = result.error.message.toLowerCase();
                if (errorMsg.includes('invalid') || errorMsg.includes('expired')) {
                    errorMessage = 'Invalid or expired verification code. Please request a new one.';
                } else {
                    errorMessage = result.error.message;
                }
            } else if (typeof result.error === 'object' && result.error !== null) {
                const errorObj = result.error as any;
                if (errorObj.message) {
                    errorMessage = errorObj.message;
                }
            }
            
            return NextResponse.json(
                { error: errorMessage },
                { status: 400 }
            );
        }
        
        // Check if user already exists in database
        if (result.data?.session?.user?.id) {
            const userId = result.data.session.user.id;
            const accessToken = result.data.session.access_token;
            
            const userCheck = await checkUserExists(userId, accessToken);
            
            if (userCheck.exists) {
                return NextResponse.json({
                    success: true,
                    message: 'Code verified successfully',
                    userExists: true,
                    session: {
                        access_token: result.data.session.access_token,
                        user: {
                            id: result.data.session.user.id,
                            phone: result.data.session.user.phone,
                        }
                    },
                }, { status: 200 });
            }
            
            // User doesn't exist, create new client
            const phoneForDb = formatPhoneForDatabase(e164Phone);
            
            const registrationResult = await registerNewClient(
                userId,
                phoneForDb,
                result.data.session.access_token
            );
            
            if (registrationResult.error) {
                // Still return success - user is verified, registration can be retried
                return NextResponse.json({
                    success: true,
                    message: 'Code verified successfully, but user registration failed',
                    userExists: false,
                    registrationError: true,
                    registrationErrorMessage: (registrationResult.error as any)?.message,
                    session: {
                        access_token: result.data.session.access_token,
                        user: {
                            id: result.data.session.user.id,
                            phone: result.data.session.user.phone,
                        }
                    },
                }, { status: 200 });
            }
        }
        
        // Return session data if available
        return NextResponse.json({
            success: true,
            message: 'Code verified successfully',
            userExists: false,
            session: result.data?.session ? {
                access_token: result.data.session.access_token,
                user: {
                    id: result.data.session.user.id,
                    phone: result.data.session.user.phone,
                }
            } : null,
        }, { status: 200 });

    } catch (error) {
        return NextResponse.json(
            { error: 'Internal server error. Please try again later.' },
            { status: 500 }
        );
    }
}

