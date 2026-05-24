import { useNavigate } from "react-router-dom";

import BottomNav from "../components/BottomNav";

function NewChat() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="page-content">

        <div className="chat-header">

          <h2>New Chat</h2>

     

        </div>

        <input
          type="text"
          placeholder="Type your message..."
          className="chat-input"
        />

        <button className="chat-btn">
          Send Message
        </button>

      </div>
       <BottomNav/>
    </div>
  );
}

export default NewChat;