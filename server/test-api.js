import { askAI } from "./ai.js";



const response=await fetch("http://localhost:5000/api/chat",{
    method:"POST",
    headers:{"Content-Type": "application/json"},
     body: JSON.stringify({ message: "Hello" }),
})

const data=await response.json()
console.log(response.status, data);

const answer=await askAI("what is mongodb in one sentence")
console.log(answer)

