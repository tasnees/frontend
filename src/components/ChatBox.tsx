import React, { useState, useRef, useEffect } from 'react';

interface Message {
    id: string;
    type: 'user' | 'agent';
    content: string;
    timestamp: Date;
}

const ChatBox: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            type: 'user',
            content: inputValue.trim(),
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        const messageText = inputValue.trim();
        setInputValue('');
        setIsLoading(true);

        // Create placeholder for streaming response
        const streamMessageId = (Date.now() + 1).toString();
        const streamMessage: Message = {
            id: streamMessageId,
            type: 'agent',
            content: '🚀 Processing...',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, streamMessage]);

        try {
            const token = localStorage.getItem('access_token');
            const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://172.105.43.228:8001';

            const response = await fetch(`${API_BASE_URL}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    message: messageText,
                    stream: true
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            let displayContent = '';

            console.log('Starting stream read...');

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) {
                        console.log('Stream ended');
                        break;
                    }

                    buffer += decoder.decode(value, { stream: true });
                    console.log('Received chunk:', buffer);

                    // Try to parse buffer as complete JSON first (for non-streaming responses)
                    if (buffer.trim().startsWith('{') && buffer.trim().endsWith('}')) {
                        try {
                            const data = JSON.parse(buffer.trim());
                            console.log('Parsed complete JSON:', data);

                            if (data.type === 'question' && data.advice) {
                                displayContent = data.advice;
                            } else if (data.advice || data.response) {
                                displayContent = data.advice || data.response;
                            }

                            setMessages(prev => prev.map(msg =>
                                msg.id === streamMessageId
                                    ? { ...msg, content: displayContent || '🚀 Processing...' }
                                    : msg
                            ));

                            buffer = ''; // Clear buffer after successful parse
                            continue;
                        } catch (e) {
                            // Not complete JSON yet, continue reading
                        }
                    }

                    const lines = buffer.split('\n');
                    buffer = lines.pop() || '';

                    for (const line of lines) {
                        console.log('Processing line:', line);

                        // Try to parse as JSON directly (for question responses)
                        if (line.trim().startsWith('{')) {
                            try {
                                const data = JSON.parse(line.trim());
                                console.log('Parsed JSON:', data);

                                if (data.type === 'question' && data.advice) {
                                    displayContent = data.advice;
                                } else if (data.advice || data.response) {
                                    displayContent = data.advice || data.response;
                                }

                                setMessages(prev => prev.map(msg =>
                                    msg.id === streamMessageId
                                        ? { ...msg, content: displayContent || '🚀 Processing...' }
                                        : msg
                                ));
                            } catch (e) {
                                console.error('JSON parse error:', e);
                            }
                        }
                        // SSE format (for action responses)
                        else if (line.startsWith('data:')) {
                            try {
                                const data = JSON.parse(line.substring(5).trim());
                                console.log('Stream event:', data);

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

                                        // Show result if available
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
                                // Question/Advice response
                                else if (data.advice || data.response) {
                                    displayContent = data.advice || data.response;
                                }
                                // Type-based routing response
                                else if (data.type === 'question' && (data.advice || data.answer)) {
                                    displayContent = data.advice || data.answer;
                                }
                                // Error
                                else if (data.error) {
                                    displayContent += `\n❌ Error: ${data.error}\n`;
                                }
                                // Catch-all: display any other data
                                else {
                                    console.log('Unhandled event type:', data);
                                    // Try to extract any text content
                                    if (data.message && !data.total_steps) {
                                        displayContent += `${data.message}\n`;
                                    } else if (data.text) {
                                        displayContent += `${data.text}\n`;
                                    } else if (data.content) {
                                        displayContent += `${data.content}\n`;
                                    }
                                }

                                setMessages(prev => prev.map(msg =>
                                    msg.id === streamMessageId
                                        ? { ...msg, content: displayContent || '🚀 Processing...' }
                                        : msg
                                ));
                            } catch (e) {
                                // Ignore parse errors
                            }
                        }
                    }
                }
            }

            // If no content was set, check if we got a final response
            if (!displayContent && reader) {
                displayContent = '✅ Request completed';
            }

            setIsLoading(false);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => prev.map(msg =>
                msg.id === streamMessageId
                    ? { ...msg, content: '❌ Error: Failed to get response. Please try again.' }
                    : msg
            ));
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-accent-cyan to-blue-500 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                title="Chat with AI"
            >
                <span className="material-symbols-outlined text-xl">chat</span>
            </button>

            {/* Chat Box */}
            {isOpen && (
                <div className="fixed bottom-40 right-6 z-50 w-96 h-[500px] bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-accent-cyan/20 to-blue-500/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-accent-cyan text-sm">smart_toy</span>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white">AI Assistant</h3>
                                <p className="text-xs text-gray-400">Always here to help</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                        >
                            <span className="material-symbols-outlined text-lg">close</span>
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                        {messages.length === 0 && (
                            <div className="text-center py-8 text-gray-400">
                                <span className="material-symbols-outlined text-4xl mb-2">chat_bubble</span>
                                <p className="text-sm">Start a conversation!</p>
                                <p className="text-xs mt-1">Ask me anything about trading or your portfolio</p>
                            </div>
                        )}

                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.type === 'user'
                                        ? 'bg-gradient-to-r from-primary to-blue-600 text-white'
                                        : 'bg-white/10 text-gray-100'
                                        }`}
                                >
                                    <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
                                    <p className="text-xs mt-1 opacity-60">
                                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white/10 rounded-2xl px-4 py-3">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-white/10 bg-white/5">
                        <div className="flex items-end gap-2">
                            <textarea
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                rows={1}
                                className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-accent-cyan/50 resize-none max-h-24"
                                disabled={isLoading}
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!inputValue.trim() || isLoading}
                                className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-accent-cyan to-blue-500 text-white hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <span className="material-symbols-outlined text-xl">send</span>
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Press Enter to send, Shift+Enter for new line</p>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBox;
