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
        // For now, we'll accept any 6-digit code for development/testing
        // In production, you would:
        // 1. Retrieve the stored code for this phone number from database/cache
        // 2. Check if it matches and hasn't expired
        // 3. Mark the phone as verified
        // 4. Return success or failure status
        
        // For now, accept any valid 6-digit code
        // TODO: Replace this with actual verification logic when SMS service is integrated
        return NextResponse.json({
            success: true,
            message: 'Code verified successfully',
        }, { status: 200 });

    } catch (error) {
        console.error('Error verifying code:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

