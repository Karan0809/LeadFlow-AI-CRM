import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// GENERATE AI EMAIL
export const generateAIEmail = async (
  leadName: string,
  businessType: string,
  discussionNotes: string,
  tone: string,
) => {
  const prompt = `
Generate a professional sales follow-up email.

Lead Name: ${leadName}
Business Type: ${businessType}
Discussion Notes: ${discussionNotes}
Tone: ${tone}

Return:
1. Subject line
2. Professional email body
`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0].message.content;
};

// GENERATE LEAD SUMMARY
export const generateLeadSummary = async (notes: string) => {
  const prompt = `
Summarize the following CRM lead notes professionally.

Notes:
${notes}

Return:
- concise summary
- customer intent
- next suggested action
`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0].message.content;
};

// GENERATE SALES SUGGESTIONS
export const generateSalesSuggestions = async (leadDetails: string) => {
  const prompt = `
Analyze this lead and provide sales suggestions.

Lead Details:
${leadDetails}

Return:
- conversion probability
- best sales strategy
- next recommended action
`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0].message.content;
};
