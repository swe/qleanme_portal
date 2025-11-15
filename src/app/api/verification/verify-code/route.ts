import { NextRequest, NextResponse } from 'next/server';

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
                { error: 'Invalid code format' },
                { status: 400 }
            );
        }

        // TODO: Verify code against stored code in database/cache
        // For now, we'll accept any 6-digit code in development
        // In production, you would:
        // 1. Retrieve the stored code for this phone number
        // 2. Check if it matches and hasn't expired
        // 3. Mark the phone as verified
        // 4. Return success or failure
        
        const isDevelopment = process.env.NODE_ENV === 'development';
        
        // In development, accept any 6-digit code
        // In production, implement proper verification
        if (isDevelopment) {
            return NextResponse.json({
                success: true,
                message: 'Code verified successfully',
            }, { status: 200 });
        }

        // Production verification logic would go here
        // For now, return error in production until SMS service is integrated
        return NextResponse.json(
            { error: 'Verification service not fully configured' },
            { status: 503 }
        );

    } catch (error) {
        console.error('Error verifying code:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

