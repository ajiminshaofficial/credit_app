import { FaHome, FaEnvelope, FaUser } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const location = useLocation();

  return (
    <div className="bottom-nav">

      <Link
        to="/dashboard"
        className={location.pathname === "/dashboard" ? "active" : ""}
      >
        <FaHome />
      </Link>

      <Link
        to="/messages"
        className={location.pathname === "/messages" ? "active" : ""}
      >
        <FaEnvelope />
      </Link>

      <Link
        to="/profile"
        className={location.pathname === "/profile" ? "active" : ""}
      >
        <FaUser />
      </Link>

    </div>
  );
}

export default BottomNav;

// import BottomNav from "../components/BottomNav";

// function Messages() {

//   const messages = [
//     {
//       title: "Payment Due",
//       amount: "$320"
//     },
//     {
//       title: "Balance Updated",
//       amount: "$150"
//     },
//     {
//       title: "Credit Alert",
//       amount: "$0"
//     }
//   ];

//   return (
//     <div className="mobile-container">
//       <div className="page-content">

//         <h2>Messages</h2>

//         {messages.map((item, index) => (
//           <div key={index}>
//             <h4>{item.title}</h4>
//             <p>{item.amount}</p>
//           </div>
//         ))}

//       </div>

//       <BottomNav />
//     </div>
//   );
// }

// export default Messages;