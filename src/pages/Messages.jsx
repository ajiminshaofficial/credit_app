import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { FaBell } from "react-icons/fa";

function Messages() {
  const navigate = useNavigate();
  const messages = [
    {
      title: "Payment Due",
      amount: "$320",
      time: "10 min ago"
    },
    {
      title: "Balance Updated",
      amount: "$150",
      time: "1 hour ago"
    },
    {
      title: "Credit Alert",
      amount: "$0",
      time: "Yesterday"
    }
  ];

  return (
    <div className="mobile-container">
      <div className="page-content">

        <h2>Messages</h2>

        {messages.map((item, index) => (
          <div className="message-card" key={index}>

            <div className="message-icon">
              <FaBell />
            </div>

            <div className="message-info">
              <h4>{item.title}</h4>
              <p>{item.amount}</p>
            </div>

            <span>{item.time}</span>

          </div>
        ))}

      </div>
<button
  className="new-chat-btn"
  onClick={() => navigate("/new-chat")}
>
  Start a New Chat
</button>
      <BottomNav />
    </div>
  );
}

export default Messages;