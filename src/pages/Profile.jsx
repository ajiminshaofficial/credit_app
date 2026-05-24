import BottomNav from "../components/BottomNav";

import profilepic from "../assets/profilepic.png";

// import {
//   FaEnvelope,
//   FaPhoneAlt,
//   FaBirthdayCake,
//   FaFaceSmile,
//   FaFingerprint,
// } from "react-icons/fa";


function Profile() {
  return (
    <div className="mobile-container">

      <div className="page-content">

        <h2 className="profile-title">Profile</h2>

        <div className="profile-card">

          <img
               style={{paddingLeft:'20px'}}
                    src={profilepic}
                    alt="profilepic"
                    className="login-image"
                  />

          <h2>Sarah Joe</h2>

        </div>        <div className="profile-section">

          <div className="profile-row">
            <span>Email</span>
            <p>sarah@example.com</p>
          </div>

          <div className="profile-row">
            <span >  Phone</span>
            <p>+91 98765 43210</p>
          </div>

          <div className="profile-row">
            <span> DOB</span>
            <p>10 Oct 1998</p>
          </div>

        </div>

        <h3>Security</h3>

        <div className="security-item">
          <span> Face ID</span>
          <input type="checkbox" />
        </div>

        <div className="security-item">
          <span> Fingerprint</span>
          <input type="checkbox" />
        </div>

      </div>

      <BottomNav />

    </div>
  );
}

export default Profile;