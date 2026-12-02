
import "dotenv/config";
import express from "express";
import cors from "cors";
import { graph } from "./graph.js";
import { connectDB } from "./db.js";
import { Chat } from "./models/Chat.js";

const app = express();

const PORT = process.env.PORT || 5000;

// Allow our React app to call this server
app.use(cors({ origin: "http://localhost:5173" }));
// Convert incoming JSON into req.body
app.use(express.json());

// Health route
app.get("/api/health", (req, res) => {
  // Reply with a simple status
  res.json({ status: "ok" });
// End of the health route
});

// Chat route: ask the AI and save the result
app.post("/api/chat", async (req, res) => {
  // Read the message from the request
  const message = req.body?.message;

  // Reject anything that isn't text, or is only spaces
  if (typeof message !== "string" || !message.trim()) {
    // Send error 400 and stop
    return res.status(400).json({ error: "Message is required" });
  // End of the check
  }

 
  try {
    // Run the graph to get an answer
    const result = await graph.invoke({ question: message });
    // NEW: save the question and answer in MongoDB
    await Chat.create({ question: result.question, answer: result.answer });
    // Send the answer back
    res.json({ reply: result.answer });
  // Run this if something failed
  } catch (error) {
    // Print the reason
    console.error("Chat error:", error.message);
    // Send error 500
    res.status(500).json({ error: "Could not get an AI answer" });
  // End of error handling
  }
// End of the chat route
});

// NEW: route that returns all saved chats
app.get("/api/chats", async (req, res) => {
  // Try to read the database
  try {
    // Find all chats, oldest first (1 means ascending)
    const chats = await Chat.find().sort({ createdAt: 1 });
    // Send them back
    res.json(chats);
  // Run this if reading failed
  } catch (error) {
    // Print the reason
    console.error("History error:", error.message);
    // Send error 500
    res.status(500).json({ error: "Could not load chats" });
  // End of error handling
  }
// End of the history route
});

// NEW: connect to the database before accepting requests
await connectDB();

// Start the server
app.listen(PORT, (error) => {

  if (error) throw error;
  
  console.log(`Server running on http://localhost:${PORT}`);

});