import { motion } from "framer-motion";
import { Heart, MessageCircle, Shield, Sparkles, ArrowRight } from "lucide-react";

const floatingEmojis = [
  { emoji: "💬", x: "10%", y: "20%", delay: 0, duration: 6 },
  { emoji: "❤️", x: "85%", y: "15%", delay: 1, duration: 7 },
  { emoji: "🤝", x: "75%", y: "70%", delay: 2, duration: 5 },
  { emoji: "😊", x: "15%", y: "75%", delay: 0.5, duration: 8 },
  { emoji: "✨", x: "90%", y: "45%", delay: 1.5, duration: 6 },
];

const HeroSection = ({ onStart }: { onStart: () => void }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full bg-sage-light/40 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-20 w-[600px] h-[600px] rounded-full bg-warm-light/50 blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-sage-light/20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating emojis */}
      {floatingEmojis.map((item, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl opacity-20 pointer-events-none select-none"
          style={{ left: item.x, top: item.y }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: item.duration, repeat: Infinity, delay: item.delay, ease: "easeInOut" }}
        >
          {item.emoji}
        </motion.span>
      ))}

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 text-primary border border-primary/20 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm font-semibold font-body tracking-wide">Where conversations heal</span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6 leading-[0.95]">
            <span className="text-gradient-hero">Repair</span>
            <br />
            <span className="text-foreground">Mode</span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/70 font-body leading-relaxed mb-3 max-w-xl mx-auto">
            People fight because of <em className="text-accent font-semibold not-italic">tone</em>, not intention.
          </p>
          <p className="text-base text-muted-foreground font-body mb-12 max-w-lg mx-auto leading-relaxed">
            AI-powered conversation repair that detects tension, finds common ground, and suggests calmer responses.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-hero text-primary-foreground font-body font-semibold text-lg shadow-glow hover:shadow-elevated transition-all duration-300 hover:scale-[1.03]"
          >
            <MessageCircle className="w-5 h-5" />
            Repair a Conversation
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-card text-foreground font-body font-semibold text-lg shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-primary/40"
          >
            <Heart className="w-5 h-5 text-accent" />
            Check Before Sending
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex items-center justify-center gap-3 flex-wrap"
        >
          {[
            { emoji: "💬", label: "WhatsApp" },
            { emoji: "🎮", label: "Discord" },
            { emoji: "📱", label: "iMessage" },
            { emoji: "✉️", label: "Email" },
          ].map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-card/80 border border-border/60 text-muted-foreground text-sm font-body backdrop-blur-sm"
            >
              {item.emoji} {item.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
