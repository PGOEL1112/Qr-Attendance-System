import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUserGraduate, FaChalkboardTeacher, FaBook, FaChartBar } from "react-icons/fa";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("students");
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [reports, setReports] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchStudents();
    fetchTeachers();
    fetchCourses();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/teachers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTeachers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/courses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/reports", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReports(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const approveStudent = async (id) => {
    try {
      await axios.post(
        `http://localhost:5000/api/admin/students/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  // Dashboard summary counts
  const totalStudents = students.length;
  const pendingStudents = students.filter(s => !s.approved).length;
  const totalTeachers = teachers.length;
  const totalCourses = courses.length;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-blue-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-indigo-700 mb-4">Admin Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white shadow-lg rounded-xl p-4 text-center">
            <FaUserGraduate className="mx-auto text-3xl text-indigo-500 mb-2" />
            <h2 className="font-bold text-lg">Students</h2>
            <p>Total: {totalStudents}</p>
            <p className="text-yellow-600">Pending: {pendingStudents}</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-4 text-center">
            <FaChalkboardTeacher className="mx-auto text-3xl text-green-500 mb-2" />
            <h2 className="font-bold text-lg">Teachers</h2>
            <p>Total: {totalTeachers}</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-4 text-center">
            <FaBook className="mx-auto text-3xl text-blue-500 mb-2" />
            <h2 className="font-bold text-lg">Courses</h2>
            <p>Total: {totalCourses}</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-4 text-center">
            <FaChartBar className="mx-auto text-3xl text-red-500 mb-2" />
            <h2 className="font-bold text-lg">Reports</h2>
            <p>Total: {reports.length}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-6 border-b mb-6">
          <button
            onClick={() => setActiveTab("students")}
            className={`pb-2 font-semibold ${activeTab === "students" ? "border-b-4 border-indigo-600 text-indigo-600" : "text-gray-500"}`}
          >
            <FaUserGraduate className="inline mr-2" /> Students
          </button>
          <button
            onClick={() => setActiveTab("teachers")}
            className={`pb-2 font-semibold ${activeTab === "teachers" ? "border-b-4 border-indigo-600 text-indigo-600" : "text-gray-500"}`}
          >
            <FaChalkboardTeacher className="inline mr-2" /> Teachers
          </button>
          <button
            onClick={() => setActiveTab("courses")}
            className={`pb-2 font-semibold ${activeTab === "courses" ? "border-b-4 border-indigo-600 text-indigo-600" : "text-gray-500"}`}
          >
            <FaBook className="inline mr-2" /> Courses
          </button>
          <button
            onClick={() => { setActiveTab("reports"); fetchReports(); }}
            className={`pb-2 font-semibold ${activeTab === "reports" ? "border-b-4 border-indigo-600 text-indigo-600" : "text-gray-500"}`}
          >
            <FaChartBar className="inline mr-2" /> Reports
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "students" && (
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Student Management</h2>
            <table className="w-full border rounded-lg shadow-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border-b">Name</th>
                  <th className="p-3 border-b">Email</th>
                  <th className="p-3 border-b">Status</th>
                  <th className="p-3 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="p-3 border-b">{s.name}</td>
                    <td className="p-3 border-b">{s.email}</td>
                    <td className="p-3 border-b">{s.approved ? "Approved" : "Pending"}</td>
                    <td className="p-3 border-b">
                      {!s.approved && (
                        <button onClick={() => approveStudent(s.id)} className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700">
                          Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "teachers" && (
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Teacher Management</h2>
            <ul className="divide-y divide-gray-200">
              {teachers.map((t) => (
                <li key={t.id} className="p-3">{t.name} — {t.email}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "courses" && (
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Courses</h2>
            <ul className="divide-y divide-gray-200">
              {courses.map((c) => (
                <li key={c.id} className="p-3">{c.name} — {c.teacher_name}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">Attendance Reports</h2>
            <table className="w-full border rounded-lg shadow-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border-b">Course</th>
                  <th className="p-3 border-b">Date</th>
                  <th className="p-3 border-b">Present</th>
                  <th className="p-3 border-b">Late</th>
                  <th className="p-3 border-b">Denied</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="p-3 border-b">{r.course_name}</td>
                    <td className="p-3 border-b">{new Date(r.date).toLocaleDateString()}</td>
                    <td className="p-3 border-b text-green-600">{r.present}</td>
                    <td className="p-3 border-b text-yellow-600">{r.late}</td>
                    <td className="p-3 border-b text-red-600">{r.denied}</td>
                  </tr>
                ))}
                {reports.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-3 text-center text-gray-500">No reports available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
