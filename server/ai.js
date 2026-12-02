import "dotenv/config"
import { ChatGroq } from "@langchain/groq"

export const model=new ChatGroq ({
    model:process.env.GROQ_MODEL,
    temperature:0.7
})

export async function askAI(question){
    const response=await model.invoke([
        {
            role:"system",
            content:"you are helful assistant keep answers short"
        },
        {
            role:"user",
            content:question
        }
    ])


    return response.text
}
