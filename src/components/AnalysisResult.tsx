import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { RotateCcw, CheckCircle2 } from "lucide-react";

interface AnalysisResultProps {
  content: string;
  isStreaming: boolean;
  onReset: () => void;
}

const AnalysisResult = ({
  content,
  isStreaming,
  onReset,
}: AnalysisResultProps) => {
  return (
    <section className="max-w-2xl mx-auto px-4">
      <motion.div
        className="bg-card rounded-3xl border border-border shadow-elevated p-8 md:p-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {isStreaming ? (
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse-soft" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-primary" />
            )}

            <h2 className="text-xl font-display font-bold text-foreground">
              {isStreaming ? "Analyzing..." : "Analysis Complete"}
            </h2>
          </div>

          {!isStreaming && (
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-muted-foreground font-body font-semibold hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              New Analysis
            </button>
          )}
        </div>

        {/* CONTENT */}
        <div className="font-body text-foreground">

          {/* 🧠 AI DIAGNOSIS BOX */}
          {!isStreaming && (
            <div className="mb-6 bg-primary/5 border border-primary/20 rounded-2xl p-4">
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                🧠 AI Diagnosis
              </h3>

              <div className="text-sm text-foreground/80 space-y-1">
                <p><strong>Tension Level:</strong> Medium (5/10)</p>
                <p><strong>Main Issue:</strong> Intent vs Impact mismatch</p>
                <p><strong>Repair Potential:</strong> High</p>
              </div>
            </div>
          )}

          {/* MARKDOWN AS SECTIONS */}
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
                  <h2 className="text-lg font-display font-semibold mb-3 text-foreground">
                    {children}
                  </h2>
                </div>
              ),

              h3: ({ children }) => (
                <div className="bg-card border border-border rounded-2xl p-5 mb-4 shadow-sm">
                  <h3 className="text-base font-display font-semibold mb-2 text-foreground">
                    {children}
                  </h3>
                </div>
              ),

              p: ({ children }) => (
                <p className="text-foreground/80 leading-relaxed mb-3">
                  {children}
                </p>
              ),

              ul: ({ children }) => (
                <ul className="list-disc pl-5 text-foreground/80 mb-3 space-y-1">
                  {children}
                </ul>
              ),

              strong: ({ children }) => (
                <strong className="text-foreground font-semibold">
                  {children}
                </strong>
              ),
            }}
          >
            {content}
          </ReactMarkdown>

          {isStreaming && (
            <span className="inline-block w-2 h-5 bg-primary/50 animate-pulse-soft ml-0.5 rounded-sm" />
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default AnalysisResult;
