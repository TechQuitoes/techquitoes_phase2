import React, { useEffect, useRef, useState } from "react";
import {
  Calendar,
  ChevronRight,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { useSiteUI } from "../context/SiteUIContext";

const INITIAL_MESSAGES = [
  {
    sender: "bot",
    text: "Hi! Ask me anything about techquitoes' stack, timelines, AI copilots, or click a quick action below.",
  },
];

const getBotReply = (query) => {
  const ql = query.toLowerCase();
  if (ql.includes("flutter") || ql.includes("mobile") || ql.includes("app")) {
    return "We ship cross-platform Flutter iOS & Android apps in 6–10 weeks with offline sync and full store release support. Want to scope yours?";
  }
  if (ql.includes("ai") || ql.includes("ocr") || ql.includes("automat")) {
    return "Our AI pods build RAG copilots, document OCR pipelines, and workflow automations typically in 4–8 weeks with full data governance.";
  }
  if (
    ql.includes("sharepoint") ||
    ql.includes("spfx") ||
    ql.includes("microsoft")
  ) {
    return "We modernize SharePoint intranets with SPFx React web parts, Microsoft Graph, and Power Automate in 3–6 weeks.";
  }
  return "Most MVPs and focused builds launch in 4–8 weeks with 100% client IP ownership. Book a free 30-min call below to map your exact scope.";
};

const FloatingActionDock = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const { triggerContact } = useSiteUI();

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: q },
      { sender: "bot", text: getBotReply(q) },
    ]);
    setInput("");
  };

  return (
    <div
      id="floatingActionDock"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end"
    >
      {/* AI CONCIERGE POPOVER */}
      {chatOpen && (
        <div
          id="chatPopover"
          className="animate-card-enter mb-3 w-80 overflow-hidden rounded-3xl border border-white/15 bg-[#15224B] text-white shadow-2xl sm:w-[340px]"
        >
          <div className="flex items-center justify-between bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#6D28D9] shadow-sm">
                <svg
                  viewBox="0 0 40 48"
                  className="h-5 w-4"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M27 5.5C14.5 4.5 7.5 13 7.5 23.5C7.5 33.5 14 39 20.5 42C23.2 43.5 23.8 46.5 24.5 47.5C25.5 41 28.5 34.5 30.5 26.5C31.6 21.5 30.5 17 28 17C26.2 17 25.2 19.5 25.2 24C25.2 28.5 23.4 30.5 20.8 30.5C15.4 30.5 12.8 25 12.8 17.5C12.8 9.5 17.2 10 27 10C29.3 10 30.3 9 30.3 7.5C30.3 6.2 29 5.6 27 5.5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">
                  techquitoes AI Concierge
                </div>
                <div className="flex items-center gap-1 text-[11px] text-white/90">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Instant scope &amp; architect routing
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close AI chat"
              className="p-1 text-white/85 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 p-4 text-xs">
            <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
              {messages.map((msg, idx) => (
                <p
                  key={idx}
                  className={
                    msg.sender === "user"
                      ? "ml-4 rounded-2xl border border-brand-coral/40 bg-brand-coral/25 p-2.5 text-xs text-white"
                      : "rounded-2xl bg-white/10 p-2.5 text-xs leading-relaxed text-purple-100"
                  }
                >
                  {msg.text}
                </p>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about MVP cost, AI, Flutter..."
                className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-white placeholder-slate-400 focus:border-brand-coral focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-brand-coral px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-coralHover"
              >
                Ask
              </button>
            </form>

            <div className="space-y-1.5 border-t border-white/10 pt-2">
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  triggerContact({ mode: "call" });
                }}
                className="flex w-full items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-left font-semibold transition-colors hover:bg-white/15"
              >
                <span>📅 Book a 30-min discovery meeting</span>
                <ChevronRight className="h-3.5 w-3.5 text-brand-coral" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  triggerContact({ mode: "brief" });
                }}
                className="flex w-full items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-left font-semibold transition-colors hover:bg-white/15"
              >
                <span>📝 Send project requirements</span>
                <ChevronRight className="h-3.5 w-3.5 text-brand-coral" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VERTICAL QUICK-ACTION STACK */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="flex flex-col items-end gap-2"
      >
        <span className="rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1 text-[10px] font-bold text-brand-violet shadow-sm">
          Need help? Talk to us
        </span>

        <a
          href="https://wa.me/919826000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#10B981] px-4 py-2 font-display text-xs font-bold text-white shadow-lg transition-all hover:-translate-x-0.5 hover:bg-emerald-600"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Chat</span>
        </a>

        <button
          type="button"
          onClick={() => triggerContact({ mode: "call" })}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] px-4 py-2 font-display text-xs font-bold text-white shadow-glow transition-all hover:-translate-x-0.5 hover:brightness-110"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Book Meeting</span>
        </button>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open techquitoes AI Chat"
          className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-4 py-2 font-display text-xs font-bold text-white shadow-lg transition-all hover:-translate-x-0.5 hover:bg-indigo-700"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>AI Chat</span>
        </button>
      </div>
    </div>
  );
};

export default FloatingActionDock;
