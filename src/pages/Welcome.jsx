import { useNavigate } from "react-router-dom";
import welcomeImage from "../assets/welcomeimage.png";


function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="welcome-page">

       

                   <img
                       style={{paddingLeft:'30px'}}
                  src={welcomeImage}
                  alt="Credit Score"
                  className="welcome-image"
                />

        <h1>Your Credit Score</h1>

        <p>
          We provide you with the tools to monitor,
          understand, and improve your credit score.
        </p>

        <button
          className="next-btn"
          onClick={() => navigate("/login")}
        >
          →
        </button>

      </div>
    </div>
  );
}

export default Welcome;