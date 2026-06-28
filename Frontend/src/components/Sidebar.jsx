import '../styles/Sidebar.css'
import { MyContext } from "../MyContext.jsx"
import { useContext, useEffect } from "react";
import {v1 as uuidv1} from "uuid"



function Sidebar()
{
    const{ allThreads,setAllThreads,currThreadId,setNewChat,setReply,setPrompt,setCurrThreadId,setPrevChats}=useContext(MyContext);

    const getAllThreads=async ()=>{
       try
       {
        const response= await  fetch("http://localhost:8080/api/thread");
        const res =  await response.json()
        const filterData=res.map((thread)=>({threadId:thread.threadId,title:thread.title}))
        setAllThreads(filterData);
       }
       catch(err)
       {
        console.log(err);
       }
    }

    useEffect(()=>{
        getAllThreads();
    },[currThreadId])

    const createNewChat=()=>{
             setNewChat(true);
             setPrompt("");
             setReply(null);
             setCurrThreadId(uuidv1());
             setPrevChats([]);
             setReply(null);
             

}

const changeThread = async (newthreadId)=>{
    setCurrThreadId(newthreadId);
    try{
    const response= await  fetch(`http://localhost:8080/api/thread/${newthreadId}`)

    const res = await response.json();
    setPrevChats(res);
    setNewChat(false)
    }
    catch(err)
    {
        console.log(err);
    }

}

const deleteThread = async(threadId)=>{
    try{
  const response= await fetch(`http://localhost:8080/api/thread/${threadId}`,{method:"DELETE"});
  const res= await response.json();
    setAllThreads(prev=>prev.filter(thread=>thread.threadId !==threadId));

    if(threadId===currThreadId)
    {
        createNewChat();
    }
    }
    catch(err)
    {
        console.log(err);
    }
}
    return(
        <section className='sidebar'>
            <button onClick={createNewChat}>
                <img className='logo' src='src/assets/image.png' alt='pi image'/>
             <span> <i className="fa-solid fa-pen-to-square"></i></span>  
            </button>
      

      <ul className='history'>
       {
        allThreads?.map((thread,idx)=>(
        <li onClick={()=>changeThread(thread.threadId)} key={idx} className={thread.threadId===currThreadId?"higlighted":" "}>
            {thread.title}  <i className="fa-solid fa-trash" onClick={(e)=>{
                e.stopPropagation();
                deleteThread(thread.threadId)
            }}></i>
        </li>))
       }
       
      </ul>

      <div className='sign'>
        <p>By Pi &hearts;</p>
      </div>
        </section>
    )
}

export default Sidebar;