// import { useState } from "react";
// import axios from "axios";

// function AIAssistant({ editorValue, setEditorValue, language }) {
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleGenerate = async () => {
//     setLoading(true);
//     const { data } = await axios.post("/api/ai/generate", { prompt, language });
//     setEditorValue(data.code);
//     setLoading(false);
//   };

//   return (
//     <div className="p-4 bg-gray-100 rounded-lg w-1/3">
//       <h2 className="text-lg font-semibold mb-2">AI Code Assistant</h2>
//       <textarea
//         className="border p-2 w-full rounded mb-2"
//         placeholder="Describe what you want to build..."
//         value={prompt}
//         onChange={(e) => setPrompt(e.target.value)}
//       />
//       <button
//         onClick={handleGenerate}
//         disabled={loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         {loading ? "Generating..." : "Generate Code"}
//       </button>
//     </div>
//   );
// }

// export default AIAssistant;
