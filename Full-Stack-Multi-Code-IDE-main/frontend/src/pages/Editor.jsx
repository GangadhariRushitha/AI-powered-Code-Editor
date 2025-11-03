// import React, { useEffect, useState } from 'react';
// import Navbar from '../components/Navbar';
// import Editor2 from '@monaco-editor/react';
// import { useParams } from 'react-router-dom';
// import { api_base_url } from '../helper';
// import { toast } from 'react-toastify';

// const Editor = () => {
//     const { id } = useParams(); // Extract project ID from URL params
//   const [code, setCode] = useState(""); // State to hold the code
//   const [output, setOutput] = useState("");
//   const [error, setError] = useState(false);

//   const [data, setData] = useState(null);

//   // Fetch project data on mount
//   useEffect(() => {
//     fetch(`${api_base_url}/getProject`, {
//       mode: 'cors',
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         token: localStorage.getItem('token'),
//         projectId: id,
//       }),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           setCode(data.project.code); // Set the fetched code
//           setData(data.project);
//         } else {
//           toast.error(data.msg);
//         }
//       })
//       .catch((err) => {
//         console.error('Error fetching project:', err);
//         toast.error('Failed to load project.');
//       });
//   }, [id]);

//   // Save project function
//   const saveProject = () => {
//     const trimmedCode = code?.toString().trim(); // Ensure code is a string and trimmed
//     console.log('Saving code:', trimmedCode); // Debug log

//     fetch(`${api_base_url}/saveProject`, {
//       mode: 'cors',
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         token: localStorage.getItem('token'),
//         projectId: id,
//         code: trimmedCode, // Use the latest code state
//       }),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           toast.success(data.msg);
//         } else {
//           toast.error(data.msg);
//         }
//       })
//       .catch((err) => {
//         console.error('Error saving project:', err);
//         toast.error('Failed to save the project.');
//       });
//   };

//   // Shortcut handler for saving with Ctrl+S
//   const handleSaveShortcut = (e) => {
//     if (e.ctrlKey && e.key === 's') {
//       e.preventDefault(); // Prevent browser's default save behavior
//       saveProject(); // Call the save function
//     }
//   };

//   // Add and clean up keyboard event listener
//   useEffect(() => {
//     window.addEventListener('keydown', handleSaveShortcut);
//     return () => {
//       window.removeEventListener('keydown', handleSaveShortcut);
//     };
//   }, [code]); // Reattach when `code` changes

//   const runProject = () => {
//     fetch("https://emkc.org/api/v2/piston/execute", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         language: data.projLanguage,
//         version: data.version,
//         files: [
//           {
//             filename: data.name + data.projLanguage === "python" ? ".py" : data.projLanguage === "java" ? ".java" : data.projLanguage === "javascript" ? ".js" : data.projLanguage === "c" ? ".c" : data.projLanguage === "cpp" ? ".cpp" : data.projLanguage === "bash" ? ".sh" : "",
//             content: code
//           }
//         ]
//       })
//     }).then(res => res.json()).then(data => {
//       console.log(data)
//       setOutput(data.run.output);
//       setError(data.run.code === 1 ? true : false);
//     })
//   }


//   return (
//     <>
//       <Navbar />
//       <div className="flex items-center justify-between" style={{ height: 'calc(100vh - 90px)' }}>
//         <div className="left w-[50%] h-full">
//           <Editor2
//             onChange={(newCode) => {
//               console.log('New Code:', newCode); // Debug: Log changes
//               setCode(newCode || ''); // Update state
//             }}
//             theme="vs-dark"
//             height="100%"
//             width="100%"
//             language="python"
//             value={code} // Bind editor to state
//           />
//         </div>
//         <div className="right p-[15px] w-[50%] h-full bg-[#27272a]">
//           <div className="flex pb-3 border-b-[1px] border-b-[#1e1e1f] items-center justify-between px-[30px]">
//             <p className="p-0 m-0">Output</p>
//             <button
//               className="btnNormal !w-fit !px-[20px] bg-blue-500 transition-all hover:bg-blue-600"
//               onClick={runProject} // Save when clicking the button
//             >
//               run
//             </button>




//           </div>
//             <pre className={`w-full h-[75vh] ${error ? "text-red-500" : ""}`} style={{textWrap: "nowrap"}}>{output}</pre>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Editor;

// import React, { useState, useEffect } from "react";
// import Editor2 from "@monaco-editor/react";
// import { useParams } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { toast } from "react-toastify";
// import { api_base_url } from "../helper";
// import { useChat } from "../Context/ChatContext";
// import { CgProfile } from "react-icons/cg";
// import { FaRobot } from "react-icons/fa";
// import { LoadingSmall } from "../components/Loading";

// const Editor = () => {
//   const { id } = useParams();
//   const [code, setCode] = useState("");
//   const [output, setOutput] = useState("");
//   const [data, setData] = useState(null);
//   const [error, setError] = useState(false);

//   const { messages, prompt, setPrompt, fetchResponse, loading } = useChat();

//   // Fetch project data
//   useEffect(() => {
//     fetch(`${api_base_url}/getProject`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ token: localStorage.getItem("token"), projectId: id }),
//     })
//       .then((res) => res.json())
//       .then((resData) => {
//         if (resData.success) {
//           setData(resData.project);
//           setCode(resData.project.code);
//         } else {
//           toast.error(resData.msg);
//         }
//       })
//       .catch(() => toast.error("Failed to load project."));
//   }, [id]);

//   // Run project
//   const runProject = async () => {
//     if (!data) return toast.error("Project not loaded yet.");
//     try {
//       const res = await fetch("https://emkc.org/api/v2/piston/execute", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           language: data.projLanguage,
//           version: data.version,
//           files: [
//             {
//               filename: data.name + (data.projLanguage === "cpp" ? ".cpp" : "." + data.projLanguage),
//               content: code,
//             },
//           ],
//         }),
//       });
//       const resData = await res.json();
//       setOutput(resData.run.output || "");
//       setError(resData.run.code !== 0);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to run project.");
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     fetchResponse();
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="flex h-[calc(100vh-90px)]">
//         {/* Editor */}
//         <div className="w-1/2 h-full">
//           <Editor2
//             height="100%"
//             width="100%"
//             language={data?.projLanguage || "plaintext"}
//             value={code}
//             onChange={setCode}
//             theme="vs-dark"
//           />
//         </div>

//         {/* Output & Chat */}
//         <div className="w-1/2 h-full bg-[#27272a] p-4 flex flex-col">
//           <div className="flex justify-between items-center border-b border-[#1e1e1f] pb-2 mb-2">
//             <p className="text-white">Output</p>
//             <button onClick={runProject} className="bg-blue-500 px-4 py-1 rounded hover:bg-blue-600">
//               Run
//             </button>
//           </div>

//           {/* Chat messages */}
//           <div className="flex-1 overflow-y-auto mb-2">
//             {messages.length === 0 && <p className="text-gray-400">No chat yet</p>}
//             {messages.map((msg, idx) => (
//               <div key={idx} className="mb-3">
//                 <div className="flex items-center bg-blue-700 p-3 rounded text-white mb-1">
//                   <CgProfile className="mr-2" /> {msg.question}
//                 </div>
//                 <div className="flex items-center bg-gray-700 p-3 rounded text-white">
//                   <FaRobot className="mr-2" /> <span dangerouslySetInnerHTML={{ __html: msg.answer }} />
//                 </div>
//               </div>
//             ))}
//             {loading && <LoadingSmall />}
//           </div>

//           {/* Input */}
//           <form className="flex" onSubmit={handleSubmit}>
//             <input
//               className="flex-1 p-2 rounded-l bg-gray-800 text-white outline-none"
//               placeholder="Type a prompt..."
//               value={prompt}
//               onChange={(e) => setPrompt(e.target.value)}
//             />
//             <button
//               type="submit"
//               className="bg-blue-500 px-4 rounded-r hover:bg-blue-600"
//             >
//               Send
//             </button>
//           </form>

//           {/* Project output */}
//           <pre
//             className={`mt-2 p-2 overflow-auto flex-1 ${
//               error ? "text-red-500" : "text-white"
//             }`}
//             style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
//           >
//             {output}
//           </pre>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Editor;
// the above is perfect 









import React, { useState, useEffect } from "react";
import Editor2 from "@monaco-editor/react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { api_base_url } from "../helper";
import { useChat } from "../Context/ChatContext";
import { CgProfile } from "react-icons/cg";
import { FaRobot } from "react-icons/fa";
import { LoadingSmall } from "../components/Loading";

const Editor = () => {
  const { id } = useParams();
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const { messages, prompt, setPrompt, fetchResponse, loading } = useChat();

  // Fetch project data
  useEffect(() => {
    fetch(`${api_base_url}/getProject`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: localStorage.getItem("token"), projectId: id }),
    })
      .then((res) => res.json())
      .then((resData) => {
        if (resData.success) {
          setData(resData.project);
          setCode(resData.project.code);
        } else {
          toast.error(resData.msg);
        }
      })
      .catch(() => toast.error("Failed to load project."));
  }, [id]);

  // Run project
  const runProject = async () => {
    if (!data) return toast.error("Project not loaded yet.");
    try {
      const res = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: data.projLanguage,
          version: data.version,
          files: [
            {
              filename:
                data.name + (data.projLanguage === "cpp" ? ".cpp" : "." + data.projLanguage),
              content: code,
            },
          ],
        }),
      });
      const resData = await res.json();
      setOutput(resData.run.output || "");
      setError(resData.run.code !== 0);
    } catch (err) {
      console.error(err);
      toast.error("Failed to run project.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchResponse();
  };

  return (
    <>
      <Navbar />
      <div className="flex h-[calc(100vh-90px)]">
        {/* Editor */}
        <div className="w-1/2 h-full">
          <Editor2
            height="100%"
            width="100%"
            language={data?.projLanguage || "plaintext"}
            value={code}
            onChange={setCode}
            theme="vs-dark"
          />
        </div>

        {/* Output */}
        <div className="w-1/2 h-full bg-[#27272a] p-4 flex flex-col">
          <div className="flex justify-between items-center border-b border-[#1e1e1f] pb-2 mb-2">
            <p className="text-white">Output</p>
            <button
              onClick={runProject}
              className="bg-blue-500 px-4 py-1 rounded hover:bg-blue-600"
            >
              Run
            </button>
          </div>

          <pre
            className={`flex-1 p-2 overflow-auto ${error ? "text-red-500" : "text-white"}`}
            style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
          >
            {output}
          </pre>
        </div>

        {/* Floating Meta Chat Icon */}
        <div
          className="fixed bottom-5 right-5 bg-blue-600 p-4 rounded-full shadow-lg cursor-pointer flex items-center justify-center z-50 hover:bg-blue-700"
          onClick={() => setShowChat((prev) => !prev)}
        >
          <FaRobot className="text-white text-2xl" />
        </div>

        {/* Chat Popup */}
        {showChat && (
          <div className="fixed bottom-20 right-5 w-80 max-h-[400px] bg-[#27272a] rounded-lg shadow-lg flex flex-col z-50">
            <div className="flex justify-between items-center p-2 border-b border-gray-600">
              <p className="text-white font-semibold">Chat</p>
              <button className="text-white" onClick={() => setShowChat(false)}>
                ✕
              </button>
            </div>

            <div className="flex-1 p-2 overflow-y-auto">
              {messages.length === 0 && <p className="text-gray-400">No chat yet</p>}
              {messages.map((msg, idx) => (
                <div key={idx} className="mb-2">
                  <div className="flex items-center bg-blue-700 p-2 rounded text-white mb-1">
                    <CgProfile className="mr-2" /> {msg.question}
                  </div>
                  <div className="flex items-center bg-gray-700 p-2 rounded text-white">
                    <FaRobot className="mr-2" />{" "}
                    <span dangerouslySetInnerHTML={{ __html: msg.answer }} />
                  </div>
                </div>
              ))}
              {loading && <LoadingSmall />}
            </div>

            <form className="flex p-2 border-t border-gray-600" onSubmit={handleSubmit}>
              <input
                className="flex-1 p-1 rounded-l bg-gray-800 text-white outline-none text-sm"
                placeholder="Type a prompt..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                type="submit"
                className="bg-blue-500 px-3 rounded-r hover:bg-blue-600 text-sm"
              >
                Send
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

export default Editor;
