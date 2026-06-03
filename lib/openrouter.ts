const OPENROUTER_API_URL =
  "https://openrouter.ai/api/v1/chat/completions";

export async function analyzeResume(resumeText: string) {

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("Missing OpenRouter API key.");
  }

  const response = await fetch(OPENROUTER_API_URL, {

    method: "POST",

    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({

      model: "openai/gpt-3.5-turbo",

      messages: [
        {
          role: "system",
          content:
            "You are an expert AI HR recruiter. Return only JSON.",
        },

        {
          role: "user",
          content: `
Analyze this resume and return JSON:

{
  "score": number,
  "summary": string,
  "strengths": string[],
  "weaknesses": string[],
  "skills": string[],
  "experience_years": number,
  "seniority": string,
  "recommendation": string,
  "hiring_verdict": string,
  "improvements": string[]
}

Resume:

${resumeText}
          `,
        },
      ],
    }),
  });

  const data = await response.json();

  return data?.choices?.[0]?.message?.content;
}