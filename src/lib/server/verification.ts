import 'server-only';
import jwt from 'jsonwebtoken';

const TOKEN_TTL_SECONDS = 30 * 60;

function twilioConfig() {
    const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
    const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
    const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();
    if (!accountSid || !authToken || !serviceSid) return null;
    return { accountSid, authToken, serviceSid };
}

function tokenSecret(): string | null {
    return process.env.VERIFICATION_TOKEN_SECRET?.trim() || null;
}

/** SMS verification is only enforced when Twilio and a signing secret are both set. */
export function isSmsVerificationEnabled(): boolean {
    return Boolean(twilioConfig() && tokenSecret());
}

async function twilio(path: string, body: Record<string, string>) {
    const config = twilioConfig();
    if (!config) throw new Error('Twilio Verify is not configured');
    const response = await fetch(
        `https://verify.twilio.com/v2/Services/${config.serviceSid}/${path}`,
        {
            method: 'POST',
            headers: {
                Authorization: `Basic ${Buffer.from(`${config.accountSid}:${config.authToken}`).toString('base64')}`,
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(body),
            signal: AbortSignal.timeout(8000),
        }
    );
    const data = (await response.json().catch(() => ({}))) as { status?: string; message?: string };
    return { ok: response.ok, status: response.status, data };
}

export async function sendVerificationCode(phone: string): Promise<void> {
    const result = await twilio('Verifications', { To: phone, Channel: 'sms' });
    if (!result.ok) throw new Error(result.data.message ?? `Twilio responded ${result.status}`);
}

export async function checkVerificationCode(phone: string, code: string): Promise<boolean> {
    const result = await twilio('VerificationCheck', { To: phone, Code: code });
    return result.ok && result.data.status === 'approved';
}

export function issueVerificationToken(phone: string): string {
    const secret = tokenSecret();
    if (!secret) throw new Error('VERIFICATION_TOKEN_SECRET is not set');
    return jwt.sign({ phone }, secret, { algorithm: 'HS256', expiresIn: TOKEN_TTL_SECONDS });
}

export function isVerificationTokenValid(token: string | undefined, phone: string): boolean {
    const secret = tokenSecret();
    if (!secret || !token) return false;
    try {
        const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });
        return typeof payload === 'object' && payload.phone === phone;
    } catch {
        return false;
    }
}
