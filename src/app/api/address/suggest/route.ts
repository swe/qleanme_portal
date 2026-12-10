import { NextRequest, NextResponse } from 'next/server';
import { clientIp, isOwnPageRequest, rateLimit } from '@/lib/server/rateLimit';
import { suggestAddresses } from '@/lib/server/geocoding';

export async function GET(request: NextRequest) {
    if (!isOwnPageRequest(request)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    const limit = rateLimit(`address:${clientIp(request)}`, 30, 60 * 1000);
    if (!limit.ok) {
        return NextResponse.json({ suggestions: [] }, { status: 429 });
    }

    const q = request.nextUrl.searchParams.get('q')?.trim() ?? '';
    if (q.length < 3 || q.length > 120) {
        return NextResponse.json({ suggestions: [] });
    }

    try {
        return NextResponse.json(await suggestAddresses(q));
    } catch (error) {
        console.error('Address suggest failed', error);
        return NextResponse.json({ suggestions: [] }, { status: 502 });
    }
}
