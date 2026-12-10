import 'server-only';

export function escapeHtml(value: string): string {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function isTelegramConfigured(): boolean {
    return Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim() && process.env.TELEGRAM_CHAT_ID?.trim());
}

/**
 * Sends an HTML-formatted message to the team chat. Callers must escape any
 * user-supplied text with `escapeHtml`.
 */
export async function sendTelegram(html: string): Promise<void> {
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
    const topicId = process.env.TELEGRAM_TOPIC_ID?.trim();
    if (!token || !chatId) throw new Error('Telegram is not configured');

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: html,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
            ...(topicId && /^\d+$/.test(topicId) && { message_thread_id: Number(topicId) }),
        }),
        signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(`Telegram responded ${response.status}: ${detail.slice(0, 200)}`);
    }
}
