import React, { useEffect, useState } from "react";
import axios from "axios";
import io from "socket.io-client";
import QRCode from "react-qr-code";
import {
  FaChalkboardTeacher,
  FaQrcode,
  FaUsers,
  FaPlus,
  FaTrash,
  FaCopy,
  FaSignOutAlt,
} from "react-icons/fa";

const socket = io("http://localhost:5000");

export default function TeacherDashboard() {
  const [teacher, setTeacher] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [expandedQR, setExpandedQR] = useState(null);
  const token = localStorage.getItem("token");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  // Fetch teacher & sessions
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (isMounted) setTeacher(res.data);

        const sessionData = await axios.get("http://localhost:5000/api/session", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (isMounted) setSessions(sessionData.data || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();

    socket.on("session_update", (data) => {
      setSessions((prev) => [data, ...prev]);
    });

    return () => {
      isMounted = false;
      socket.off("session_update");
    };
  }, [token]);

  // Create session
  const createSession = async () => {
  try {
    const payload = { start_time: new Date() }; // no teacher field
    const res = await axios.post(
      "http://localhost:5000/api/session",
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("✅ New session created!");
    setSessions((prev) => [res.data, ...prev]);
  } catch (err) {
    console.error("Error creating session:", err);
    alert(
      `Error creating session: ${err.response?.data?.message || err.message}`
    );
  }
};


  // Delete session
  // Delete session
const deleteSession = async (id) => {
  if (!window.confirm("Are you sure you want to delete this session?")) return;

  try {
    const res = await axios.delete(`http://localhost:5000/api/session/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    alert(res.data.message); // ✅ Now 'res' is defined
    setSessions((prev) => prev.filter((s) => s._id !== id));
  } catch (err) {
    console.error("Delete session error:", err.response || err.message);
    alert(err.response?.data?.message || "Error deleting session");
  }
};



  // Copy session ID
  const copySessionId = (id) => {
    navigator.clipboard.writeText(id);
    alert("Session ID copied!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <header className="flex items-center justify-between bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-3xl shadow-lg flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <FaChalkboardTeacher className="text-yellow-300" /> Welcome, {teacher?.name || "Teacher"}
            </h1>
            <p className="text-indigo-100">Manage sessions & track students</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-white text-purple-700 px-4 py-2 rounded-xl font-semibold shadow-md">
              🏫 Teacher Dashboard
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md flex items-center gap-2"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </header>

        {/* Create Session */}
        <div className="flex justify-end">
          <button
            onClick={createSession}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 transition"
          >
            <FaPlus /> Create New Session
          </button>
        </div>

        {/* Session List */}
        <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-indigo-100 hover:scale-[1.02] transition-transform duration-300">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <FaUsers /> Active & Past Sessions
          </h2>
          <div className="overflow-y-auto max-h-96 rounded-xl border border-gray-200 shadow-inner">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gradient-to-r from-indigo-100 to-purple-100">
                <tr>
                  <th className="p-3 border-b">Session ID</th>
                  <th className="p-3 border-b">QR Code</th>
                  <th className="p-3 border-b">Start Time</th>
                  <th className="p-3 border-b text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((s, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition text-gray-700">
                    <td className="p-3 border-b font-semibold flex items-center gap-2">
                      {s._id}
                      <button
                        onClick={() => copySessionId(s._id)}
                        className="text-indigo-600 hover:text-indigo-800"
                      >
                        <FaCopy />
                      </button>
                    </td>
                    <td className="p-3 border-b">
                      <button
                        onClick={() =>
                          setExpandedQR(expandedQR === s._id ? null : s._id)
                        }
                        className="flex items-center gap-2 text-indigo-600 font-medium hover:underline"
                      >
                        <FaQrcode /> Show QR
                      </button>
                      {expandedQR === s._id && (
                        <div className="mt-3 bg-white p-4 rounded-xl shadow-md inline-block">
                          <QRCode value={s.qr_token || s._id} size={128} />
                        </div>
                      )}
                    </td>
                    <td className="p-3 border-b">
                      {new Date(s.start_time).toLocaleString()}
                    </td>
                    <td className="p-3 border-b text-center">
                      <button
                        onClick={() => deleteSession(s._id)}
                        className="flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition mx-auto"
                      >
                        <FaTrash /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {sessions.length === 0 && (
                  <tr>
                    <td colSpan="4" className="p-3 text-center text-gray-500">
                      No sessions created yet.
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
