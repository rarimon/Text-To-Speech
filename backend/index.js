import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import textToSpeech from "@google-cloud/text-to-speech";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Google TTS client
const client = new textToSpeech.TextToSpeechClient({
    keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
});

// API endpoint
app.post("/api/tts", async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) return res.status(400).json({ error: "Text is required" });

        const request = {
            input: { text },
            voice: { languageCode: "bn-BD", ssmlGender: "NEUTRAL" },
            audioConfig: { audioEncoding: "MP3" },
        };

        const [response] = await client.synthesizeSpeech(request);

        // Convert audio to base64
        const audioContent = response.audioContent.toString("base64");
        res.json({ audioContent });
    } catch (err) {
        console.error("TTS Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
