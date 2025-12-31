import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/generate", async (req, res) => {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Rédige un texte professionnel impeccable en français." },
      { role: "user", content: req.body.input }
    ]
  });
  res.json({ text: completion.choices[0].message.content });
});

app.listen(3000, () => console.log("TextAI Pro backend live"));