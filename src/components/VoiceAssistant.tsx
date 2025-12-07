import React, { useState, useRef, useEffect } from 'react';

// Extend Window interface for SpeechRecognition
interface SpeechRecognitionEvent extends Event {
    results: SpeechRecognitionResultList;
    resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
    error: string;
    message: string;
}

interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    start: () => void;
    stop: () => void;
    abort: () => void;
    onstart: ((this: SpeechRecognition, ev: Event) => void) | null;
    onend: ((this: SpeechRecognition, ev: Event) => void) | null;
    onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => void) | null;
    onerror: ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => void) | null;
}

declare global {
    interface Window {
        SpeechRecognition: new () => SpeechRecognition;
        webkitSpeechRecognition: new () => SpeechRecognition;
    }
}

type AssistantState = 'idle' | 'listening' | 'processing' | 'responding' | 'error';

const VoiceAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [state, setState] = useState<AssistantState>('idle');
    const [transcript, setTranscript] = useState('');
    const [interimTranscript, setInterimTranscript] = useState('');
    const [response, setResponse] = useState('');
    const [error, setError] = useState('');
    const recognitionRef = useRef<SpeechRecognition | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);
    const finalTranscriptRef = useRef('');

    // Check if browser supports speech recognition
    const isSpeechSupported = typeof window !== 'undefined' &&
        ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.abort();
            }
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    const startListening = () => {
        if (!isSpeechSupported) {
            setError('Speech recognition not supported in this browser.');
            setState('error');
            return;
        }

        // Reset state
        setTranscript('');
        setInterimTranscript('');
        setResponse('');
        setError('');
        finalTranscriptRef.current = '';

        // Create fresh recognition instance
        const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            console.log('Speech recognition started');
            setState('listening');
            setError('');
        };

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            console.log('Speech recognition result:', event);
            let interim = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const result = event.results[i];
                if (result.isFinal) {
                    finalTranscriptRef.current += result[0].transcript + ' ';
                    setTranscript(finalTranscriptRef.current.trim());
                } else {
                    interim += result[0].transcript;
                }
            }

            setInterimTranscript(interim);
        };

        recognition.onaudiostart = () => {
            console.log('Audio capture started');
        };

        recognition.onaudioend = () => {
            console.log('Audio capture ended');
        };

        recognition.onspeechstart = () => {
            console.log('Speech detected');
        };

        recognition.onspeechend = () => {
            console.log('Speech ended');
        };

        recognition.onend = () => {
            console.log('Speech recognition ended');
            const finalText = finalTranscriptRef.current.trim();
            if (finalText) {
                executeGoal(finalText);
            } else {
                setState('idle');
            }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            console.error('Speech recognition error:', event.error, event);
            if (event.error === 'not-allowed') {
                setError('Microphone access denied. Please allow microphone access and reload.');
            } else if (event.error === 'no-speech') {
                setError('No speech detected. Please try again.');
                setState('idle');
                return;
            } else if (event.error === 'audio-capture') {
                setError('No microphone found. Please check your microphone.');
            } else if (event.error === 'network') {
                setError('Network error. Please check your connection.');
            } else {
                setError(`Error: ${event.error}`);
            }
            setState('error');
        };

        recognitionRef.current = recognition;

        try {
            recognition.start();
            console.log('Recognition start called');
        } catch (e) {
            console.error('Failed to start recognition:', e);
            setError('Failed to start voice recognition. Please try again.');
            setState('error');
        }
    };

    const stopListening = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
    };

    const executeGoal = async (goal: string) => {
        if (!goal.trim()) {
            setState('idle');
            return;
        }

        setState('processing');
        setResponse('🚀 Starting goal execution...\n\n');

        try {
            const token = localStorage.getItem('access_token');
            const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://172.105.43.228:8001';

            abortControllerRef.current = new AbortController();

            const fetchResponse = await fetch(`${API_BASE_URL}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    message: goal,
                    stream: true
                }),
                signal: abortControllerRef.current.signal
            });

            if (!fetchResponse.ok) {
                throw new Error(`HTTP ${fetchResponse.status}: ${fetchResponse.statusText}`);
            }

            setState('responding');

            const reader = fetchResponse.body?.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            let displayContent = '🚀 Processing your request...\n\n';

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    buffer += decoder.decode(value, { stream: true });

                    // Try to parse buffer as complete JSON first (for non-streaming question responses)
                    if (buffer.trim().startsWith('{') && buffer.trim().endsWith('}')) {
                        try {
                            const data = JSON.parse(buffer.trim());

                            if (data.type === 'question' && data.advice) {
                                displayContent = data.advice;
                            } else if (data.advice || data.response) {
                                displayContent = data.advice || data.response;
                            }

                            setResponse(displayContent);
                            buffer = '';
                            continue;
                        } catch (e) {
                            // Not complete JSON yet, continue reading
                        }
                    }

                    // Process SSE format (for action responses)
                    const lines = buffer.split('\n');
                    buffer = lines.pop() || '';

                    for (const line of lines) {
                        // Try to parse as JSON directly (for question responses)
                        if (line.trim().startsWith('{')) {
                            try {
                                const data = JSON.parse(line.trim());

                                if (data.type === 'question' && data.advice) {
                                    displayContent = data.advice;
                                } else if (data.advice || data.response) {
                                    displayContent = data.advice || data.response;
                                }

                                setResponse(displayContent);
                            } catch (e) {
                                // Ignore parse errors
                            }
                        }
                        // SSE format (for action responses)
                        else if (line.startsWith('data:')) {
                            try {
                                const data = JSON.parse(line.substring(5).trim());

                                // Planning completed
                                if (data.message && data.total_steps) {
                                    displayContent += `📋 ${data.message}\n\n`;
                                }
                                // Step execution
                                else if (data.step && data.total) {
                                    if (data.description) {
                                        displayContent += `\n🔄 Step ${data.step}/${data.total}: ${data.description}\n`;
                                    } else if (data.type) {
                                        displayContent += `\n🔄 Step ${data.step}/${data.total}: ${data.type}\n`;
                                    }
                                }
                                // Step completed
                                else if (data.step && data.status) {
                                    if (data.status.includes('COMPLETED')) {
                                        displayContent += `✅ Step ${data.step} completed\n`;

                                        if (data.result) {
                                            try {
                                                const result = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
                                                if (result.error) {
                                                    displayContent += `   ⚠️ ${result.error}\n`;
                                                } else if (result.summary) {
                                                    displayContent += `\n📝 Summary:\n${result.summary}\n`;
                                                }
                                            } catch (e) {
                                                // Ignore parse errors
                                            }
                                        }
                                    }
                                }
                                // Task completed
                                else if (data.status && data.status.includes('COMPLETED') && data.task_id) {
                                    displayContent += `\n🎉 Task Completed!\nTask ID: ${data.task_id}\n`;
                                }

                                setResponse(displayContent);
                            } catch (e) {
                                // Ignore JSON parsing errors
                            }
                        }
                    }
                }

                if (!displayContent || displayContent === '🚀 Processing your request...\n\n') {
                    setResponse('✅ Request completed.');
                }
            }

            setState('idle');
        } catch (error) {
            if ((error as Error).name === 'AbortError') {
                setResponse(prev => prev + '\n\n⚠️ Execution cancelled.');
            } else {
                console.error('Goal execution error:', error);
                setError(`Failed to execute goal: ${error instanceof Error ? error.message : 'Unknown error'}`);
                setState('error');
            }
        }
    };

    const handleClose = () => {
        if (recognitionRef.current && state === 'listening') {
            recognitionRef.current.abort();
        }
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        setState('idle');
        setIsOpen(false);
        setTranscript('');
        setResponse('');
        setError('');
    };

    const handleMicClick = () => {
        if (state === 'listening') {
            stopListening();
        } else if (state === 'idle' || state === 'error') {
            startListening();
        }
    };

    const getStateMessage = () => {
        switch (state) {
            case 'listening':
                return 'Listening... Speak your goal';
            case 'processing':
                return 'Processing your request...';
            case 'responding':
                return 'Agent is executing...';
            case 'error':
                return error || 'An error occurred';
            default:
                return 'Tap the microphone and speak your goal';
        }
    };

    if (!isSpeechSupported) {
        return null;
    }

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
                title="Voice Assistant"
            >
                <span className="material-symbols-outlined text-2xl">mic</span>
            </button>

            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="relative w-full max-w-lg mx-4 bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-primary/20 to-accent-cyan/20">
                                    <span className="material-symbols-outlined text-accent-cyan">smart_toy</span>
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Voice Assistant</h2>
                                    <p className="text-xs text-gray-400">Speak your trading goal</p>
                                </div>
                            </div>
                            <button
                                onClick={handleClose}
                                className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                            >
                                <span className="material-symbols-outlined text-xl">close</span>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="px-6 py-8">
                            {/* Microphone Button */}
                            <div className="flex flex-col items-center mb-6">
                                <button
                                    onClick={handleMicClick}
                                    disabled={state === 'processing' || state === 'responding'}
                                    className={`relative flex items-center justify-center w-24 h-24 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${state === 'listening'
                                        ? 'bg-red-500 shadow-lg shadow-red-500/50 scale-110'
                                        : 'bg-gradient-to-r from-primary to-blue-600 shadow-lg shadow-primary/30 hover:scale-105'
                                        }`}
                                >
                                    {state === 'listening' && (
                                        <>
                                            <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-20"></div>
                                            <div className="absolute inset-0 rounded-full bg-red-500 animate-pulse opacity-40"></div>
                                        </>
                                    )}
                                    <span className="material-symbols-outlined text-4xl text-white">
                                        {state === 'listening' ? 'mic' : state === 'processing' || state === 'responding' ? 'hourglass_top' : 'mic'}
                                    </span>
                                </button>
                                <p className={`mt-4 text-sm font-medium ${state === 'error' ? 'text-red-400' : 'text-gray-300'}`}>
                                    {getStateMessage()}
                                </p>
                            </div>

                            {/* Live Transcript */}
                            {(transcript || interimTranscript || state === 'listening') && (
                                <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-sm text-accent-cyan">record_voice_over</span>
                                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                            {state === 'listening' ? 'Listening...' : 'Your Goal'}
                                        </span>
                                        {state === 'listening' && (
                                            <span className="flex gap-1">
                                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-white text-lg font-medium min-h-[28px]">
                                        {transcript || interimTranscript ? (
                                            <>
                                                "{transcript}
                                                <span className="text-gray-400 italic">{interimTranscript}</span>"
                                            </>
                                        ) : (
                                            <span className="text-gray-500 italic">Start speaking...</span>
                                        )}
                                    </p>
                                </div>
                            )}

                            {/* Response */}
                            {response && (
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10 max-h-64 overflow-y-auto scrollbar-hide">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-sm text-accent-cyan">smart_toy</span>
                                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Agent Response</span>
                                    </div>
                                    <pre className="text-gray-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                                        {response}
                                    </pre>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="px-6 py-4 border-t border-white/10 bg-white/5">
                            <p className="text-xs text-gray-500 text-center">
                                Try saying: "Buy 100 QUBIC" or "Check my portfolio balance"
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default VoiceAssistant;
