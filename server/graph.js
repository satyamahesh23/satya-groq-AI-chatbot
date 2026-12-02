
import { StateGraph, StateSchema, START, END } from "@langchain/langgraph";
import * as z from "zod";
import { askAI } from "./ai.js";


const State = new StateSchema({
  question: z.string(),
  answer: z.string(),
});


function cleanQuestion(state) {
  return { question: state.question.trim() };
}

// Node 2: get an answer from the AI
async function generateAnswer(state) {
  console.log("Sending to AI:", state.question);
  const answer = await askAI(state.question);
  return { answer };
}


export const graph = new StateGraph(State)

  .addNode("cleanQuestion", cleanQuestion)
  .addNode("generateAnswer", generateAnswer)
  .addEdge(START, "cleanQuestion")
  .addEdge("cleanQuestion", "generateAnswer")
  .addEdge("generateAnswer", END)
  .compile();