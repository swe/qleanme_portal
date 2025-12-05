import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
        const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
        const topicId = process.env.TELEGRAM_TOPIC_ID?.trim();

        if (!botToken || !chatId) {
            return NextResponse.json(
                { error: 'Telegram service not configured. Please check your .env.local file.' },
                { status: 500 }
            );
        }

        if (!/^\d+:[A-Za-z0-9_-]+$/.test(botToken)) {
            return NextResponse.json(
                { error: 'Invalid bot token format' },
                { status: 500 }
            );
        }

        const chatIdNum = parseInt(chatId);
        if (isNaN(chatIdNum)) {
            return NextResponse.json(
                { error: 'Invalid chat ID format. Chat ID must be a number' },
                { status: 500 }
            );
        }

        const telegramMessage = `
📧 *New Newsletter Subscription*

📧 *Email:* ${email}
        `.trim();

        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        
        const messagePayload: {
            chat_id: number;
            text: string;
            parse_mode: string;
            message_thread_id?: number;
        } = {
            chat_id: chatIdNum,
            text: telegramMessage,
            parse_mode: 'Markdown',
        };

        if (topicId) {
            const topicIdNum = parseInt(topicId);
            if (!isNaN(topicIdNum)) {
                messagePayload.message_thread_id = topicIdNum;
            }
        }

        const response = await fetch(telegramUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(messagePayload),
        });

        if (!response.ok) {
            const errorData = await response.json();
            
            let errorMessage = 'Failed to send subscription to Telegram';
            if (errorData.error_code === 401) {
                errorMessage = 'Unauthorized: Invalid bot token. Please check your TELEGRAM_BOT_TOKEN in .env.local';
            } else if (errorData.error_code === 400) {
                errorMessage = `Bad Request: ${errorData.description || 'Invalid chat ID or message format'}`;
            } else if (errorData.description) {
                errorMessage = `Telegram API error: ${errorData.description}`;
            }
            
            return NextResponse.json(
                { error: errorMessage, details: errorData },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { success: true, message: 'Subscription sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

