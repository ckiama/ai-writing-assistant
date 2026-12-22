import { useState } from 'react';
import GenerateForm from './components/GenerateForm';
import ContentDisplay from './components/ContentDisplay';
import ChatPanel from './components/ChatPanel';
import DraftList from './components/DraftList';
import './App.css';

const API_URL = 'http://localhost:3001';

function App() {
  const [activeTab, setActiveTab] = useState('generate');
  const [generatedContent, setGeneratedContent] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [activeProvider, setActiveProvider] = useState('anthropic');
  const [totalTokens, setTotalTokens] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (formData) => {
    setIsLoading(true);
    setError(null);
    setActiveProvider(formData.provider || 'anthropic');

    try {
      const response = await fetch(`${API_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Generation failed');
      }

      const data = await response.json();
      setGeneratedContent(data);
      setConversationId(data.conversationId);
      setTotalTokens((prev) => prev + (data.usage?.total || 0));
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChatMessage = async (message) => {
    if (!conversationId) return;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId, message, provider: activeProvider }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Chat failed');
      }

      const data = await response.json();
      setGeneratedContent((prev) => ({
        ...prev,
        ...data,
      }));
      setTotalTokens((prev) => prev + (data.usage?.total || 0));
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveDraft = async (title) => {
    if (!generatedContent) return;

    try {
      const response = await fetch(`${API_URL}/api/drafts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content: generatedContent.content,
          contentType: generatedContent.contentType || 'blog',
          tone: generatedContent.tone || 'casual',
          topic: generatedContent.topic || '',
          provider: generatedContent.provider,
          model: generatedContent.model,
          tokensUsed: generatedContent.usage?.total || 0,
        }),
      });

      if (!response.ok) throw new Error('Failed to save draft');
      alert('Draft saved successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={`app-wrapper ${darkMode ? 'dark' : ''}`}>
      <div className="app">
        <header className="app-header">
          <div>
            <h1>AI Writing Assistant</h1>
            <p>Generate blog posts, emails, and social media content with AI</p>
          </div>
          <div className="header-controls">
            <span className="token-badge">Session Tokens: {totalTokens}</span>
            <button
              className="secondary-btn"
              onClick={() => setDarkMode((prev) => !prev)}
            >
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </header>

        <nav className="tabs">
          <button
            className={activeTab === 'generate' ? 'active' : ''}
            onClick={() => setActiveTab('generate')}
          >
            Generate
          </button>
          <button
            className={activeTab === 'drafts' ? 'active' : ''}
            onClick={() => setActiveTab('drafts')}
          >
            Saved Drafts
          </button>
        </nav>

        {error && (
          <div className="error-banner">
            <p>{error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {activeTab === 'generate' && (
          <div className="generate-layout">
            <div className="left-panel">
              <GenerateForm onGenerate={handleGenerate} isLoading={isLoading} />
              {generatedContent && (
                <ChatPanel onSendMessage={handleChatMessage} isLoading={isLoading} />
              )}
            </div>
            <div className="right-panel">
              <ContentDisplay
                content={generatedContent}
                isLoading={isLoading}
                onSave={handleSaveDraft}
              />
            </div>
          </div>
        )}

        {activeTab === 'drafts' && <DraftList />}
      </div>
    </div>
  );
}

export default App;
