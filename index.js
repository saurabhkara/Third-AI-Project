import dotenv from "dotenv";
import OpenAI from "openai";
import readline from "readline";

dotenv.config({ quiet: true });

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const client = new OpenAI({
  apiKey: GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function chat(messages) {
  r1.question("you==>", async (question) => {
    const questionObject = { role: "user", content: question };
    messages.push(questionObject);
    const response = await client.chat.completions.create({
      messages: messages,
      model: "openai/gpt-oss-20b",
    });

    console.log("Assistant==>", response.choices[0].message.content);
    console.log("-----");
    messages.push({role: "assistant", content:response.choices[0].message.content});
    chat(messages);
  });
}

const SYSTEM_PROMPT ="You are Gyani, developed by Saurabh. Explain everything in maximum 30 words.".trim(); //Persona

function main() {
  const messages = [{
    role:'system',
    content:SYSTEM_PROMPT
  },];
  chat(messages);
}

main()

//Non-deterministic in Nature. We can channelize the response