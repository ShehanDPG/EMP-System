import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import image from "../assets/image.png";

const EmployeeDash = () => {
  const [attendance, setAttendance] = useState({
    Mon: "gray",
    Tue: "gray",
    Wed: "gray",
    Thu: "gray",
    Fri: "gray",
  });
  const [hoursThisWeek, setHoursThisWeek] = useState(0);
  const [attendanceRate, setAttendanceRate] = useState(0);
  const navigate = useNavigate();

  const daysAbbr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const currentDay = daysAbbr[new Date().getDay()];

  const timeToMinutes = (timeStr) => {
    if (!timeStr) return 0;
    const [h, m] = timeStr.split(":".map(Number));
    return h * 60 + m;
  };

  const minutesToHours = (mins) => Math.round((mins / 60) * 100) / 100;

  useEffect(() => {
    const data = localStorage.getItem("employeeAttendance");
    if (!data) return;

    try {
      const parsed = JSON.parse(data);
      const records = parsed.records || [];

      const today = new Date();
      const dayOfWeek = today.getDay();
      const monday = new Date(today);
      monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));
      const dateByDay = {};

      for (let i = 0; i < 5; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const dayName = daysAbbr[d.getDay()];
        dateByDay[dayName] = d.toISOString().slice(0, 10);
      }

      const updatedAttendance = { Mon: "gray", Tue: "gray", Wed: "gray", Thu: "gray", Fri: "gray" };
      let totalMinutesWorked = 0;
      let presentDaysCount = 0;

      for (const [day, dateStr] of Object.entries(dateByDay)) {
        const rec = records.find((r) => r.date === dateStr);
        const dayDate = new Date(dateStr);
        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);
        dayDate.setHours(0, 0, 0, 0);

        if (rec) {
          if (rec.status === "Present") {
            updatedAttendance[day] = "green";
            const clockInMins = timeToMinutes(rec.clockIn);
            const clockOutMins = timeToMinutes(rec.clockOut);
            if (clockOutMins > clockInMins) {
              totalMinutesWorked += clockOutMins - clockInMins;
            }
            presentDaysCount++;
          } else {
            updatedAttendance[day] = "red";
          }
        } else {
          if (dayDate < todayDate) {
            updatedAttendance[day] = "red";
          } else if (dayDate.getTime() === todayDate.getTime()) {
            updatedAttendance[day] = "blue";
          }
        }
      }

      setAttendance(updatedAttendance);
      const attendancePercent = (presentDaysCount / 5) * 100;
      setAttendanceRate(Math.round(attendancePercent));
      setHoursThisWeek(minutesToHours(totalMinutesWorked));
    } catch (e) {
      console.error("Error parsing attendance records:", e);
    }
  }, []);

  const colorMap = {
    green: "bg-green-400",
    red: "bg-red-400",
    blue: "bg-blue-400",
    gray: "bg-gray-400",
  };

  const ringMap = {
    green: "ring-green-600",
    red: "ring-red-600",
    blue: "ring-blue-600",
    gray: "ring-gray-600",
  };

  const today = new Date();
  const yesterdayDate = new Date(today);
  yesterdayDate.setDate(today.getDate() - 1);
  const yesterdayDay = daysAbbr[yesterdayDate.getDay()];

  return (
    <div className="flex flex-col h-full p-4 sm:p-6 md:p-8">
      <h2 className="text-black font-serif text-2xl font-extrabold mb-6">Dashboard</h2>

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white p-6 rounded-lg flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="text-center sm:text-left">
          <h1 className="text-xl font-bold">Welcome back!</h1>
          <p>{today.toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}</p>
        </div>
        <div className="bg-white p-3 rounded-full">
          <img src={image} alt="LOGO" className="w-11 h-11 object-contain" />
        </div>
      </div>

      {/* Tasks & Messages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Tasks */}
        <div className="bg-white p-4 rounded-lg shadow space-y-2 divide-y divide-gray-400 border-2 border-gray-500">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold">My Tasks</h2>
            <button onClick={() => navigate("/task")} className="text-blue-600 text-sm cursor-pointer">
              View All
            </button>
          </div>
          <ul className="space-y-2 divide-y divide-gray-400">
            <li className="flex justify-between pt-2">
              <span>Team meeting preparation</span>
              <span className="text-sm text-gray-400">Today</span>
            </li>
            <li className="flex justify-between pt-2">
              <span>Complete project design</span>
              <span className="text-sm text-gray-400">Tomorrow</span>
            </li>
            <li className="flex justify-between pt-2">
              <span>Null</span>
              <span className="text-sm text-gray-400">-</span>
            </li>
          </ul>
        </div>

        {/* Messages */}
        <div className="bg-white p-4 rounded-lg shadow divide-y divide-gray-400 space-y-4 border-2 border-gray-500">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold">Recent Messages</h2>
            <button onClick={() => navigate("/messages")} className="text-blue-600 text-sm cursor-pointer">
              View All
            </button>
          </div>
          <ul className="space-y-3 divide-y divide-gray-400">
            <li className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 bg-gray-400 text-black flex items-center justify-center rounded-full font-semibold">
                GS
              </div>
              <div className="flex justify-between items-center flex-1">
                <div>
                  <p className="text-gray-800">Gimhan Sankalpa</p>
                  <p className="text-sm text-gray-500">Weekly Report</p>
                </div>
                <span className="text-sm text-gray-400">11:30 AM</span>
              </div>
            </li>
            <li className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 bg-gray-400 text-black flex items-center justify-center rounded-full font-semibold">
                HR
              </div>
              <div className="flex justify-between items-center flex-1">
                <div>
                  <p className="text-gray-800">HR Department</p>
                  <p className="text-sm text-gray-500">New Policy Update</p>
                </div>
                <span className="text-sm text-gray-400">Yesterday</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Attendance */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="font-semibold mb-4">This Week's Attendance</h2>
        <div className="border-t border-gray-300 mb-4"></div>
        <div className="flex flex-wrap justify-center items-center gap-5 mb-6">
          {Object.entries(attendance).map(([day, color]) => (
            <div key={day} className="flex flex-col items-center relative">
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-full text-white text-sm font-bold 
                  ${colorMap[color]} ring-2 ring-offset-2 ${ringMap[color]}`}
              >
                {day}
              </div>
              {day === currentDay && (
                <div className={`w-3 h-3 rounded-full mt-1 absolute bottom-0 translate-y-5 ${colorMap[color]} border-2 border-white`} />
              )}
              {day === yesterdayDay && attendance[yesterdayDay] === "green" && (
                <div className="w-3 h-3 rounded-full mt-1 absolute bottom-0 translate-y-5 bg-green-700 border-2 border-white" title="Clocked in yesterday" />
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-600 text-center sm:text-left gap-2">
          <p>Hours this week - {hoursThisWeek}/45</p>
          <p>Attendance rate: {attendanceRate}%</p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDash;