// import React from "react";
// import { useChatData } from "../Context/ChatContext";

// const ChatPage = () => {
//   const { messages, prompt, setPrompt, fetchResponse, loading } = useChatData();

//   return (
//     <div className="chat-container" style={{ padding: "20px" }}>
//       <h2>AI Chat Assistant 🤖</h2>

//       {/* Chat Messages */}
//       <div
//         className="messages"
//         style={{
//           border: "1px solid #ccc",
//           padding: "10px",
//           borderRadius: "8px",
//           height: "300px",
//           overflowY: "auto",
//           marginBottom: "10px",
//         }}
//       >
//         {messages.length === 0 && <p>No messages yet</p>}

//         {messages.map((msg, i) => (
//           <div key={i} style={{ marginBottom: "15px" }}>
//             <p><strong>You:</strong> {msg.question}</p>
//             <p><strong>AI:</strong> {msg.answer}</p>
//           </div>
//         ))}
//       </div>

//       {/* Input Box */}
//       <div style={{ display: "flex", gap: "10px" }}>
//         <input
//           type="text"
//           placeholder="Type your question..."
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           style={{ flex: 1, padding: "10px", borderRadius: "8px" }}
//         />
//         <button
//           onClick={fetchResponse}
//           disabled={loading}
//           style={{
//             backgroundColor: "#4CAF50",
//             color: "white",
//             padding: "10px 15px",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           {loading ? "Thinking..." : "Send"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ChatPage;
