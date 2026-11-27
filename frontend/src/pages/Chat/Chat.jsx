import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { FaPaperPlane, FaRobot, FaUser } from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import "./Chat.css";

function Chat() {

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI study companion. How can I help you with your studies today?"
    }
  ]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);

  const MAX_QUESTIONS = 10;

  const handleSend = async () => {

    if (!message.trim()) return;

    if (loading) return;

    if (questionCount >= MAX_QUESTIONS) return;

    const userMessage = message.trim();

    const userMessageObject = {
      role: "user",
      content: userMessage
    };

    const updatedMessages = [
      ...messages,
      userMessageObject
    ];

    setMessages(updatedMessages);
    setMessage("");
    setQuestionCount((prev) => prev + 1);
    setLoading(true);

    try {

      const history = messages.map((msg) => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await fetch("http://127.0.0.1:8000/chat/", {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          message: userMessage,
          history: history
        })
      });

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      const data = await response.json();

      const aiMessage = {
        role: "assistant",
        content: data.reply
      };

      setMessages((prev) => [
        ...prev,
        aiMessage
      ]);

    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, something went wrong. Please try again."
        }
      ]);

    } finally {

      setLoading(false);

    }
  };


  return (
    <>
      <Navbar />

      <div className="chat-page">

        <div className="chat-header">

          <div className="chat-title-icon">
            <FaRobot />
          </div>

          <div>
            <h1>AI Learning Assistant</h1>
            <p>
              Ask questions and get help with your studies
            </p>
          </div>

        </div>


        <div className="chat-container">
                <div className="chat-section-label">
                    Conversation
                </div>

          <div className="chat-messages">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`message ${
                  msg.role === "user"
                    ? "user-message"
                    : "ai-message"
                }`}
              >

                <div className="message-icon">

                  {msg.role === "user"
                    ? <FaUser />
                    : <FaRobot />
                  }

                </div>


                <div className="message-content">

  <span className="message-name">
    {msg.role === "user" ? "You" : "AI Assistant"}
  </span>

  <div className="ai-response">
    <ReactMarkdown>
      {msg.content}
    </ReactMarkdown>
  </div>

</div>

              </div>

            ))}


            {loading && (

              <div className="message ai-message">

                <div className="message-icon">
                  <FaRobot />
                </div>

                <div className="message-content">

                  <span className="message-name">
                    AI Assistant
                  </span>

                  <p>
                    Thinking...
                  </p>

                </div>

              </div>

            )}

          </div>


          <div className="chat-input-area">

            <input
              type="text"
              placeholder={
                questionCount >= MAX_QUESTIONS
                  ? "Chat limit reached"
                  : "Ask your question..."
              }
              value={message}
              disabled={
                loading ||
                questionCount >= MAX_QUESTIONS
              }
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {

                if (e.key === "Enter") {
                  handleSend();
                }

              }}
            />


            <button
              onClick={handleSend}
              disabled={
                loading ||
                questionCount >= MAX_QUESTIONS ||
                !message.trim()
              }
            >
              <FaPaperPlane />
            </button>

          </div>


          <div className="question-counter">

            {questionCount < MAX_QUESTIONS
              ? `${questionCount} / ${MAX_QUESTIONS} questions used`
              : "10 / 10 questions used — Start a new chat to continue"}

          </div>

        </div>

      </div>
    </>
  );
}

export default Chat;