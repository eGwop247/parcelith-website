import React, { useState, useEffect, useRef } from 'react';

interface ChatMsg {
  role: 'assistant' | 'user';
  text: string;
}

const STORAGE_KEY = 'parcelith_custom_chat_v2';
const TTL_MS = 24 * 60 * 60 * 1000;
const IDLE_MS = 18 * 60 * 1000;

const DEFAULT_GREETING: ChatMsg = {
  role: 'assistant',
  text: 'Thanks for reaching out to Parcelith Capital Group. Looking to sell land, partner as a builder, or get a cash offer? Let me know how I can help.',
};

export function ParcelithChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([DEFAULT_GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastActive, setLastActive] = useState<number>(Date.now());
  const bottomRef = useRef<HTMLDivElement | null>(null);

    const [showLauncher, setShowLauncher] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const isHome = window.location.pathname === '/' && !window.location.hash;
      setShowLauncher(!isHome || window.scrollY > 120 || isOpen);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('popstate', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('popstate', checkScroll);
    };
  }, [isOpen]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.savedAt && Date.now() - parsed.savedAt < TTL_MS) {
          if (parsed.chatId) setChatId(parsed.chatId);
          if (Array.isArray(parsed.messages) && parsed.messages.length) {
            setMessages(parsed.messages);
          }
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ chatId, messages, savedAt: Date.now() })
      );
    } catch {}
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatId, messages]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (chatId && Date.now() - lastActive >= IDLE_MS) {
        resetConversation();
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [chatId, lastActive]);

  const resetConversation = async (activeId?: string | null) => {
    const idToEnd = activeId ?? chatId;
    setChatId(null);
    setMessages([DEFAULT_GREETING]);
    setInput('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    if (idToEnd) {
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'end', chatId: idToEnd }),
      }).catch(() => {});
    }
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setLastActive(Date.now());
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setLoading(true);

    try {
      let currentChatId = chatId;
      if (!currentChatId) {
        const startRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'start' }),
        });
        const startData = await startRes.json();
        currentChatId = startData.chatId;
        setChatId(currentChatId);
      }

      const msgRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'message',
          chatId: currentChatId,
          content: trimmed,
        }),
      });
      const msgData = await msgRes.json();

      const replies: ChatMsg[] = (msgData.messages || [])
        .filter((m: any) => m.role === 'agent' && m.content)
        .map((m: any) => ({ role: 'assistant', text: m.content }));

      if (replies.length > 0) {
        setMessages((prev) => [...prev, ...replies]);
      }

      const lastReplyText = replies.map((r) => r.text).join(' ').toLowerCase();
      const isClosingMessage =
        msgData.chatStatus === 'ended' ||
        lastReplyText.includes('will review everything and follow up') ||
        lastReplyText.includes('thanks for reaching out');

      if (isClosingMessage) {
        setTimeout(() => {
          resetConversation(currentChatId);
        }, 10000);
      }

    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Connection issue—please try sending your message again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    if (!showLauncher) return null;
    return (
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Chat with Parcelith"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 9999,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 20px',
          backgroundColor: 'rgba(17, 48, 47, 0.84)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          color: '#ffffff',
          border: '1px solid rgba(79, 209, 181, 0.45)',
          borderRadius: '9999px',
          fontSize: '14px',
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.34)',
        }}
      >
        <span
          className="parcelith-status-dot"
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#34d399',
            display: 'inline-block',
          }}
        />

        <span>Chat with Parcelith</span>
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '74px',
        right: '24px',
        zIndex: 9999,
        width: '365px',
        maxWidth: 'calc(100vw - 32px)',
        backgroundColor: '#f4f5f2',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 20px 44px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(17, 48, 47, 0.2)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          backgroundColor: '#11302f',
          color: '#ffffff',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: '15px', fontWeight: 600 }}>Parcelith Assistant</div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: '#a7f3d0',
              marginTop: '2px',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#34d399',
                boxShadow: '0 0 6px rgba(52, 211, 153, 0.9)',
              }}
            />
            <span>Online</span>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close chat"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            fontSize: '22px',
            lineHeight: 1,
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          ×
        </button>
      </div>

      <div
        style={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          height: '340px',
          overflowY: 'auto',
        }}
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: m.role === 'user' ? '#11302f' : '#ffffff',
              color: m.role === 'user' ? '#ffffff' : '#1f2937',
              padding: '11px 14px',
              borderRadius:
                m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
              fontSize: '13.5px',
              lineHeight: 1.45,
              maxWidth: '84%',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
            }}
          >
            {m.text}
          </div>
        ))}

        {messages.length === 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
           {['Get a Cash Offer', 'Enter Parcel ID', 'Request a Callback'].map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #d1d5db',
                  color: '#11302f',
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: '#ffffff',
              color: '#6b7280',
              padding: '9px 14px',
              borderRadius: '14px',
              fontSize: '13px',
            }}
          >
            Typing...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        style={{
          padding: '12px 14px',
          backgroundColor: '#f4f5f2',
          borderTop: '1px solid rgba(17, 48, 47, 0.1)',
          display: 'flex',
          gap: '8px',
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '9999px',
            border: '1.5px solid #11302f',
            backgroundColor: '#ffffff',
            color: '#1f2937',
            fontSize: '13.5px',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          style={{
            backgroundColor: '#11302f',
            color: '#ffffff',
            border: 'none',
            borderRadius: '9999px',
            padding: '0 16px',
            fontSize: '13.5px',
            fontWeight: 600,
            cursor: 'pointer',
            opacity: loading || !input.trim() ? 0.6 : 1,
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}

