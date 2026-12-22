import { useState } from 'react';

const PROMPT_TEMPLATES = [
  {
    id: 'product-launch',
    label: 'Product Launch Announcement',
    topic: 'Launching our new mobile-first fintech app for small businesses in East Africa',
    contentType: 'blog',
    tone: 'persuasive',
    length: 'medium',
  },
  {
    id: 'job-posting',
    label: 'Job Posting (Tech Role)',
    topic: 'Hiring a Full-Stack AI Engineer in Nairobi (hybrid, competitive salary, React + Node.js)',
    contentType: 'social',
    tone: 'formal',
    length: 'short',
  },
  {
    id: 'event-invite',
    label: 'Event Invitation Email',
    topic: 'Invitation to the Nairobi AI & Software Engineering Meetup this Friday at 6 PM',
    contentType: 'email',
    tone: 'casual',
    length: 'short',
  },
];

function GenerateForm({ onGenerate, isLoading }) {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('blog');
  const [tone, setTone] = useState('casual');
  const [length, setLength] = useState('medium');
  const [provider, setProvider] = useState('anthropic');

  const handleTemplateSelect = (e) => {
    const template = PROMPT_TEMPLATES.find((t) => t.id === e.target.value);
    if (!template) return;
    setTopic(template.topic);
    setContentType(template.contentType);
    setTone(template.tone);
    setLength(template.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate({ topic, contentType, tone, length, provider });
  };

  return (
    <form className="generate-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="template">Quick Template (Optional)</label>
        <select id="template" defaultValue="" onChange={handleTemplateSelect}>
          <option value="">-- Choose a template --</option>
          {PROMPT_TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="topic">Topic or Brief</label>
        <textarea
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Benefits of mobile banking for small businesses in Kenya"
          rows={3}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="contentType">Content Type</label>
          <select
            id="contentType"
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
          >
            <option value="blog">Blog Post</option>
            <option value="email">Email</option>
            <option value="social">Social Media Post</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="tone">Tone</label>
          <select
            id="tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          >
            <option value="formal">Formal</option>
            <option value="casual">Casual</option>
            <option value="persuasive">Persuasive</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="length">Length</label>
          <select
            id="length"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          >
            <option value="short">Short (150-250 words)</option>
            <option value="medium">Medium (400-600 words)</option>
            <option value="long">Long (800-1200 words)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="provider">AI Provider</label>
          <select
            id="provider"
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
          >
            <option value="anthropic">Claude (Anthropic)</option>
            <option value="openai">GPT-4o (OpenAI)</option>
          </select>
        </div>
      </div>

      <button type="submit" className="primary-btn" disabled={isLoading || !topic.trim()}>
        {isLoading ? 'Generating...' : 'Generate Content'}
      </button>
    </form>
  );
}

export default GenerateForm;
