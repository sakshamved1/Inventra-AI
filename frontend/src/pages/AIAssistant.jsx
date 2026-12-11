import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader, Sparkles } from 'lucide-react';
import { Card, Input, Button, Loading } from '../components/UI';
import { Navbar, Sidebar } from '../components/Layout';
import { aiAPI } from '../services/api';

export const AIAssistant = () => {
  const suggestions = [
    'Show available products',
    'What items are low stock?',
    'Explain this project structure',
    'Show recent transactions'
  ];

  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Hello! I\'m Inventra AI. I query your live inventory data and current project files to answer questions about stock, transactions, routes, architecture, and app features.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await aiAPI.getInventoryInsights(input);
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.data.response
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderMessageContent = (content) => {
    return content
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, index) => {
        const isBullet = /^[-•]\s+/.test(line);
        const displayText = isBullet ? line.replace(/^[-•]\s+/, '• ') : line;

        return (
          <p
            key={`${line}-${index}`}
            className={`text-sm leading-relaxed ${isBullet ? 'ml-3' : ''}`}
          >
            {displayText}
          </p>
        );
      });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#252824]">
      <Navbar />
      <Sidebar activeNav="/ai-assistant" />
      
      <main className="flex h-[calc(100vh-3.5rem)] flex-1 flex-col p-4 md:ml-72 md:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto w-full h-full flex flex-col"
        >
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="rounded-xl bg-[#EAE7DC] p-2 text-[#8D7446]">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#8D7446]">INVENTORY INTELLIGENCE</p>
                <h1 className="font-headline text-2xl font-semibold tracking-tight text-[#252824] sm:text-3xl lg:text-4xl">AI assistant</h1>
                <p className="mt-1 text-sm text-[#686D64] sm:text-base">Ask about products, stock, or recent transactions.</p>
              </div>
            </div>
          </div>

          {/* Chat Container */}
          <Card className="flex flex-1 flex-col overflow-hidden border border-[#E6E3DB] p-0 shadow-sm">
            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-[#FBFAF7] to-[#F6F4EF] p-4 md:p-6">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] md:max-w-xl px-4 py-3 rounded-2xl shadow-sm ${
                      message.role === 'user'
                        ? 'rounded-br-none bg-[#202622] text-[#F6F4EF]'
                        : 'rounded-bl-none border border-[#E6E3DB] bg-[#FBFAF7] text-[#30352F]'
                    }`}
                  >
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide opacity-70">
                      {message.role === 'user' ? 'You' : 'Inventra AI'}
                    </div>
                    <div className="space-y-1">{renderMessageContent(message.content)}</div>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-none border border-[#E6E3DB] bg-[#FBFAF7] px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2 text-[#73786F]">
                      <Loader className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[#E6E3DB] px-4 pb-3 pt-3">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setInput(suggestion)}
                  className="rounded-full border border-[#DED7C6] bg-[#F3EFE5] px-3 py-1.5 text-xs text-[#806A3F] transition hover:bg-[#EAE4D6]"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-[#E6E3DB] p-4">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  aria-label="Message Inventra AI"
                  placeholder="Ask about stock, transactions, project architecture, or features..."
                  className="min-w-0 flex-1 rounded-xl border border-[#D9D6CC] bg-[#FBFAF7] px-4 py-3 text-sm text-[#252824] placeholder:text-[#969990] focus:outline-none focus:ring-2 focus:ring-[#A88B52]"
                />
                <Button onClick={handleSend} disabled={loading || !input.trim()} className="sm:w-auto w-full">
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};
