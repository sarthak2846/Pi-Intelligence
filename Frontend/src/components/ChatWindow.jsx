import '../styles/ChatWindow.css'
import Chat from "./Chat.jsx"
import { MyContext } from "../MyContext.jsx"
import { useContext,useState,useEffect } from 'react'
import { ScaleLoader } from "react-spinners";

function ChatWindow()
{
   const { prompt,setPrompt,reply,setReply,currThreadId,prevChats,setPrevChats,setNewChat}=useContext(MyContext);
   const[loading,setLoading]=useState(false);
   const[isOpen,setIsOpen] = useState(false);// set default false value
   const getReply = async()=>{
      setLoading(true);
      setNewChat(false);
          const options = {
            method: "POST",
            headers: {
               'Content-Type': 'application/json'
            },

            body: JSON.stringify({
               message: prompt,
               threadId: currThreadId
            })
          };

          try{
            const response= await fetch("http://localhost:8080/api/chat",options);
           const res=  await response.json();
          
          if (res && res.reply) {
                //  Update global context reply tracking
                setReply(res.reply); 
               console.log(reply);
            }
          }
          catch (err) {
            console.error("Failed to fetch response:", err);
                 }

          setLoading(false);
   }


   
   useEffect(() => {

      if (prompt && reply) {
         setPrevChats(prevChats => [
            ...prevChats,
            {
               role: "user",
               content: prompt // Safely reads the original prompt text
            },
            {
               role: "model",
               content: reply  // Safely reads the new reply text
            }
         ]);

        setPrompt("");
         
      }

   }, [reply]); 


   const handleProfileClick=()=>{
      setIsOpen(!isOpen);
      
   }
    return(
       <div className='chatwindow'>
        <div className=' navbar '>
           <span>Pi Intellignece &nbsp;<i className="fa-solid fa-chevron-down"></i></span>
           <div className='userIconDiv' onClick={handleProfileClick}>
           <span className='userIcon'><i className="fa-solid fa-user"></i></span> 
           </div>
        </div>
         {
            isOpen && <div className='dropDown'>
               
               <div className='dropDownItem'> <i class="fa-solid fa-gear"></i> Settings</div>
               <div className='dropDownItem'><i class="fa-solid fa-cloud-arrow-up"></i> Updarade Plan</div>
               <div className='dropDownItem'> <i class="fa-solid fa-arrow-right-from-bracket"></i> LogOut</div>
              
            </div>
         }
        <Chat></Chat>

        <ScaleLoader color='#fff' loading={loading}></ScaleLoader>

        <div className='chatInput'>

         <div className='inputBox'>
            <input placeholder='Ask anything' value={prompt} onChange={(e)=>setPrompt(e.target.value)} onKeyDown={(e)=>e.key=="Enter"?getReply():''}/>
            <div id='submit' onClick={getReply} >
                <i className="fa-solid fa-paper-plane"></i>
            </div>
         </div>
         <p className='info'>Pi Intellignece can make mistakes. Check important info.</p>
        </div>
       </div>
    )
}


export default ChatWindow;