import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import "./App.css"

function App() {
  const [messages,setMessages]=useState([])
  const[input,setInput]=useState("")
  const[loading,setLoading]=useState(false)
  // The address of our Express server
const API_URL = "http://localhost:5000/api";

  useEffect(()=>{
    async function loadHistory() {
      try {
        const response=await fetch(`${API_URL}/chats`)
        const chats=await response.json()
        const history=chats.flatMap((chat)=>[
          {role:"user",text:chat.question},
          {role:"ai",text:chat.answer},
        ])
        setMessages(history)
      } catch (error) {
         console.error("Could not load history:", error);
        
      }
      
    }
    loadHistory()
  },[])

  async function sendMessage(event) {
    event.preventDefault();
    const text=input.trim()
    if(!text || loading) return

    setMessages((old)=>[...old,{role:"user",text}])
    setInput("")
    setLoading(true)

    try {
      const response= await fetch(`${API_URL}/chat`,{
        method: "POST",
        // Tell the server the data is JSON
        headers: { "Content-Type": "application/json" },
        // Turn our object into JSON text
        body: JSON.stringify({ message: text }),

      })

      const data=await response.json()
      const reply=response.ok? data.reply : data.error

      setMessages((old)=>[...old,{role:"ai",text:reply}])
    } catch (error) {
      console.error("Request failed:", error);
      setMessages((old)=>[...old,{role:"ai",text:'Cannot reach the server.'}])
      
    }
    setLoading(false)
    
  }
  return (
    <div className='app'>
      <h1>AI Satya Chat</h1>
           <div className='messages'>
        {messages.map((msg,index)=>(
          <div key={index} className={`bubble ${msg.role}`}>{msg.text}</div>
        ))}
        {loading && <div className='bubble ai'>Thinking....</div>}
      </div>
      <form onSubmit={sendMessage}>
       < input value={input} onChange={(e)=>setInput(e.target.value)} placeholder='ask something'/>
        <button type="submit" disabled={loading}>Send</button>
      </form>

    </div>
  )
}

export default App