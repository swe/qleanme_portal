'use client';

interface TawkChatProps {
    chatUrl: string;
    isOpen: boolean;
}

export default function TawkChat({ chatUrl, isOpen }: TawkChatProps) {
    return (
        <div className={`mil-tawk-chat-container${isOpen ? ' mil-active' : ''}`} hidden={!isOpen}>
            {isOpen && <iframe src={chatUrl} title="Chat with QleanMe" className="mil-tawk-chat-iframe" allow="microphone; camera" />}
        </div>
    );
}
