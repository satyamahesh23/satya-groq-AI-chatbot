import mongoose from "mongoose";

export async function connectDB(params) {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log(" mongodb connect")
}