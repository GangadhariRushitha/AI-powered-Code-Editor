// const OpenAI = require("openai");
// require("dotenv").config();

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const getAISuggestion = async (req, res) => {
//   try {
//     const { code } = req.body;

//     if (!code) return res.status(400).json({ success: false, msg: "Code required" });

//     const completion = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         { role: "system", content: "You are a helpful coding assistant." },
//         { role: "user", content: `Suggest improvements for this code:\n\n${code}` },
//       ],
//     });

//     res.json({ success: true, suggestion: completion.choices[0].message.content });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, msg: "AI suggestion failed." });
//   }
// };

// module.exports = { getAISuggestion };
