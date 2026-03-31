/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Heart, 
  Brain, 
  Briefcase, 
  Coins, 
  Sparkles, 
  MessageCircle, 
  ChevronRight, 
  ArrowRight,
  X,
  Send,
  Loader2,
  BookOpen,
  Coffee,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { getLifeAdvice } from './services/gemini';

// --- Types ---
interface Category {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  issues: string[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// --- Data ---
const CATEGORIES: Category[] = [
  {
    id: 'mental-health',
    title: 'Mental Well-being',
    icon: <Brain className="w-6 h-6" />,
    description: 'Navigating stress, anxiety, and finding inner peace.',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    issues: ['Managing Burnout', 'Social Anxiety', 'Mindfulness Basics', 'Better Sleep']
  },
  {
    id: 'relationships',
    title: 'Relationships',
    icon: <Heart className="w-6 h-6" />,
    description: 'Building healthy connections with partners, family, and friends.',
    color: 'bg-rose-50 text-rose-600 border-rose-100',
    issues: ['Communication Skills', 'Setting Boundaries', 'Conflict Resolution', 'Dating Advice']
  },
  {
    id: 'career',
    title: 'Career & Growth',
    icon: <Briefcase className="w-6 h-6" />,
    description: 'Finding purpose, handling work stress, and professional development.',
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    issues: ['Work-Life Balance', 'Public Speaking', 'Negotiating Salary', 'Career Transitions']
  },
  {
    id: 'finance',
    title: 'Financial Health',
    icon: <Coins className="w-6 h-6" />,
    description: 'Practical wisdom for budgeting, saving, and financial peace of mind.',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    issues: ['Simple Budgeting', 'Debt Management', 'Investing 101', 'Mindful Spending']
  }
];

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="font-serif text-xl font-bold tracking-tight text-stone-900">LifeGuide</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
        <a href="#" className="hover:text-stone-900 transition-colors">Resources</a>
        <a href="#" className="hover:text-stone-900 transition-colors">Community</a>
        <a href="#" className="hover:text-stone-900 transition-colors">About</a>
        <button className="px-4 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors">
          Get Started
        </button>
      </div>
    </div>
  </nav>
);

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello. I'm your LifeGuide Assistant. What's on your mind today? I'm here to listen and offer practical guidance." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const advice = await getLifeAdvice(userMessage);
    
    setMessages(prev => [...prev, { role: 'assistant', content: advice || "I'm sorry, I couldn't generate a response." }]);
    setIsLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-stone-900 text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-40"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-stone-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">LifeGuide Assistant</h3>
                  <p className="text-[10px] text-stone-400 uppercase tracking-wider">AI Powered Guidance</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-stone-900 text-white rounded-tr-none' 
                      : 'bg-white text-stone-800 border border-stone-200 rounded-tl-none shadow-sm'
                  }`}>
                    <div className="markdown-body prose prose-sm prose-stone max-w-none">
                      <Markdown>{m.content}</Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-stone-400" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-stone-200 bg-white">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask for advice..."
                  className="w-full pl-4 pr-12 py-3 bg-stone-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-stone-900 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-stone-900 text-white rounded-lg disabled:opacity-50 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-center text-stone-400 mt-2">
                AI can make mistakes. Consider professional help for serious issues.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function App() {
  const [showReflection, setShowReflection] = useState(false);
  const [mood, setMood] = useState<string | null>(null);

  const moods = [
    { emoji: '☀️', label: 'Energized' },
    { emoji: '🌱', label: 'Calm' },
    { emoji: '☁️', label: 'Pensive' },
    { emoji: '🌊', label: 'Overwhelmed' },
    { emoji: '🌙', label: 'Tired' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      <Navbar />
      
      {/* Reflection Modal */}
      <AnimatePresence>
        {showReflection && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-2xl border border-stone-100"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-serif text-2xl font-bold">Daily Reflection</h3>
                <button onClick={() => setShowReflection(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-stone-600 mb-8">How are you feeling in this moment? Take a breath and check in with yourself.</p>
              
              <div className="grid grid-cols-5 gap-2 mb-10">
                {moods.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => setMood(m.label)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
                      mood === m.label ? 'bg-stone-900 text-white scale-105' : 'bg-stone-50 hover:bg-stone-100 text-stone-400'
                    }`}
                  >
                    <span className="text-2xl">{m.emoji}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">{m.label}</span>
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setShowReflection(false)}
                className="w-full py-4 bg-stone-900 text-white rounded-full font-bold hover:bg-stone-800 transition-colors"
              >
                Save Reflection
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Hero Section */}
      <header className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-semibold uppercase tracking-widest mb-6">
              Your Compass for Life's Journey
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-medium leading-[1.1] mb-8 text-stone-900">
              Navigate life's <br />
              <span className="italic text-stone-500">complexities</span> with clarity.
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              A curated space for practical wisdom, mental resilience, and AI-powered guidance for the challenges we all face.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-stone-900 text-white rounded-full font-medium hover:bg-stone-800 transition-all flex items-center justify-center gap-2 group">
                Explore Resources
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setShowReflection(true)}
                className="w-full sm:w-auto px-8 py-4 bg-white border border-stone-200 text-stone-900 rounded-full font-medium hover:bg-stone-50 transition-all"
              >
                Daily Reflection
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Categories Grid */}
      <section className="py-20 px-4 bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-2">Focus Areas</h2>
              <p className="text-stone-500">Select a category to find specific guidance and tools.</p>
            </div>
            <a href="#" className="text-sm font-semibold flex items-center gap-1 hover:underline underline-offset-4">
              View all topics <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 rounded-3xl border border-stone-100 bg-stone-50/50 hover:bg-white hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border ${cat.color}`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-stone-900 transition-colors">{cat.title}</h3>
                <p className="text-sm text-stone-500 mb-6 leading-relaxed">
                  {cat.description}
                </p>
                <div className="space-y-2">
                  {cat.issues.map(issue => (
                    <div key={issue} className="flex items-center gap-2 text-xs font-medium text-stone-400 group-hover:text-stone-600 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-stone-300" />
                      {issue}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/meditation/1200/1500" 
                alt="Mindfulness" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent flex flex-end p-10">
                <div className="mt-auto text-white">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2 block">Featured Article</span>
                  <h3 className="text-3xl font-serif font-medium mb-4">The Art of Saying No: Protecting Your Energy in a Busy World</h3>
                  <button className="px-6 py-2 bg-white text-stone-900 rounded-full text-sm font-bold">Read More</button>
                </div>
              </div>
            </div>
            
            <div className="space-y-10">
              <div>
                <h2 className="font-serif text-4xl font-bold mb-6 leading-tight">Wisdom for the <br />modern age.</h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  We believe that the biggest issues in life aren't solved with quick fixes, but through consistent reflection, better tools, and compassionate support.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: <BookOpen className="w-5 h-5" />, title: "Curated Library", desc: "Hand-picked articles and guides from experts in psychology and life coaching." },
                  { icon: <Coffee className="w-5 h-5" />, title: "Daily Check-ins", desc: "Simple tools to help you pause and reflect on your mental state every day." },
                  { icon: <Sparkles className="w-5 h-5" />, title: "AI Guidance", desc: "Our intelligent assistant is available 24/7 to help you process thoughts and find resources." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 px-4 bg-stone-900 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-10">
              <Sun className="w-6 h-6 text-stone-400" />
            </div>
            <blockquote className="font-serif text-3xl md:text-4xl italic leading-relaxed mb-10">
              "The most important conversations you will ever have are the ones you have with yourself."
            </blockquote>
            <cite className="text-stone-400 not-italic font-medium uppercase tracking-widest text-sm">— Marcus Aurelius</cite>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-4 border-t border-stone-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-stone-900">LifeGuide</span>
            </div>
            <p className="text-stone-500 max-w-sm leading-relaxed mb-8">
              Empowering individuals to navigate life's challenges with wisdom, resilience, and compassion.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50 cursor-pointer transition-colors">
                <Sun className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50 cursor-pointer transition-colors">
                <Moon className="w-4 h-4" />
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6">Explore</h5>
            <ul className="space-y-4 text-sm text-stone-500">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Mental Health</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Relationships</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Career Growth</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Financial Wellness</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6">Company</h5>
            <ul className="space-y-4 text-sm text-stone-500">
              <li><a href="#" className="hover:text-stone-900 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-stone-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-400">
          <p>© 2026 LifeGuide. All rights reserved.</p>
          <p>Made with intention for a better world.</p>
        </div>
      </footer>

      <ChatAssistant />
    </div>
  );
}
