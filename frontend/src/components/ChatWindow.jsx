import { useState, useRef, useEffect } from "react";

export default function ChatWindow({
  messages,
  askQuestion,
  loading,
}) {

  const [question, setQuestion] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const send = () => {

    if (!question.trim()) return;

    askQuestion(question);

    setQuestion("");

  };

  return (

    <div className="chat-window">

      <div className="chat-header">

        <h2>💬 AI Assistant</h2>

      </div>

      <div className="chat-body">

        {messages.length === 0 && (

          <div className="welcome">

            <h2>👋 Welcome</h2>

            <p>
              Upload a PDF from the left panel and ask anything
              about your document.
            </p>

          </div>

        )}

        {messages.map((msg, index) => (

          <div
            key={index}
            className="conversation"
          >

            <div className="user-message">

              <div className="message-title">
                👤 You
              </div>

              <div>
                {msg.question}
              </div>

            </div>

            <div className="ai-message">

              <div className="message-title">
                🤖 AI
              </div>

              <div className="answer">

                {msg.answer}

              </div>

              {msg.sources &&
                msg.sources.length > 0 && (

                  <div className="sources">

                    📚 Source Chunks:
                    {" "}
                    {msg.sources.join(", ")}

                  </div>

                )}

            </div>

          </div>

        ))}

        {loading && (

          <div className="loading">

            <div className="spinner"></div>

            <span>AI is thinking...</span>

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>

      <div className="chat-input">

        <input
          type="text"
          placeholder="Ask a question..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter")
              send();
          }}
        />

        <button onClick={send}>

          Send

        </button>

      </div>

    </div>

  );

}