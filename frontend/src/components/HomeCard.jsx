import React, { useState, useEffect } from "react";
import {toast} from "react-toastify";

// Language full names mapping
const languageNames = {
    "af-ZA": "Afrikaans (South Africa)",
    "am-ET": "Amharic (Ethiopia)",
    "ar-XA": "Arabic",
    "ar-AR": "Arabic (Arab Region)",
    "bn-BD": "Bangla (Bangladesh)",
    "bn-IN": "Bangla (India)",
    "bs-BA": "Bosnian (Bosnia and Herzegovina)",
    "ca-ES": "Catalan (Spain)",
    "cs-CZ": "Czech (Czech Republic)",
    "da-DK": "Danish (Denmark)",
    "de-DE": "German (Germany)",
    "el-GR": "Greek (Greece)",
    "en-AU": "English (Australia)",
    "en-GB": "English (United Kingdom)",
    "en-IN": "English (India)",
    "en-US": "English (United States)",
    "es-ES": "Spanish (Spain)",
    "es-US": "Spanish (United States)",
    "et-EE": "Estonian (Estonia)",
    "fi-FI": "Finnish (Finland)",
    "fil-PH": "Filipino (Philippines)",
    "fr-CA": "French (Canada)",
    "fr-FR": "French (France)",
    "gu-IN": "Gujarati (India)",
    "hi-IN": "Hindi (India)",
    "hr-HR": "Croatian (Croatia)",
    "hu-HU": "Hungarian (Hungary)",
    "id-ID": "Indonesian (Indonesia)",
    "is-IS": "Icelandic (Iceland)",
    "it-IT": "Italian (Italy)",
    "ja-JP": "Japanese (Japan)",
    "jv-ID": "Javanese (Indonesia)",
    "kn-IN": "Kannada (India)",
    "km-KH": "Khmer (Cambodia)",
    "ko-KR": "Korean (Korea)",
    "lo-LA": "Lao (Laos)",
    "lt-LT": "Lithuanian (Lithuania)",
    "lv-LV": "Latvian (Latvia)",
    "ml-IN": "Malayalam (India)",
    "mr-IN": "Marathi (India)",
    "ms-MY": "Malay (Malaysia)",
    "my-MM": "Burmese (Myanmar)",
    "nb-NO": "Norwegian Bokmål (Norway)",
    "ne-NP": "Nepali (Nepal)",
    "nl-NL": "Dutch (Netherlands)",
    "pl-PL": "Polish (Poland)",
    "pt-BR": "Portuguese (Brazil)",
    "pt-PT": "Portuguese (Portugal)",
    "ro-RO": "Romanian (Romania)",
    "ru-RU": "Russian (Russia)",
    "si-LK": "Sinhala (Sri Lanka)",
    "sk-SK": "Slovak (Slovakia)",
    "sl-SI": "Slovenian (Slovenia)",
    "sr-RS": "Serbian (Serbia)",
    "sv-SE": "Swedish (Sweden)",
    "ta-IN": "Tamil (India)",
    "ta-LK": "Tamil (Sri Lanka)",
    "te-IN": "Telugu (India)",
    "th-TH": "Thai (Thailand)",
    "tr-TR": "Turkish (Turkey)",
    "uk-UA": "Ukrainian (Ukraine)",
    "ur-PK": "Urdu (Pakistan)",
    "vi-VN": "Vietnamese (Vietnam)",
    "zh-CN": "Chinese (Mainland China)",
    "zh-HK": "Chinese (Hong Kong)",
    "zh-TW": "Chinese (Taiwan)"
};


const HomeCard = () => {
    const [formData, setFormData] = useState({ message: "" });
    const [voices, setVoices] = useState([]);
    const [languages, setLanguages] = useState([]);
    const [selectedLanguage, setSelectedLanguage] = useState("");
    const [selectedVoice, setSelectedVoice] = useState("");
    const [audioUrl, setAudioUrl] = useState(null);
    const [loading, setLoading] = useState(false);

    // Fetch voices from backend
    useEffect(() => {
        fetch("https://text-to-speech-api-n6tw.onrender.com/api/voices")
            .then((res) => res.json())
            .then((data) => {
                setVoices(data);
                // Extract unique languageCodes
                const langs = Array.from(new Set(data.flatMap(v => v.languageCodes)));
                setLanguages(langs);
            })
            .catch((err) => console.error(err));
    }, []);

    // Filter voices by selected language
    const filteredVoices = voices.filter(
        (v) => selectedLanguage ? v.languageCodes.includes(selectedLanguage) : true
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.message || !selectedVoice || !selectedLanguage) {
            return toast.warn("Please select language, voice and enter text!");
        }

        setLoading(true);
        setAudioUrl(null);

        try {
            const voiceObj = filteredVoices.find(v => v.name === selectedVoice);

            const postData = {
                text: formData.message,
                languageCode: selectedLanguage,
                voiceName: voiceObj.name,
                ssmlGender: voiceObj.ssmlGender
            };

            const res = await fetch("https://text-to-speech-api-n6tw.onrender.com/api/tts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(postData),
            });

            if (!res.ok) throw new Error("API request failed");

            const data = await res.json();
            setAudioUrl(`data:audio/mp3;base64,${data.audioContent}`);
        } catch (err) {
            console.error(err);
            toast.warn("Failed to generate audio!");
            // alert("Failed to generate audio.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-3">Text To Speech</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Enter Text</label>
                    <textarea
                        className="form-control"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                </div>

                <div className="mb-3">
                    <label>Select Language</label>
                    <select
                        className="form-control"
                        value={selectedLanguage}
                        onChange={(e) => {
                            setSelectedLanguage(e.target.value);
                            setSelectedVoice("");
                        }}
                    >
                        <option value="">-- Select Language --</option>
                        {languages.map((lang, i) => (
                            <option key={i} value={lang}>
                                {languageNames[lang] || lang}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label>Select Voice Model</label>
                    <select
                        className="form-control"
                        value={selectedVoice}
                        onChange={(e) => setSelectedVoice(e.target.value)}
                    >
                        <option value="">-- Select Voice --</option>
                        {filteredVoices.map((v, i) => (
                            <option key={i} value={v.name}>
                                {v.name} ({v.ssmlGender})
                            </option>
                        ))}
                    </select>
                </div>

                <button className="btn btn-success" type="submit" disabled={loading}>
                    {loading ? "Generating..." : "Convert to Speech"}
                </button>
            </form>

            {audioUrl && (
                <div className="mt-4 text-center">
                    <audio controls autoPlay src={audioUrl}></audio>
                    <div className="mt-2">
                        <a href={audioUrl} download="tts-audio.mp3" className="btn btn-primary">
                            Download MP3
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomeCard;
