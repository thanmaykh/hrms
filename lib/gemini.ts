export async function analyzeResume(text: string) {

  try {

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {

          // DO NOT CHANGE THIS LINE
          "Content-Type": "application/json",

          // API KEY COMES FROM .env.local
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        },

        body: JSON.stringify({

          model: "openai/gpt-3.5-turbo",

          messages: [
            {
              role: "system",

              content:
                "You are an expert AI HR recruiter.",
            },

            {
              role: "user",

              content: `
Analyze this candidate resume.

Return:
1. Technical Skills
2. Strengths
3. Weaknesses
4. Communication Level
5. Technical Score out of 100
6. Hiring Recommendation

Resume:

${text}
              `,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log(data);

    return (
      data?.choices?.[0]?.message?.content ||
      "No AI response generated."
    );

  } catch (error) {

    console.log(error);

    return "AI analysis failed.";
  }
}