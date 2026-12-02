import mongoose from "mongoose";
const ChatSchema=new mongoose.Schema(
    {
        question:{type:String,
            required:true
        },
        answer:{
            type:String,
            required:true
        }
    },
    {timestamps:true}
)

export const Chat=mongoose.model("Chat",ChatSchema)