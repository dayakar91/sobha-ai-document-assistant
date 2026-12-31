
import { useEffect, useRef, useState } from 'react';
import {
  askQuestion,
  clearConversation,
  getDocuments,
  getQuestions
} from './services/chatService';

import Conversation from './components/Conversation';
import SuggestedQuestions from './components/SuggestedQuestions';
import DocumentUpload from './components/DocumentUpload';

import {
  Clock3,
  Moon,
  Sun,
  Sparkles,
  Send,
  Trash2,
  FileCheck2
} from 'lucide-react';

const fallbackQuestions = [
  'What is the maximum concrete temperature at placement?',
  'Are cube tests required for grade C50?',
  'When must the pour card be submitted?',
  'How soon should curing start?',
  'What is the lifting radius of the tower crane?'
];

export default function App() {

  const [question, setQuestion] = useState('');
  const [questions, setQuestions] = useState(fallbackQuestions);
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(false);
  const [documents, setDocuments] = useState([]);

  const inputRef = useRef(null);

  useEffect(() => {
    getQuestions().then(setQuestions).catch(() => {});
    getDocuments().then(setDocuments).catch(() => {});
  }, []);

  async function submit(value = question) {

    const q = value.trim();

    if (!q || loading) return;

    setQuestion('');

    setMessages(prev => [
      ...prev,
      { role: 'user', content: q }
    ]);

    setLoading(true);

    try {

      const result = await askQuestion(q, conversationId);

      setConversationId(result.conversation_id);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: result.answer,
          sources: result.sources || [],
          mode: result.mode
        }
      ]);

    } catch (e) {

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Unable to reach the application API. Check that Laravel and the Python AI service are running.',
          sources: []
        }
      ]);

    } finally {
      setLoading(false);
    }
  }

  async function clear() {

    try {
      await clearConversation(conversationId);
    } catch {}

    setMessages([]);
    setConversationId(null);
    setQuestion('');
  }

  return (
    <main className={dark ? 'app dark' : 'app'}>

      {/* Header */}
      <header className="topbar">

        <div className="brand">
          <div className="brand-name">SOBHA</div>
          <div className="brand-sub">CONSTRUCTIONS</div>
        </div>

        <div className="nav-active">
          <Sparkles size={18} />
          Ask the documents
        </div>

        <div className="nav-muted">
          <Clock3 size={17} />
          Document assistant
        </div>

        {/* Upload button at top right */}
        <div className="header-actions">

      <DocumentUpload
        onUploadSuccess={() => {
          getDocuments()
          .then(setDocuments)
          .catch(console.error);
         }}
      />

    <button
    className="theme"
    onClick={() => setDark(!dark)}
    title="Toggle theme"
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>

</div>

      </header>

      <div className="breadcrumb">
        C360 Concrete / <strong>Ask the documents</strong>
        <span className="status">
          <i /> AI document assistant
        </span>
      </div>

      <section className="intro">
        <div className="eyebrow">
          CONSTRUCTION KNOWLEDGE ASSISTANT
        </div>

        <h1>Ask the documents</h1>

        <p>
          Get answers from construction documents, with the source shown.
        </p>
      </section>

      {/* Chat question section */}
      <section className="ask-card">

        <form onSubmit={e => {
          e.preventDefault();
          submit();
        }}>

          <input
            ref={inputRef}
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Ask about concrete placement, testing, curing…"
            aria-label="Ask a document question"
          />

          <button
            className="ask-button"
            disabled={!question.trim() || loading}
          >
            <Send size={17} />
            Ask
          </button>

        </form>

        <SuggestedQuestions
          questions={questions}
          onSelect={submit}
        />

      </section>

      {/* Conversation */}
      <section className="conversation-card">

        <div className="conversation-header">
          <h2>Conversation</h2>

          <button onClick={clear} className="clear">
            <Trash2 size={15} />
            Clear
          </button>
        </div>

        <Conversation
          messages={messages}
          loading={loading}
        />

      </section>

      <footer>
        <div>
          <FileCheck2 size={16} />
          Indexed documents: {documents.length}
        </div>
      </footer>

    </main>
  );
}
