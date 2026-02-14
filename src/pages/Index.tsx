import { useState, useRef } from "react";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import ConversationForm, { FormData } from "@/components/ConversationForm";
import AnalysisResult from "@/components/AnalysisResult";
import { toast } from "sonner";

type AppState = "hero" | "form" | "result";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("hero");
  const [analysisContent, setAnalysisContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const handleStart = () => {
    setAppState("form");
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleSubmit = async (data: FormData) => {
    setIsLoading(true);
    setAnalysisContent("");
    setAppState("result");
    setIsStreaming(true);

    try {
      const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-conversation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify(data),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "Analysis failed" }));
        if (resp.status === 429) toast.error("Rate limit reached. Please wait a moment and try again.");
        else if (resp.status === 402) toast.error("AI usage limit reached. Please add credits.");
        else toast.error(err.error || "Something went wrong");
        setIsStreaming(false);
        setIsLoading(false);
        setAppState("form");
        return;
      }

      const reader = resp.body!.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let fullContent = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") { streamDone = true; break; }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              fullContent += content;
              setAnalysisContent(fullContent);
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      // Final flush
      if (textBuffer.trim()) {
        for (let raw of textBuffer.split("\n")) {
          if (!raw) continue;
          if (raw.endsWith("\r")) raw = raw.slice(0, -1);
          if (raw.startsWith(":") || raw.trim() === "") continue;
          if (!raw.startsWith("data: ")) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === "[DONE]") continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              fullContent += content;
              setAnalysisContent(fullContent);
            }
          } catch { /* ignore */ }
        }
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to connect. Please try again.");
      setAppState("form");
    } finally {
      setIsStreaming(false);
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAppState("form");
    setAnalysisContent("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <button onClick={() => setAppState("hero")} className="flex items-center gap-2.5 group">
            <span className="text-xl">🛠️</span>
            <span className="font-display font-bold text-foreground group-hover:text-primary transition-colors">Repair Mode</span>
          </button>
          {appState !== "hero" && (
            <button
              onClick={() => setAppState("form")}
              className="text-sm font-body font-semibold text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg hover:bg-muted/50 transition-all"
            >
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="pt-16 pb-20">
        {appState === "hero" && <HeroSection onStart={handleStart} />}

        {appState === "form" && (
          <motion.div
            ref={formRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-12"
          >
            <ConversationForm onSubmit={handleSubmit} isLoading={isLoading} />
          </motion.div>
        )}

        {appState === "result" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-12"
          >
            <AnalysisResult
              content={analysisContent}
              isStreaming={isStreaming}
              onReset={handleReset}
            />
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-background/70 backdrop-blur-xl border-t border-border/40 py-3.5">
        <p className="text-center text-xs text-muted-foreground/70 font-body">
          Built with empathy 💚 Repair Mode — AI Relationship & Conflict Resolver
        </p>
      </footer>
    </div>
  );
};

export default Index;
