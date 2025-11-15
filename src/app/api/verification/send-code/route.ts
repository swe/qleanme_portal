import { NextRequest, NextResponse } from 'next/server';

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

        // Validate phone number format (should be +1 (XXX) XXX-XXXX)
        const digits = phone.replace(/\D/g, "").replace(/^1/, "");
        if (digits.length !== 10) {
            return NextResponse.json(
                { error: 'Invalid phone number format' },
                { status: 400 }
            );
        }

        // TODO: Integrate with SMS service (Twilio, AWS SNS, etc.)
        // For now, we'll generate a code and log it (in production, send via SMS)
        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        
        // In production, you would:
        // 1. Store the code in a database/cache with phone number and expiration
        // 2. Send SMS via Twilio, AWS SNS, or similar service
        // 3. Return success response
        
        console.log(`Verification code for ${phone}: ${verificationCode}`);
        
        // For development: you might want to return the code in development mode
        // In production, never return the code in the response
        const isDevelopment = process.env.NODE_ENV === 'development';
        
        return NextResponse.json({
            success: true,
            message: 'Verification code sent',
            ...(isDevelopment && { code: verificationCode }), // Only in development
        }, { status: 200 });

    } catch (error) {
        console.error('Error sending verification code:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

