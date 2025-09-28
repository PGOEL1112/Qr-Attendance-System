// src/pages/StudentDashboard.jsx
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import QRScanner from "../components/QRScanner";
import { Line } from "react-chartjs-2";
import io from "socket.io-client";
import { FaBarcode, FaStar, FaUser } from "react-icons/fa";

// Chart.js registration
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const socket = io("http://localhost:5000");

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [rewardPoints, setRewardPoints] = useState(0);
  const [scanning, setScanning] = useState(false);
  const token = localStorage.getItem("token");

  // ✅ Add it here inside the component
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login"; // redirect to login page
  };
  // Fetch profile & attendance history
  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (isMounted) {
          setStudent(res.data);
          setRewardPoints(res.data.reward_points || 0);
        }

        const history = await axios.get(
          "http://localhost:5000/api/attendance/history",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (isMounted) setAttendance(history.data || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();

    socket.on("attendance_update", (data) => {
      if (data.student_id === student?.id) {
        setAttendance((prev) => [data, ...prev]);
        if (data.status === "Present") setRewardPoints((prev) => prev + 5);
      }
    });

    return () => {
      isMounted = false;
      socket.off("attendance_update");
    };
  }, [student?.id, token]);

  // Handle QR scan
  const handleScan = async (qrToken) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/attendance/mark",
      { qrToken },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert(res.data.message);
  } catch (err) {
    alert(err.response?.data?.message || "Error marking attendance");
  }
};


  // Chart data & options
  const chartData = useMemo(() => ({
    labels: attendance.map((a) =>
      new Date(a.created_at).toLocaleDateString()
    ),
    datasets: [
      {
        label: "Attendance",
        data: attendance.map((a) => (a.status === "Present" ? 1 : 0)),
        borderColor: "#6366F1",
        backgroundColor: "rgba(99,102,241,0.2)",
        fill: true,
        tension: 0.4,
      },
    ],
  }), [attendance]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Attendance Trend" },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
      x: { type: 'category' },
    },
  }), []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
       <header className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-3xl shadow-lg">
  <div>
    <h1 className="text-3xl font-bold flex items-center gap-3">
      <FaUser className="text-yellow-300" /> Welcome, {student?.name || "Student"}
    </h1>
    <p className="text-indigo-100">Track your progress & rewards</p>
  </div>
  
  <div className="flex items-center gap-4">
    <div className="bg-white text-indigo-700 px-4 py-2 rounded-xl font-semibold shadow-md">
      🎓 Student Dashboard
    </div>
    <button
      onClick={handleLogout}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md transition"
    >
      Logout
    </button>
  </div>
</header>


        {/* Reward + QR Scanner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Reward Points Card */}
          <div className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300 border border-indigo-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full shadow-md">
                <FaStar className="text-white text-2xl" />
              </div>
              <h2 className="text-lg font-bold text-gray-700">
                Reward Points
              </h2>
            </div>
            <p className="text-4xl font-extrabold text-indigo-700">
              {rewardPoints}
            </p>
            <button
              onClick={() => setScanning(true)}
              className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 transition"
            >
              <FaBarcode className="inline-block mr-2" />
              Scan QR to Mark Attendance
            </button>
          </div>

          {/* QR Scanner */}
          {scanning && (
            <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl shadow-xl flex flex-col items-center border border-gray-100">
              <QRScanner onScan={handleScan} />
              <button
                className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl shadow-md transition"
                onClick={() => setScanning(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Attendance Chart */}
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-[1.02] transform transition-all duration-300 border border-indigo-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Attendance Trend
          </h2>
          <Line data={chartData} options={chartOptions} />
        </div>

        {/* Attendance History */}
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-[1.02] transform transition-all duration-300 border border-indigo-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Attendance History
          </h2>
          <div className="overflow-y-auto max-h-80 rounded-xl border border-gray-200 shadow-inner">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gradient-to-r from-indigo-100 to-purple-100">
                <tr>
                  <th className="p-3 border-b">Session</th>
                  <th className="p-3 border-b">Status</th>
                  <th className="p-3 border-b">Date</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((a, i) => (
                  <tr
                    key={i}
                    className={`hover:bg-gray-50 transition ${
                      a.status === "Present"
                        ? "text-green-600"
                        : a.status === "Late"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    <td className="p-3 border-b">Session {a.session_id}</td>
                    <td className="p-3 border-b font-semibold">{a.status}</td>
                    <td className="p-3 border-b">
                      {new Date(a.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {attendance.length === 0 && (
                  <tr>
                    <td
                      colSpan="3"
                      className="p-3 text-center text-gray-500"
                    >
                      No attendance records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
