import React, {Fragment, useState} from 'react';

const HomeCard = () => {
    const [formData, setFormData] = useState({
        message: "",
    });
    const [audioUrl, setAudioUrl] = useState(null);
    const [loading, setLoading] = useState(false);

    // input change handler
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // form submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.message.trim()) return;

        setLoading(true);
        setAudioUrl(null);

        try {
            const res = await fetch("https://text-to-speech-api-n6tw.onrender.com/api/tts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: formData.message }),
            });

            if (!res.ok) {
                throw new Error("API request failed");
            }

            const data = await res.json();
            const audio = `data:audio/mp3;base64,${data.audioContent}`;
            setAudioUrl(audio);
        } catch (error) {
            console.error("Error:", error);
            alert("❌ Failed to generate audio.");
        } finally {
            setLoading(false);
        }
    };



    return (
        <Fragment>


            <section className="">
                <div className="row">

                    <div className="col-lg-8 mx-auto">
                        <div className="card mb-4 mt-5">
                            <div className="card-header py-3 text-center">
                                <h3 className="m-0 font-weight-bold text-primary"><b>Text To Speech</b></h3>
                            </div>
                            <div className="card-body">

                                {/* Input Form */}
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label">Enter Text</label>
                                        <textarea
                                            className="form-control"
                                            rows={4}
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Type your message here..."
                                        />
                                    </div>

                                    <div className="mb-3 text-center">
                                        <button type="submit" className="btn btn-success" disabled={loading}>
                                            {loading ? "Generating..." : "Convert to Speech"}
                                        </button>

                                    </div>



                                </form>

                                <hr />


                                <div className="mt-5 mb-5 text-center">
                                    {/* Audio Player */}
                                    {audioUrl && (
                                        <div className="mt-3">
                                            <h3 className="mb-3">Preview</h3>
                                            <audio controls autoPlay  src={audioUrl}></audio>

                                            <div className="mt-3">
                                                <a
                                                    href={audioUrl}
                                                    download="tts-audio.mp3"
                                                    className="btn btn-primary me-2"
                                                >
                                                    Download MP3
                                                </a>
                                            </div>
                                        </div>
                                    )}
                                </div>



                            </div>
                        </div>

                    </div>
                </div>

                <div className="row">
                    <div className="col-lg-12">
                        <marquee behavior="scroll" direction="left" scrollamount="5">
                            <p className="text-danger">
                                Text To Speech (TTS) হলো প্রযুক্তি যা লেখা যেকোনো ধরণের টেক্সটকে স্বয়ংক্রিয়ভাবে প্রাকৃতিক ভয়েসে রূপান্তর করে, real-time প্লে ও ডাউনলোড সুবিধা দেয়।
                            </p>
                        </marquee>

                    </div>
                </div>
            </section>


        </Fragment>

    );
};

export default HomeCard;