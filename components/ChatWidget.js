"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icons";
import { site } from "@/lib/site";

const WELCOME =
  "Hello, I am the ParallaxRCM assistant. I can answer questions about our billing services, specialties and how to get started. What can I help you with?";

const SUGGESTIONS = [
  "What services do you offer?",
  "Which specialties do you support?",
  "How do I get started?",
];

export default function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", text: WELCOME }]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const visible = site.chatPages.includes("*") || site.chatPages.includes(pathname);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!visible) return null;

  async function send(raw) {
    const text = (raw ?? input).trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Request failed");
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `I could not reach the assistant just now. Please call us at ${site.phone} or use the contact form and our team will get back to you.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (e) => {
    e.preventDefault();
    send();
  };

  return (
    <div className="chat-root">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Chat with ParallaxRCM">
          <header className="chat-head">
            <div className="chat-avatar" aria-hidden="true">
              <Icon name="chat" size={20} />
            </div>
            <div className="chat-head-text">
              <strong>ParallaxRCM assistant</strong>
              <span>Ask about billing services</span>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <Icon name="close" size={20} />
            </button>
          </header>

          <div className="chat-body" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg chat-msg-${m.role}`}>
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="chat-msg chat-msg-assistant chat-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            )}
            {messages.length === 1 && !loading && (
              <div className="chat-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <label htmlFor="chat-input" className="sr-only">
              Your message
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question"
              maxLength={600}
              autoComplete="off"
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <Icon name="send" size={18} />
            </button>
          </form>
          <p className="chat-note">
            Do not share patient information here. Automated answers may contain errors.
          </p>
        </section>
      )}

      <button
        type="button"
        className={`chat-fab${open ? " is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <Icon name={open ? "close" : "chat"} size={26} />
      </button>
    </div>
  );
}
