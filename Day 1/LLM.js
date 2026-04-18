import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
const ai = new GoogleGenAI({ apiKey: "AIzaSyBXJyb-wndRqnv91iD0Ve5CLKxvpRxCJoM"});

const History = []

async function Chatting(userProblem) {
  //jo question aya hai usko history me push kr rhe hai
  History.push({
    role: "user",
    parts: [{text:userProblem}],
  })

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: History
  });

  //answer store kar rhe hai history me
   History.push({
    role: "model",
    parts: [{text:response.text}],
  })

  console.log(response.text);
}

async function main() {
  const userProblem = await readlineSync.question("Ask me a Question -->");
  await Chatting(userProblem);
  main();
}
main();//main function run karane ke liye 