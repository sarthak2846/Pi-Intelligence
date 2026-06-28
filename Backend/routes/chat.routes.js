import express from "express";
import Thread from "../models/Thread.models.js";
import getGeminiAPIResponse from "../utils/gemini.utils.js";
const router = express.Router();

// test

router.post("/test", async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "mvx",
      title: "Testing new Thread by mvx",
    });

    const response = await thread.save();
    res.send(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to save the data in database" });
  }
});

router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 });
    //descending order of updated at
    // sorted data on the basis of updated at descending order
    res.json(threads);
  } catch (err) {
    
    res.status(500).json({ error: "failed to fetch the thread" });
  }
});

router.get("/thread/:threadId", async (req, res) => {
  
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({ threadId });
    if (!thread) {
      res.status(404).json({ error: "Thread not found" });
    } else {
      res.json(thread.messages);
    }
  } catch (err) {
   
    res.status(500).json({ error: "failed to fetch the chat" });
  }
});



router.delete("/thread/:threadId",async(req,res)=>{
    const {threadId} =req.params;

    try {
    const deletedThread= await Thread.findOneAndDelete({threadId});
    if(!deletedThread)
    {
         res.status(404).json({error:"Failed to delete thread"})
    }
    else{
        res.status(200).json({success:"Thread  deleted successfully"})
    }
       }
    catch(err){
     
    res.status(500).json({ error: "failed to  delete the Thread" });
    }
})

router.post("/chat", async (req, res) => {

    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({ error: "missing required fields" });
    }

    try {
   
        let thread = await Thread.findOne({ threadId });
        

        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: [{ role: "user", content: message }]
            });
        } else {
            thread.messages.push({ role: "user", content: message });
        }

       
        const modelReply = await getGeminiAPIResponse(message);
        console.log("👉 6. Gemini replied successfully:", modelReply);

       
        thread.messages.push({ role: "model", content: modelReply });
        thread.updatedAt = new Date();

        await thread.save();
        res.json({ reply: modelReply });
        
    } catch (err) {

        
        if (!res.headersSent) {
            res.status(500).json({ error: "something went wrong" });
            
        }
    }
});



export default router;
