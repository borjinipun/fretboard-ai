import React, { useState } from 'react';
import AudioRecorder from './components/AudioRecorder';
import AnalysisResult from './components/AnalysisResult';

function App() {
    const [analysisData, setAnalysisData] = useState(null);

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                        Fretboard.ai
                    </h1>
                    <p className="text-slate-400">AI-Powered Composition Assistant</p>
                </header>

                <main className="space-y-8">
                    <section className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700">
                        <h2 className="text-xl font-semibold mb-4 text-blue-300">Input Source</h2>
                        <AudioRecorder onAnalysisComplete={setAnalysisData} />
                    </section>

                    {analysisData && (
                        <section className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 animate-fade-in">
                            <h2 className="text-xl font-semibold mb-4 text-emerald-300">Analysis & Suggestion</h2>
                            <AnalysisResult data={analysisData} />
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
}

export default App;
