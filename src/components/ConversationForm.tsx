import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Sparkles, MessageSquare, Send } from "lucide-react";
import { Slider } from "@/components/ui/slider";

type AnalysisMode = "repair" | "before-send";

interface ConversationFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

export interface FormData {
  mode: AnalysisMode;
  conversation: string;
  messageToCheck: string;
  role: string;
  goal: string;
  emotion: string;
  relationship: string;
  sensitivity: number;
}

const goals = [
  { id: "calm", emoji: "😌", label: "Calm the situation" },
  { id: "resolve", emoji: "🤝", label: "Resolve misunderstanding" },
  { id: "apologize", emoji: "❤️", label: "Apologize politely" },
  { id: "continue", emoji: "💬", label: "Continue smoothly" },
];

const emotions = [
  { id: "angry", emoji: "😠", label: "Angry" },
  { id: "sad", emoji: "😢", label: "Sad" },
  { id: "confused", emoji: "😕", label: "Confused" },
  { id: "stressed", emoji: "😰", label: "Stressed" },
  { id: "neutral", emoji: "😐", label: "Neutral" },
];

const relationships = [
  { id: "friend", emoji: "👫", label: "Friend" },
  { id: "teammate", emoji: "🤝", label: "Teammate" },
  { id: "partner", emoji: "💕", label: "Partner" },
  { id: "family", emoji: "👨‍👩‍👧", label: "Family" },
  { id: "colleague", emoji: "💼", label: "Colleague" },
];

const ConversationForm = ({ onSubmit, isLoading }: ConversationFormProps) => {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<AnalysisMode>("repair");
  const [conversation, setConversation] = useState("");
  const [messageToCheck, setMessageToCheck] = useState("");
  const [role, setRole] = useState("Person A");
  const [goal, setGoal] = useState("");
  const [emotion, setEmotion] = useState("");
  const [relationship, setRelationship] = useState("");
  const [sensitivity, setSensitivity] = useState([5]);

  const totalSteps = mode === "repair" ? 5 : 4;

  const canProceed = () => {
    if (step === 0) return true;
    if (step === 1) return mode === "repair" ? conversation.trim().length > 10 : messageToCheck.trim().length > 3;
    return true;
  };

  const handleSubmit = () => {
    onSubmit({
      mode,
      conversation,
      messageToCheck,
      role,
      goal,
      emotion,
      relationship,
      sensitivity: sensitivity[0],
    });
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-2">What would you like to do?</h2>
              <p className="text-muted-foreground font-body">Choose your mode to get started</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => { setMode("repair"); setStep(1); }}
                className="group p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:shadow-elevated hover:scale-[1.02] border-border bg-card hover:border-primary/40"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1">Repair Conversation</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">Paste a chat and get AI help to resolve conflict</p>
              </button>
              <button
                onClick={() => { setMode("before-send"); setStep(1); }}
                className="group p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:shadow-elevated hover:scale-[1.02] border-border bg-card hover:border-accent/40"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/15 transition-colors">
                  <Send className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1">Before You Send</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">Check your message tone before sending it</p>
              </button>
            </div>
          </div>
        );

      case 1:
        return mode === "repair" ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-1">Paste your conversation</h2>
              <p className="text-muted-foreground font-body">Copy from WhatsApp, Discord, or any chat</p>
            </div>
            <textarea
              value={conversation}
              onChange={(e) => setConversation(e.target.value)}
              placeholder={`Person A: Hey, did you even read my message?\nPerson B: I was busy, you don't have to be rude about it\nPerson A: I'm not being rude, you're just ignoring me\nPerson B: Whatever...`}
              className="w-full h-48 p-4 rounded-xl border border-border bg-background text-foreground font-body text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent placeholder:text-muted-foreground/40 transition-shadow"
            />
            <div className="flex items-center gap-4">
              <label className="text-sm font-body font-semibold text-foreground">Who are you?</label>
              <div className="flex gap-2">
                {["Person A", "Person B"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-5 py-2 rounded-xl text-sm font-body font-semibold transition-all duration-200 ${
                      role === r ? "bg-primary text-primary-foreground shadow-soft" : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-1">What message are you about to send?</h2>
              <p className="text-muted-foreground font-body">We'll analyze the tone before you hit send</p>
            </div>
            <textarea
              value={messageToCheck}
              onChange={(e) => setMessageToCheck(e.target.value)}
              placeholder="Type the message you want to check..."
              className="w-full h-36 p-4 rounded-xl border border-border bg-background text-foreground font-body text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent placeholder:text-muted-foreground/40 transition-shadow"
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-1">What's your goal?</h2>
              <p className="text-muted-foreground font-body">This helps personalize the AI response</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {goals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 hover:scale-[1.02] ${
                    goal === g.id ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <span className="text-3xl block mb-2">{g.emoji}</span>
                  <p className="font-body font-semibold text-sm text-foreground">{g.label}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-1">How are you feeling?</h2>
              <p className="text-muted-foreground font-body">Select your current emotion</p>
              <div className="flex flex-wrap gap-3 mt-4">
                {emotions.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => setEmotion(e.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.03] ${
                      emotion === e.id ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <span className="text-xl">{e.emoji}</span>
                    <span className="font-body font-semibold text-sm text-foreground">{e.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-display font-bold text-foreground mb-3">Relationship type</h3>
              <div className="flex flex-wrap gap-3">
                {relationships.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRelationship(r.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.03] ${
                      relationship === r.id ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <span className="text-lg">{r.emoji}</span>
                    <span className="font-body font-semibold text-sm text-foreground">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-1">Sensitivity level</h2>
              <p className="text-muted-foreground font-body">How carefully should the AI craft responses?</p>
            </div>
            <div className="mt-8 px-2">
              <Slider
                value={sensitivity}
                onValueChange={setSensitivity}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between mt-4 text-sm font-body">
                <span className="text-muted-foreground">Casual</span>
                <span className="font-bold text-primary text-lg">{sensitivity[0]}/10</span>
                <span className="text-muted-foreground">Very Sensitive</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="max-w-2xl mx-auto px-4" id="form">
      <motion.div
        className="bg-card rounded-3xl border border-border shadow-elevated p-8 md:p-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Progress bar */}
        {step > 0 && (
          <div className="flex gap-2 mb-8">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${
                  i < step ? "bg-primary" : i === step ? "bg-primary/40" : "bg-muted"
                }`}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {step > 0 && (
          <div className="flex justify-between mt-10">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-muted-foreground font-body font-semibold hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {step < totalSteps ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-7 py-3 rounded-xl bg-primary text-primary-foreground font-body font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-all shadow-soft hover:shadow-elevated"
              >
                {step === 1 ? "Continue" : "Skip / Next"}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading || !canProceed()}
                className="flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-hero text-primary-foreground font-body font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-elevated transition-all shadow-glow"
              >
                <Sparkles className="w-4 h-4" />
                {isLoading ? "Analyzing..." : "Analyze"}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default ConversationForm;
