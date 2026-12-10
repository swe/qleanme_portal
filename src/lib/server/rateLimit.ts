import 'server-only';
import type { NextRequest } from 'next/server';

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

/**
 * Fixed-window, in-memory limiter. It's per server instance, so it slows
 * abuse down rather than guaranteeing a global cap.
 */
export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
    const now = Date.now();
    const bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        if (buckets.size > 5000) {
            for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
        }
        return { ok: true, retryAfter: 0 };
    }

    bucket.count += 1;
    if (bucket.count > limit) {
        return { ok: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
    }
    return { ok: true, retryAfter: 0 };
}

export function clientIp(request: NextRequest): string {
    const forwarded = request.headers.get('x-forwarded-for');
    return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

/**
 * For GETs from our own pages. Browsers skip Sec-Fetch-Site and Origin on
 * same-origin GETs over plain http, so the Referer is the fallback.
 */
export function isOwnPageRequest(request: NextRequest): boolean {
    if (request.headers.get('sec-fetch-site') === 'same-origin' || isSameOrigin(request)) return true;
    const referer = request.headers.get('referer');
    if (!referer) return false;
    try {
        return new URL(referer).host === request.headers.get('host');
    } catch {
        return false;
    }
}

/** Rejects cross-site POSTs. Same-origin browsers always send Origin on POST. */
export function isSameOrigin(request: NextRequest): boolean {
    const origin = request.headers.get('origin');
    if (!origin) return process.env.NODE_ENV !== 'production';
    try {
        return new URL(origin).host === request.headers.get('host');
    } catch {
        return false;
    }
}
