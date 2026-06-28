import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import cors from "cors";
import chatRoutes from "./routes/chat.routes.js"

const app=express();
const PORT=8080;

app.use(express.json());
app.use(cors());


app.listen(PORT,()=>{
    console.log(`listening at port ${PORT}`)
    connectDB()
})

app.use("/api",chatRoutes)


const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected with database!")
    }
    catch(err){
        console.log("failed to connect with db ",err);
    }
}




// app.post('/test', async (req, res) => {
//     const apiKey = process.env.GEMINI_API_KEY;
//     const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`;

//     // Define your manual message structure here
   

//     const options = {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             contents: [
//                 {
//                     role: "user",
//                    parts: [
//                     { text: req.body.message }
//                     ] 
//                 }
//             ]
//         })
//     };

//     try {
//         const response = await fetch(url, options);
//         const data = await response.json();
        
//         const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;

//         if (!aiResponse) {
//             return res.status(500).json({ error: "No response text generated from Gemini." });
//         }
//       res.send(aiResponse);
   
      
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

