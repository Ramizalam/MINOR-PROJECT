const { GoogleGenAI } = require("@google/genai");
const GEMINI_API_KEY = 'AIzaSyA6C974J-6iUxkuXrmp5Sry4Vt5GoqnxQk';

const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: 'Why is the sky blue?',
  });
  console.log(response.text);
}

main();