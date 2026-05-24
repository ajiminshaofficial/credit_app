import BottomNav from "../components/BottomNav";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const data = [
  { month: "Jan", score: 520 },
  { month: "Feb", score: 580 },
  { month: "Mar", score: 600 },
  { month: "Apr", score: 650 },
  { month: "May", score: 630 },
  { month: "Jun", score: 680 },
  { month: "Jul", score: 704 },
];

function Dashboard() {
  return (
    <div className="mobile-container">
      <div className="page-content">

        <h2>Welcome Back 👋</h2>
        <p>Track your credit score and financial health.</p>

        <div className="score-card">

          <div style={{ width: "180px", margin: "20px auto" }}>
            <CircularProgressbar
              value={704}
              maxValue={850}
              text="704"
              styles={{
                path: {
                  stroke: "#2f80ed",
                  strokeLinecap: "round",
                },
                trail: {
                  stroke: "#e6e6e6",
                },
                text: {
                  fill: "#000",
                  fontSize: "16px",
                  fontWeight: "bold",
                },
              }}
            />
          </div>

          <h3>Credit Score</h3>

          <div className="stats">

            <div className="stat-box">
              <h4>45%</h4>
              <p>Utilization</p>
            </div>

            <div className="stat-box">
              <h4>98%</h4>
              <p>Payments</p>
            </div>

            <div className="stat-box">
              <h4>15</h4>
              <p>Accounts</p>
            </div>

          </div>

        </div>

        <div className="chart-card">

          <h3>Credit Score History</h3>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
              <XAxis dataKey="month" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
              />
            </LineChart>
          </ResponsiveContainer>

        </div>

      </div>

      <BottomNav />
    </div>
  );
}

export default Dashboard;