import { useState } from 'react';

const AIWidget = () => {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleAsk = async () => {
        if (!prompt) return;
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/ai/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ prompt })
            });

            const data = await res.json();

            if (res.ok) {
                setResponse(data.message);
            } else {
                setResponse(data.message || "Error connecting to AI.");
            }
        } catch (error) {
            console.error(error);
            setResponse("Error connecting to AI.");
        }
        setLoading(false);
    };

    return (
        <div className="fixed bottom-4 right-4 z-40">
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-gradient-to-r from-pink-600 to-purple-600 text-white p-4 rounded-full shadow-lg shadow-purple-500/40 hover:scale-110 transition duration-300 animate-bounce"
                >
                    🤖 AI Assistant
                </button>
            )}

            {isOpen && (
                <div className="bg-slate-800 rounded-lg shadow-2xl p-4 w-80 md:w-96 border border-slate-700 animate-slide-up">
                    <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2">
                        <h3 className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">Grok AI Helper</h3>
                        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">&times;</button>
                    </div>

                    <div className="h-64 overflow-y-auto mb-4 bg-slate-900 p-3 rounded border border-slate-700 text-sm">
                        {response ? (
                            <div className="prose prose-sm prose-invert">
                                <p className="whitespace-pre-wrap text-gray-300">{response}</p>
                            </div>
                        ) : (
                            <p className="text-slate-500 italic text-center mt-10">Ask me anything about networking, updates, or quantum computing!</p>
                        )}
                        {loading && <p className="text-center text-purple-400 animate-pulse mt-2">Thinking...</p>}
                    </div>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            className="flex-1 border border-slate-600 rounded px-2 py-1 focus:ring-2 focus:ring-purple-500 focus:outline-none bg-slate-700 text-white placeholder-slate-400"
                            placeholder="Type a message..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                        />
                        <button
                            onClick={handleAsk}
                            disabled={loading}
                            className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 disabled:opacity-50"
                        >
                            Send
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIWidget;
