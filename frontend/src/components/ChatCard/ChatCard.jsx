import "./ChatCard.css";
import { FaComments, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ChatCard({ username = "Student" }) {

  const navigate = useNavigate();

  return (
    <section className="chat-section">

      <h2>
        Hey, <span className="username">{username}</span>!
      </h2>

      <p>
        Need help understanding your notes or solving doubts?
        Start chatting with your AI study companion.
      </p>

      <div
        className="chat-card"
        onClick={() => navigate("/chat")}
      >

        <div className="chat-left">

          <div className="chat-icon">
            <FaComments />
          </div>

          <div>
            <h3>Chat with AI</h3>
            <span>Ask anything about your uploaded notes</span>
          </div>

        </div>

        <FaArrowRight className="arrow" />

      </div>

    </section>
  );
}

export default ChatCard;