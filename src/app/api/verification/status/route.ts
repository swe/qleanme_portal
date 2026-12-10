import { NextResponse } from 'next/server';
import { isSmsVerificationEnabled } from '@/lib/server/verification';

export const dynamic = 'force-dynamic';

export function GET() {
    return NextResponse.json({ smsVerification: isSmsVerificationEnabled() });
}
