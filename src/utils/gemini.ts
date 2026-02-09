const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

const academySystemPrompt =
  'You are an expert negotiation coach. Be polite, professional, analytical, and helpful. Keep answers under 3 sentences. Provide constructive feedback and actionable advice.';

const arenaSystemPrompt =
  'You are a ruthless negotiator or difficult boss. Be aggressive, dismissive, short, and hard to please. Challenge the user and push back. Keep answers under 2 sentences.';

interface GeminiRequest {
  contents: Array<{
    parts: Array<{
      text: string;
    }>;
  }>;
  systemInstruction?: {
    parts: Array<{
      text: string;
    }>;
  };
}

export async function callGeminiAPI(
  userMessage: string,
  apiKey: string,
  mode: 'academy' | 'arena'
): Promise<string> {
  if (!apiKey) {
    throw new Error('Please enter API Key in Settings');
  }

  const systemPrompt = mode === 'academy' ? academySystemPrompt : arenaSystemPrompt;

  const requestBody: GeminiRequest = {
    contents: [
      {
        parts: [
          {
            text: userMessage,
          },
        ],
      },
    ],
    systemInstruction: {
      parts: [
        {
          text: systemPrompt,
        },
      ],
    },
  };

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      if (response.status === 401 || response.status === 403) {
        throw new Error('Invalid API Key. Please check your settings.');
      }
      throw new Error(
        errorData.error?.message || `API Error: ${response.statusText}`
      );
    }

    const data = await response.json();

    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
      throw new Error('Invalid response from API');
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to get response from Gemini API');
  }
}
