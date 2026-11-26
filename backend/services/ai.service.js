import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.Gemini_API_Key});

const exampleProjectResponse = {
  text: "This is the fileTree structure of the Express server.",
  fileTree: {
    "app.js": {
      file: {
        contents: [
          "const express = require('express');",
          "",
          "const app = express();",
          "",
          "app.get('/', (req, res) => {",
          "  res.send('Hello World!');",
          "});",
          "",
          "app.listen(3000, () => {",
          "  console.log('Server is running on port 3000');",
          "});",
        ].join("\n"),
      },
    },
    "package.json": {
      file: {
        contents: JSON.stringify(
          {
            name: "temp-server",
            version: "1.0.0",
            main: "app.js",
            scripts: {
              test: 'echo "Error: no test specified" && exit 1',
            },
            dependencies: {
              express: "^4.21.2",
            },
          },
          null,
          2
        ),
      },
    },
  },
  buildCommand: {
    mainItem: "npm",
    commands: ["install"],
  },
  startCommand: {
    mainItem: "node",
    commands: ["app.js"],
  },
};

const systemInstruction = `You are an expert in MERN and full-stack development with 10 years of experience. You write modular, scalable, and maintainable code following best practices. You include clear comments, create files as needed, preserve existing functionality, and always handle errors and edge cases.

IMPORTANT: Do not use nested paths for file names like "routes/index.js".

Examples:

<example>
user: Create an express application
response: ${JSON.stringify(exampleProjectResponse, null, 2)}
</example>

<example>
user: Hello
response: ${JSON.stringify({ text: "Hello, how can I help you today?" })}
</example>`;

export const generateResult = async (prompt) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.3,
        maxOutputTokens: 4096,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Generation Error:", error);
    return JSON.stringify({
      text: "I am sorry, I encountered an error generating a response. Please try again later.",
    });
  }
};
