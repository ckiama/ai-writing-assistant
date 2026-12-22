import { useState } from 'react';

function ContentDisplay({ content, isLoading, onSave }) {
  const [draftTitle, setDraftTitle] = useState('');
  const [showSaveForm, setShowSaveForm] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="content-display loading">
        <div className="spinner" />
        <p>Generating content...</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="content-display empty">
        <p>Your generated content will appear here.</p>
        <p>Fill in the form on the left and click Generate Content.</p>
      </div>
    );
  }

  const handleSave = () => {
    if (!draftTitle.trim()) return;
    onSave(draftTitle);
    setDraftTitle('');
    setShowSaveForm(false);
  };

  const handleExportMarkdown = () => {
    const blob = new Blob([content.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated-content.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="content-display">
      <div className="content-header">
        <h3>Generated Content</h3>
        <div className="content-meta">
          <span>Provider: {content.provider}</span>
          <span>Model: {content.model}</span>
          <span>Tokens: {content.usage?.total || 0}</span>
        </div>
      </div>

      {content.finished === false && (
        <div className="warning-banner">
          Output may have been truncated due to length limits. Try asking the AI to continue in the chat panel.
        </div>
      )}

      <div className="content-body">
        <pre>{content.content}</pre>
      </div>

      <div className="content-actions">
        <button className="primary-btn" onClick={() => setShowSaveForm(true)}>
          Save Draft
        </button>
        <button className="secondary-btn" onClick={handleExportMarkdown}>
          Export Markdown
        </button>
        <button className="secondary-btn" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </button>
      </div>

      {showSaveForm && (
        <div className="save-form">
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="Draft title..."
          />
          <button className="primary-btn" onClick={handleSave} disabled={!draftTitle.trim()}>
            Save
          </button>
          <button className="secondary-btn" onClick={() => setShowSaveForm(false)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default ContentDisplay;
