'use client';

import Link from 'next/link';

interface TawkChatProps {
    chatUrl: string;
    isOpen: boolean;
}

export default function TawkChat({ chatUrl, isOpen }: TawkChatProps) {
    return (
        <div className={`mil-tawk-chat-container${isOpen ? ' mil-active' : ''}`} hidden={!isOpen}>
            {isOpen && (
                <>
                    <iframe src={chatUrl} title="Chat with Cleaningus" className="mil-tawk-chat-iframe" allow="microphone; camera" />
                    <p className="q-chat-notice">
                        Chat by tawk.to, which sets cookies. <Link href="/cookies">Cookies Policy</Link>
                    </p>
                </>
            )}
        </div>
    );
}
