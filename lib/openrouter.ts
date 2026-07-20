const OPENROUTER_API_URL =
  "https://openrouter.ai/api/v1/chat/completions";

export async function analyzeResume(
  resumeText: string,
  job?: {
    title: string;
    description: string;
    skills: string[];
  }
) {
  const apiKey =
    process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing OpenRouter API key."
    );
  }

  const response = await fetch(
    OPENROUTER_API_URL,
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        model:
          "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "system",

            content:
              "You are an expert AI HR recruiter. Return ONLY valid JSON.",
          },

          {
            role: "user",

            content: `
Analyze this resume against the job.

Job Title:
${job?.title || "General"}

Job Description:
${job?.description || ""}

Required Skills:
${job?.skills?.join(", ") || ""}

Return ONLY JSON:

{
  "score": number,
  "match_percentage": number,
  "summary": string,
  "skills": string[],
  "matched_skills": string[],
  "missing_skills": string[],
  "recommendation": string,
  "hiring_verdict": string
}

Resume:

${resumeText}
            `,
          },
        ],
      }),
    }
  );

  const data =
    await response.json();

  return data?.choices?.[0]
    ?.message?.content;
}