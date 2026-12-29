import { useEffect, useRef, useState } from 'react';
import { Bot } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import ChatMessage from '../../components/chat/ChatMessage';
import ChatInput from '../../components/chat/ChatInput';
import SuggestedQuestions from '../../components/chat/SuggestedQuestions';
import {
  mockChat,
  mockSuggestedQuestions,
  MOCK_FLAG,
} from '../../data/mockData';

/**
 * AI counselling chat (UI only).
 * Replies are canned sample responses — the real Gemini integration
 * arrives in a later phase. Clearly labelled as demo behaviour.
 */
const CANNED_REPLIES = [
  'That is a great question. Based on your profile, courses in your top interest areas would be a strong fit — would you like to see a sample pathway with costs and durations?',
  'Good to know. For most learners in your situation, a 3–6 month certified course followed by a portfolio project gives the best value. I can compare specific options when you are ready.',
  'Understood. I have noted that. When the live recommendation engine is available, this answer will be grounded in your full profile and verified course data.',
];

export default function CounsellingPage() {
  const [messages, setMessages] = useState(mockChat);
  const [typing, setTyping] = useState(false);
  const [replyIndex, setReplyIndex] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text) => {
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setTyping(true);
    const reply = CANNED_REPLIES[replyIndex % CANNED_REPLIES.length];
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: reply,
          evidence: {
            source: 'Sample response',
            note: 'Canned demo reply — live AI answers are not connected yet.',
          },
        },
      ]);
      setReplyIndex((i) => i + 1);
    }, 1200);
  };

  return (
    <DashboardLayout
      title="AI Counselling"
      subtitle="Ask about courses, skills, budgets, or career paths."
    >
      <Card className="flex h-[calc(100vh-16rem)] flex-col p-0 sm:h-[calc(100vh-12rem)] sm:p-0">
        {/* Chat header */}
        <div className="flex items-center justify-between gap-3 border-b border-border p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-info-bg text-primary-blue">
              <Bot className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-text-primary">SkillSaathi Assistant</p>
              <p className="text-xs text-text-muted">Vocational guidance chat</p>
            </div>
          </div>
          {MOCK_FLAG && <Badge tone="amber">Demo chat</Badge>}
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6"
          role="log"
          aria-label="Conversation history"
        >
          {messages.map((m, i) => (
            <ChatMessage key={i} role={m.role} content={m.content} evidence={m.evidence} />
          ))}
          {typing && <ChatMessage role="assistant" typing />}

          {messages.length <= 2 && !typing && (
            <SuggestedQuestions questions={mockSuggestedQuestions} onSelect={send} />
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border p-4">
          <ChatInput onSend={send} disabled={typing} />
          <p className="mt-2 text-center text-[11px] text-text-muted">
            Demo interface — sample replies only. Live AI counselling is not connected yet.
          </p>
        </div>
      </Card>
    </DashboardLayout>
  );
}
