import React, { useState, useRef } from 'react';

const AudioRecorder = ({ onAnalysisComplete }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [file, setFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
                const audioFile = new File([blob], "recording.wav", { type: 'audio/wav' });
                setFile(audioFile);
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Could not access microphone.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            // Stop all tracks
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    const handleFileUpload = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const analyzeAudio = async () => {
        if (!file) return;

        setIsLoading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            // Assuming backend runs on localhost:8000
            const response = await fetch('http://localhost:8000/analyze', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('Analysis failed');

            const data = await response.json();
            onAnalysisComplete(data);
        } catch (error) {
            console.error("Error analyzing audio:", error);
            alert("Analysis failed. Ensure backend is running.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-4">
                <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${isRecording
                            ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                            : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                >
                    {isRecording ? 'Stop Recording' : 'Start Recording'}
                </button>

                <div className="relative overflow-hidden inline-block">
                    <button className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-full font-bold border border-slate-600">
                        Upload .WAV
                    </button>
                    <input
                        type="file"
                        accept=".wav"
                        onChange={handleFileUpload}
                        className="absolute left-0 top-0 opacity-0 w-full h-full cursor-pointer"
                    />
                </div>
            </div>

            {file && (
                <div className="flex flex-col items-center gap-2">
                    <p className="text-emerald-400 text-sm">Selected: {file.name}</p>
                    <button
                        onClick={analyzeAudio}
                        disabled={isLoading}
                        className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-2 rounded-lg font-bold text-lg mt-2 transition-colors"
                    >
                        {isLoading ? 'Analyzing...' : 'Generate Backing Track'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default AudioRecorder;
