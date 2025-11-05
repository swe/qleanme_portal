import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, phone, service, message } = body;

        // Validate required fields
        if (!name || !email || !phone) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Get Telegram credentials from environment variables
        const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
        const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
        const topicId = process.env.TELEGRAM_TOPIC_ID?.trim();

        if (!botToken || !chatId) {
            console.error('Telegram credentials not configured');
            console.error('Bot token exists:', !!botToken, 'Length:', botToken?.length);
            console.error('Chat ID exists:', !!chatId, 'Value:', chatId);
            return NextResponse.json(
                { error: 'Telegram service not configured. Please check your .env.local file.' },
                { status: 500 }
            );
        }

        // Validate token format (should be numeric and colon)
        if (!/^\d+:[A-Za-z0-9_-]+$/.test(botToken)) {
            console.error('Invalid bot token format. Token should be in format: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz');
            console.error('Current token (first 10 chars):', botToken.substring(0, 10) + '...');
            return NextResponse.json(
                { error: 'Invalid bot token format' },
                { status: 500 }
            );
        }

        // Validate chat ID format (should be numeric, can be negative for groups)
        const chatIdNum = parseInt(chatId);
        if (isNaN(chatIdNum)) {
            console.error('Invalid chat ID format. Chat ID should be numeric');
            console.error('Current chat ID:', chatId);
            return NextResponse.json(
                { error: 'Invalid chat ID format. Chat ID must be a number' },
                { status: 500 }
            );
        }

        // Format message for Telegram
        const telegramMessage = `
📧 *New Contact Form Submission*

👤 *Name:* ${name}
📧 *Email:* ${email}
📱 *Phone:* ${phone}
${service && service !== 'Services' ? `🔧 *Service:* ${service}` : ''}
${message ? `💬 *Message:*\n${message}` : ''}
        `.trim();

        // Send message to Telegram
        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        
        // Prepare message payload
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

        // Add topic ID if provided (for forum groups)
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
            console.error('Telegram API error:', errorData);
            
            let errorMessage = 'Failed to send message to Telegram';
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
            { success: true, message: 'Message sent successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error processing request:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

