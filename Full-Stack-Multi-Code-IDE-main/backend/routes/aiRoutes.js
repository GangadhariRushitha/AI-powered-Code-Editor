// const express=require("express");
// const  axios =require("axios");
// const dotenv =require( "dotenv");

// dotenv.config();

// const router = express.Router();

// router.post("/gemini", async (req, res) => {
//   try {
//     const { prompt } = req.body; // Expecting { prompt: "your text" }

//     const geminiResponse = await axios.post(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBo6IJkhMxMGh2uK9rYFX2J0E0gnqqkNVg`,
//       {
//         contents: [
//           {
//             parts: [
//               {
//                 text: prompt, // 👈 uses your text here
//               },
//             ],
//           },
//         ],
//       }
//     );

//     const answer =
//       geminiResponse.data.candidates[0].content.parts[0].text || "No answer found.";

//     res.json({ success: true, answer });
//   } catch (err) {
//     console.error(err.response?.data || err.message);
//     res.status(500).json({ success: false, message: "Gemini request failed" });
//   }
// });

// module.export= router;



const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/meta-chat', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`,
            {
                contents: [{ parts: [{ text: prompt }] }]
            }
        );

        const answer = response.data.candidates[0].content.parts[0].text;
        res.json({ answer });

    } catch (err) {
        console.error(err.response?.data || err.message);
        res.status(500).json({ error: 'Something went wrong' });
    }
});

module.exports = router;
