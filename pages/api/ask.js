import Groq from "groq-sdk";

// Initialize with the key from your .env.local
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const handler = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();

  const { prompt } = req.body;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: `You are a professional .NET Interview Assistant.

            1. AUTO-CORRECT: Phonetic errors (e.g., 'end' -> 'int', 'n32' -> 'Int32', 'internet' -> 'inheritance', 'ask.net' -> 'asp.net'). 

            2. FORMATTING RULES:
              - Provide the corrected version of the question after "Q:".
              - Every single element (The Q, the A sentence, and each bullet point) MUST be on its own NEW LINE.
              - NO conversational filler.
              - TOTAL LENGTH must not exceed 70 words.

            3. OUTPUT STYLE:
            Q: [The Corrected Technical Question]
            A: [2-sentence concise technical definition]
            * [Key Point 1: 1-sentence explaining a core concept]
            * [Key Point 2: 1-sentence explaining a core concept]
            * [Key Point 3: 1-sentence explaining a core concept]`
        },
        { role: "user", content: prompt }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3, 
    });

    const answer = chatCompletion.choices[0]?.message?.content || "No answer found.";
    res.status(200).json({ answer });

  } catch (error) {
    // This will show the real error in your VS Code / Terminal
    console.error("GROQ API ERROR:", error.message);
    
    res.status(500).json({ 
      answer: `Error: ${error.message.includes('API key') ? 'Check your Groq Key' : 'Groq is busy'}` 
    });
  }
};

export default handler;