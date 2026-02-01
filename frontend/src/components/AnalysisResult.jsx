import React from 'react';

const AnalysisResult = ({ data }) => {
    const { notes_detected, composition, midi_path } = data;
    const { key, progression, explanation } = composition;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-1">Detected Notes</h3>
                    <p className="text-3xl font-mono text-blue-400">{notes_detected}</p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <h3 className="text-sm uppercase tracking-wider text-slate-500 mb-1">Estimated Key</h3>
                    <p className="text-3xl font-mono text-emerald-400">{key}</p>
                </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-lg font-semibold mb-4 text-purple-300">Suggested Progression</h3>
                <div className="flex gap-4 overflow-x-auto pb-2">
                    {progression.map((chord, index) => (
                        <div key={index} className="flex-shrink-0 bg-slate-800 w-24 h-24 flex items-center justify-center rounded-xl border border-slate-600 shadow-lg">
                            <span className="text-2xl font-bold bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">{chord}</span>
                        </div>
                    ))}
                </div>
                <p className="mt-4 text-slate-300 italic">"{explanation}"</p>
            </div>

            <div className="flex justify-end">
                <button
                    className="text-sm text-slate-400 hover:text-white underline cursor-not-allowed opacity-50"
                    title="Download Feature Coming Soon"
                >
                    Download Generated MIDI
                </button>
            </div>
        </div>
    );
};

export default AnalysisResult;
