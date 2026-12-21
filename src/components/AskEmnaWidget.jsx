import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { requestAssistant } from '../services/assistant.js'

const suggestedQuestions = [
  'What is her strongest project?',
  'Which DevOps tools does she use?',
  'Is she available for an internship?',
]

function AskEmnaWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const openerRef = useRef(null)
  const questionRef = useRef(null)
  const conversationRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (isOpen) {
      questionRef.current?.focus()
    } else if (wasOpenRef.current) {
      openerRef.current?.focus()
    }

    wasOpenRef.current = isOpen
  }, [isOpen])

  useEffect(() => {
    if (conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight
    }
  }, [messages, isLoading])

  async function askQuestion(questionText) {
    const cleanQuestion = questionText.trim()

    if (isLoading || !cleanQuestion || cleanQuestion.length > 300) {
      return
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: 'user', text: cleanQuestion },
    ])
    setQuestion('')
    setIsLoading(true)

    try {
      const answer = await requestAssistant({ mode: 'ask', question: cleanQuestion })
      setMessages((currentMessages) => [
        ...currentMessages,
        { role: 'assistant', text: answer },
      ])
    } catch (error) {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          role: 'assistant',
          text: error.message || 'The assistant could not respond right now. Please try again later.',
          isError: true,
        },
      ])
    } finally {
      setIsLoading(false)
      questionRef.current?.focus()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    askQuestion(question)
  }

  function handlePanelKeyDown(event) {
    if (event.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <div className="ai-assistant-widget">
      {isOpen && (
        <section
          className="ai-chat-panel"
          id="ask-emna-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ask-emna-heading"
          onKeyDown={handlePanelKeyDown}
        >
          <div className="ai-chat-header">
            <div>
              <p className="ai-chat-eyebrow">Portfolio assistant</p>
              <h2 id="ask-emna-heading">Ask about Emna</h2>
            </div>
            <button
              className="ai-chat-close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="ai-chat-content">
            <div className="ai-chat-suggestions" role="group" aria-label="Suggested questions">
              {suggestedQuestions.map((suggestedQuestion) => (
                <button
                  type="button"
                  key={suggestedQuestion}
                  onClick={() => askQuestion(suggestedQuestion)}
                  disabled={isLoading}
                >
                  {suggestedQuestion}
                </button>
              ))}
            </div>

            <div
              className="ai-chat-conversation"
              ref={conversationRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="Conversation"
              aria-busy={isLoading}
            >
              {messages.length === 0 && (
                <p className="ai-chat-welcome">
                  Ask a question about Emna’s profile, projects, experience, or skills.
                </p>
              )}
              {messages.map((message, index) => (
                <p
                  className={`ai-chat-message is-${message.role}${message.isError ? ' is-error' : ''}`}
                  key={`${message.role}-${index}`}
                >
                  {message.text}
                </p>
              ))}
              {isLoading && <p className="ai-chat-loading" role="status">Thinking…</p>}
            </div>
          </div>

          <form className="ai-chat-form" onSubmit={handleSubmit}>
            <label htmlFor="ask-emna-question">Your question</label>
            <div className="ai-chat-input-row">
              <input
                id="ask-emna-question"
                ref={questionRef}
                type="text"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                maxLength={300}
                placeholder="Ask a question..."
                disabled={isLoading}
              />
              <button
                className="ai-chat-send"
                type="submit"
                aria-label="Send question"
                disabled={isLoading || !question.trim()}
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </div>
          </form>
          <p className="ai-generated-note">AI-generated from my portfolio content.</p>
        </section>
      )}

      <button
        className="ai-chat-launcher"
        type="button"
        ref={openerRef}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="ask-emna-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen
          ? <X size={17} aria-hidden="true" />
          : <MessageCircle size={17} aria-hidden="true" />}
        <span>{isOpen ? 'Close assistant' : 'Ask about Emna'}</span>
      </button>
    </div>
  )
}

export default AskEmnaWidget
