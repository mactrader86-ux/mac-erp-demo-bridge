import { lazy, Suspense, useState } from "react";
import { MessageCircle } from "lucide-react";

// The chat window is loaded only when a visitor opens it, so the page stays light.
const ChatPanel = lazy(() => import("./ChatPanel").then((m) => ({ default: m.ChatPanel })));

export function ChatWidget() {
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <Suspense fallback={null}>
        <ChatPanel onClose={() => setOpen(false)} />
      </Suspense>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open chat"
      className="btn-brand fixed right-5 bottom-5 z-50 inline-flex h-14 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-xl"
    >
      <MessageCircle className="size-5" />
      Chat with us
    </button>
  );
}
