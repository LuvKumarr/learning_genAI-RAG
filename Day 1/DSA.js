import { GoogleGenAI } from "@google/genai";
import readlinesync from "readline-sync";

const ai = new GoogleGenAI({ apiKey: "AIzaSyBXJyb-wndRqnv91iD0Ve5CLKxvpRxCJoM" });

const History = []

async function DSAChat(userProblem) {

    History.push({
        role: "user",
        parts: [{ text:userProblem}],
    })

    const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: History,
    config: {
      systemInstruction: "You are a Data Structure and Algorithm instructor.You will only reply to hte question related to Data Structurte and algorithmyou have to solve query if asked, and reply the solution in every langauge that a user asks, if user ask anything unrelated to the DSA, then reply them rudely  and if not then reply softly and make them understand in easiest way possible",
    },
    });
    History.push({
        role:"model",
        parts: [{text: response.text}],
    })
  console.log("\n DSA Teacher ->",response.text);
}

async function main(){
    const userProblem = readlinesync.question("Ask me any DSA Question-->");
    await DSAChat(userProblem);
    main();
}

main();