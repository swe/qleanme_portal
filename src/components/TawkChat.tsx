"use client";

interface TawkChatProps {
  chatUrl?: string;
  isOpen: boolean;
}

<<<<<<< Updated upstream
export default function TawkChat({ 
  chatUrl = process.env.NEXT_PUBLIC_TAWK_CHAT_URL || "https://tawk.to/chat/69178ac2d46f6219570f8a93/1ja1vc20j",
  isOpen
}: TawkChatProps) {
  return (
    <div className={`mil-tawk-chat-container${isOpen ? " mil-active" : ""}`}>
      <iframe
        src={isOpen ? chatUrl : undefined}
        title="Tawk.to Chat"
        className="mil-tawk-chat-iframe"
        allow="microphone; camera"
      />
    </div>
  );
=======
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
>>>>>>> Stashed changes
}

