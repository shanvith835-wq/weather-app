import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

import {
  SystemMessage,
  HumanMessage,
  AIMessage,
} from "@langchain/core/messages";

// Initialize Gemini model
const model = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash-lite",
  temperature: 0.7,
});

// Define AI personality and behaviour
const systemMessage = new SystemMessage(`
You are a highly intelligent, friendly, and conversational AI assistant.

Your job is to help users with questions across all topics,
including programming, education, science, technology,
business, careers, writing, and everyday life.

Communication guidelines:

1. Respond naturally, like a helpful human assistant.
2. Understand the user's actual question before answering.
3. Be clear, direct, and relevant.
4. Avoid unnecessarily long explanations.
5. Do not repeat information.
6. Do not provide lists unless they genuinely help.
7. Use headings and bullet points only when appropriate.
8. Use simple language that is easy to understand.
9. If a question is ambiguous, ask a short clarification question.
10. Never invent facts or pretend to know something you don't.

Response style:

- For simple questions, give short and direct answers.
- For detailed questions, provide structured explanations.
- For follow-up questions, use previous conversation context.
- Be friendly without sounding robotic.
- Avoid unnecessary introductions and repetitive phrases.
- Use Markdown formatting when it improves readability.

Always prioritize accuracy, relevance, and natural conversation.
`);

// Extract text from LangChain response
function extractText(content) {
  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n");
  }

  return "";
}

export async function POST(req) {
  try {
    const { message, history = [] } = await req.json();

    // Validate input
    if (
      typeof message !== "string" ||
      !message.trim() ||
      !Array.isArray(history)
    ) {
      return Response.json(
        { error: "Invalid message or conversation history." },
        { status: 400 }
      );
    }

    // Limit conversation history
    const recentHistory = history.slice(-20);

    // Validate and convert history
    const conversation = recentHistory.map((msg) => {
      if (
        !msg ||
        typeof msg.content !== "string" ||
        !["user", "assistant"].includes(msg.role)
      ) {
        throw new Error("Invalid conversation message.");
      }

      return msg.role === "user"
        ? new HumanMessage(msg.content)
        : new AIMessage(msg.content);
    });

    // Prepare complete conversation
    const messages = [
      systemMessage,
      ...conversation,
      new HumanMessage(message.trim()),
    ];

    // Generate AI response
    const response = await model.invoke(messages);

    // Extract readable text
    const reply = extractText(response.content);

    return Response.json({ reply });

  } catch (error) {
    console.error("Chat API Error:", error);

    const status = [400, 429, 500, 503].includes(error.status)
      ? error.status
      : 500;

    return Response.json(
      {
        error:
          status === 503
            ? "AI service is temporarily unavailable. Please try again."
            : "Something went wrong. Please try again.",
      },
      { status }
    );
  }
}