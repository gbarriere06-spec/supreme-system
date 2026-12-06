
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();

app.use(express.json({ limit: "20kb" }));

// Affichage du site
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Vérification du serveur
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    name: "SUPREME AI"
  });
});

// Discussion avec SUPREME AI
app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        reply: "Écris un message pour commencer."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        reply: "L'intelligence artificielle n'est pas encore configurée."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Tu es SUPRÊME AI, un assistant utile et sympathique. Tu réponds toujours en français.",
      input: message.trim()
    });

    res.json({
      reply: response.output_text || "Je n'ai pas pu répondre."
    });

  } catch (error) {
    console.error("Erreur API :", error.message);

    res.status(500).json({
      reply: "Une erreur est survenue. Réessaie plus tard."
    });
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("SUPREME AI est démarré !");
});


