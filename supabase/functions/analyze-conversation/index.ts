import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { conversation, role, goal, emotion, relationship, sensitivity, mode, messageToCheck } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    let userPrompt = "";
    
    if (mode === "before-send") {
      userPrompt = `Analyze this message BEFORE it's sent. The user wants to send this message in a ${relationship || "general"} relationship context.

Message to analyze:
"${messageToCheck}"

The user is feeling: ${emotion || "neutral"}
Their goal: ${goal || "communicate clearly"}
Sensitivity level: ${sensitivity || 5}/10

Provide:
1. **Tone Risk** (percentage 0-100% of how likely this could cause conflict)
2. **Possible Misunderstandings** - what could go wrong
3. **Safer Alternative** - a rewritten version that's clearer and kinder
4. **Why It's Better** - brief explanation

Format with markdown headers.`;
    } else {
      userPrompt = `You are "Repair Mode" — an AI relationship and conflict resolver. Analyze this conversation and help repair it.

Context:
- The user is: ${role || "Person A"}
- Relationship type: ${relationship || "general"}
- User is feeling: ${emotion || "neutral"}
- User's goal: ${goal || "resolve the situation"}
- Sensitivity level: ${sensitivity || 5}/10 (10 = very sensitive)

Conversation:
${conversation}

Provide a thorough analysis with these sections:

## 🔍 Tension Analysis
Identify where emotional tension exists and what triggered it.

## 💡 Root Cause
What's the actual misunderstanding or miscommunication?

## 🤝 Common Ground
What do both sides actually agree on or want?

## 💬 Suggested Responses
Provide 2-3 calmer, clearer responses the user (${role || "Person A"}) could send. Make them feel natural, not robotic.

## 🌱 Repair Tips
Brief actionable advice for moving forward.

Adjust your tone based on the sensitivity level (${sensitivity || 5}/10). Higher = softer, more empathetic language.`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: "You are Repair Mode, an empathetic AI that helps people resolve conflicts and misunderstandings in their conversations. You're warm, non-judgmental, and focused on finding common ground. You write clearly with emotional intelligence. Use markdown formatting with emojis for section headers.",
          },
          { role: "user", content: userPrompt },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage limit reached. Please add credits." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI analysis failed" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("analyze error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
