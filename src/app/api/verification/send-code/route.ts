import { NextRequest, NextResponse } from 'next/server';
import { signInWithPhone, formatPhoneToE164 } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { phone } = body;

        if (!phone) {
            return NextResponse.json(
                { error: 'Phone number is required' },
                { status: 400 }
            );
        }

        // Validate phone number format
        const digits = phone.replace(/\D/g, "").replace(/^1/, "");
        if (digits.length !== 10) {
            return NextResponse.json(
                { error: 'Invalid phone number format. Please enter a valid 10-digit phone number.' },
                { status: 400 }
            );
        }

        // Convert phone to E.164 format for Supabase
        const e164Phone = formatPhoneToE164(phone);
        console.log('📱 Sending OTP to:', e164Phone);

        // Send OTP via Supabase Auth
        const result = await signInWithPhone(e164Phone, 'client'); // Default to client for web portal

        if (result.error) {
            console.error('❌ Phone submission error:', result.error);
            
            // Handle specific Supabase errors
            let errorMessage = 'Failed to send verification code. Please try again.';
            
            if (result.error instanceof Error) {
                const errorMsg = result.error.message.toLowerCase();
                if (errorMsg.includes('for security purposes') || errorMsg.includes('rate limit')) {
                    errorMessage = 'Please wait a moment before requesting another code.';
                } else if (errorMsg.includes('phone number not confirmed') || errorMsg.includes('not allowed')) {
                    errorMessage = 'This phone number is not allowed. Please contact support.';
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

        console.log('✅ Verification code sent successfully');
        
        return NextResponse.json({
            success: true,
            message: 'Verification code sent',
        }, { status: 200 });

    } catch (error) {
        console.error('💥 Error sending verification code:', error);
        return NextResponse.json(
            { error: 'Internal server error. Please try again later.' },
            { status: 500 }
        );
    }
}

