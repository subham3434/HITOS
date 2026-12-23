import React, { useState } from 'react';
import { Bot, Send, FileUp, Sparkles, User, CheckCircle, Cpu } from 'lucide-react';

export const AiAssistantView: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([
    { role: 'model', content: 'Hello Subham! I am HITOS AI, powered by Gemini. How can I assist you with Haldia Institute of Technology student records, curriculum, or academic analytics today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Document analysis state
  const [docAnalysis, setDocAnalysis] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await res.json();
      setMessages([...newMessages, { role: 'model', content: data.reply || 'No response.' }]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages([...newMessages, { role: 'model', content: 'Error communicating with Gemini AI.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = (reader.result as string).split(',')[1];
      try {
        const res = await fetch('/api/gemini/analyze-doc', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileData: base64Data,
            mimeType: file.type || 'application/pdf',
            prompt: 'Analyze this academic document or transcript, summarize key metrics, and extract student performance insights.'
          })
        });
        if (!res.ok) {
          throw new Error('Document analysis failed');
        }
        const data = await res.json();
        setDocAnalysis(data.analysis || 'Analysis complete.');
      } catch (err) {
        console.error('Doc analysis error:', err);
        setDocAnalysis('Error analyzing document.');
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Gemini AI Assistant & Document Analyzer</h2>
          <p className="text-xs text-slate-500">Autonomous academic querying, document extraction, and scholarship decision scoring.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-blue-600" /> Powered by Gemini
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chatbot Interface */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs lg:col-span-2 flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50 rounded-t-2xl">
            <Bot className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">HITOS AI Academic Advisor</h3>
              <p className="text-[11px] text-slate-500">Always online • Haldia Institute of Technology</p>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'
                }`}>
                  {m.role === 'user' ? 'SR' : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-xs' : 'bg-slate-100 text-slate-800 rounded-tl-xs'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-slate-500 text-xs italic">
                <Cpu className="w-4 h-4 animate-spin text-blue-600" /> Gemini AI is thinking...
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Ask about attendance, courses, exams, or student stats..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-600 text-slate-700"
            />
            <button 
              type="submit"
              className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors shadow-md shadow-blue-600/30"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Document Analyzer & Decisions */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileUp className="w-5 h-5 text-blue-600" /> Analyze Academic Docs & Files
            </h3>
            <p className="text-xs text-slate-500">Upload PDF transcripts, syllabi, or research papers for instant AI summarization.</p>
            
            <label className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-50">
              <FileUp className="w-8 h-8 text-blue-600 mb-2" />
              <span className="text-xs font-semibold text-slate-700">Click to upload document</span>
              <span className="text-[10px] text-slate-400 mt-1">PDF, DOCX, TXT up to 10MB</span>
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>

            {analyzing && <p className="text-xs text-blue-600 font-medium animate-pulse">Analyzing document with Gemini...</p>}

            {docAnalysis && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 space-y-2 max-h-64 overflow-y-auto">
                <p className="font-bold text-slate-900">Analysis Result:</p>
                <p className="leading-relaxed">{docAnalysis}</p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl p-6 text-white shadow-lg space-y-4">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Decisions API Rubric Scoring
            </h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              Automated scholarship evaluation and student probation checks using Gemini Decision 2.
            </p>
            <button 
              onClick={() => alert('Scholarship Decision Evaluation: APPROVED (Subham Ranjan Basak - GPA: 9.24, Attendance: 94.5%)')}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-md"
            >
              Run Scholarship Evaluation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
