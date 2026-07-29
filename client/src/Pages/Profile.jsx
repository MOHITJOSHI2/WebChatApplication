import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { useNavigate } from "react-router-dom";
import image from "../assets/profile.jpg";

const Profile = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const userReq = await fetch(
          "http://localhost:3000/user/userDashboard",
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );
        const userRes = await userReq.json();

        if (userReq.ok) {
          setCurrentUser(userRes.userData);
        } else if (userRes.userErr) {
          navigate("/loginPage");
        }
      } catch (error) {
        console.log("error at profile\n", error);
      }
    }
    fetchData();
  }, [navigate]);

  return (
    <div className="flex flex-row h-screen w-full bg-[#f8fafc] text-slate-800 font-sans">
      <SideBar />

      <div className="flex-1 overflow-y-auto p-8 lg:p-12 flex justify-center items-center">
        <div className="w-full max-w-5xl min-h-[70vh] bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
          {/* Cover Banner Element */}
          <div className="h-40 w-full bg-gradient-to-r desert-gradient from-blue-600 via-indigo-600 to-violet-600 relative">
            <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]"></div>
          </div>

          {/* Profile Header Area */}
          <div className="px-8 pb-6 relative flex flex-col items-center sm:items-start sm:flex-row gap-6 -mt-16">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <img
                src={image}
                className="relative h-32 w-32 rounded-full object-cover border-4 border-white shadow-xl transition-all duration-300 group-hover:scale-[1.02]"
                alt="Profile"
              />
            </div>

            <div className="mt-16 sm:mt-20 text-center sm:text-left flex-1">
              <h1 className="text-3xl font-black tracking-tight text-slate-900">
                {currentUser.Name || "User Name"}
              </h1>
              <p className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full inline-block mt-1.5 border border-blue-100">
                {currentUser.Email || "email@example.com"}
              </p>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Elevated Information Grid */}
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Name Card */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-5 hover:bg-slate-50 transition-colors duration-200">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Name
              </p>
              <p className="text-xl font-bold text-slate-800">
                {currentUser.Name || "—"}
              </p>
            </div>

            {/* Email Card */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-5 hover:bg-slate-50 transition-colors duration-200">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Email
              </p>
              <p className="text-xl font-bold text-slate-800">
                {currentUser.Email || "—"}
              </p>
            </div>

            {/* Phone Card */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-5 hover:bg-slate-50 transition-colors duration-200">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Phone
              </p>
              <p
                className="text-xl font-bold text-slate-800 truncate"
                title={currentUser.Phone}
              >
                {currentUser.Phone || "—"}
              </p>
            </div>

            {/* Age Card */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-5 hover:bg-slate-50 transition-colors duration-200">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Age
              </p>
              <p
                className="text-xl font-bold text-slate-800 truncate"
                title={currentUser.Age}
              >
                {currentUser.Age || "—"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
