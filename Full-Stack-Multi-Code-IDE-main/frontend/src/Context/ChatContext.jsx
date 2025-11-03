// import { useState } from "react";
// import { createContext,useContext } from "react";

// const ChatContext=createContext();

// export const ChatProvider=({children})=>{
//     const [message,setMessage]=useState([]);
//     const [prompt,setPrompt]=useState("");
//     const [newRequestLoading,setNewRequestLoading]=useState(false);
    
//     async function fetchResponse() 
//     {
//         if(!prompt.trim()) return alert("write prompt");
//             setNewRequestLoading(true);
//             const userPrompt = prompt;
//              setPrompt("");
//         try{
//             const response=await axios(
//                 {
//                     url:"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBo6IJkhMxMGh2uK9rYFX2J0E0gnqqkNVg",
//                     method:"post",
//                     data:{
//                         contents:[{parts:[{text:prompt}]}],
//                     },
//                 });
//                 const message={
//                     question:prompt,
//                     answer: response["data"]["candidates"][0]["content"]["parts"][0]["text"],
 
//                 };
//                 setMessage((prev)=>[...prev,message])
//                 setNewRequestLoading(false)
//         }catch(error)
//         {
//             alert("something went wrong")
//             console.log(error);
//             setNewRequestLoading(false);

//         }
//     }
//     return <ChatContext.Provider value={{fetchResponse,message,prompt,setPrompt,newRequestLoading}}>{children}</ChatContext.Provider>
// }
// export const ChatData=()=>useContext(ChatContext);

import { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]); // Chat messages
  const [prompt, setPrompt] = useState(""); // Current input
  const [loading, setLoading] = useState(false);

  const fetchResponse = async () => {
    if (!prompt.trim()) return; // Don't send empty prompts

    const userPrompt = prompt; // Save current prompt before clearing
    setLoading(true);
    setPrompt("");

    try {
      const res = await fetch("http://localhost:5001/meta-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userPrompt }),
      });

      const data = await res.json();

      if (res.ok && data.answer) {
        const messageObj = {
          question: userPrompt,
          answer: data.answer,
        };
        setMessages((prev) => [...prev, messageObj]);
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChatContext.Provider
      value={{ messages, prompt, setPrompt, fetchResponse, loading }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
