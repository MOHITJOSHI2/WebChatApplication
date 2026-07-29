import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Check, Loader2, X } from "lucide-react";

const Setting = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ Name: "", Email: "", Phone: "", Age: "" });
  const [original, setOriginal] = useState({});
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:3000/user/userDashboard", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok) {
          const u = data.userData;
          setForm({ Name: u.Name, Email: u.Email, Phone: u.Phone, Age: u.Age });
          setOriginal(u);
        } else {
          navigate("/loginPage");
        }
      } catch (err) {
        console.log("error at settings\n", err);
      }
    }
    fetchData();
  }, [navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setMessage({ type: "", text: "" });
    try {
      const res = await fetch("http://localhost:3000/user/updateUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...form, _id: original._id }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage({ type: "success", text: "Profile updated successfully" });
        setOriginal((prev) => ({ ...prev, ...form }));
      } else if (data.err === "email") {
        setStatus("error");
        setMessage({ type: "error", text: "Email already in use" });
      } else if (data.err === "phone") {
        setStatus("error");
        setMessage({ type: "error", text: "Phone already in use" });
      } else {
        setStatus("error");
        setMessage({ type: "error", text: "Update failed" });
      }
    } catch (_err) {
      setStatus("error");
      setMessage({ type: "error", text: "Server error" });
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(
        `http://localhost:3000/user/deleteUser/${original._id}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        },
      );
      if (res.ok) {
        localStorage.removeItem("user");
        navigate("/signupPage");
      }
    } catch (err) {
      console.log("error deleting account\n", err);
    }
    setDeleting(false);
    setShowConfirm(false);
  };

  const hasChanges =
    form.Name !== original.Name ||
    form.Email !== original.Email ||
    form.Phone !== original.Phone ||
    form.Age !== original.Age;

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] text-slate-800 font-sans">
      <SideBar />
      <div className="flex-1 overflow-y-auto p-8 lg:p-12 flex justify-center items-start">
        <div className="w-full max-w-3xl">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-8">
            Settings
          </h1>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 mb-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Profile Information
            </h2>

            {message.text && (
              <div
                className={`mb-6 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-medium ${
                  message.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {message.type === "success" ? (
                  <Check className="size-4" />
                ) : (
                  <X className="size-4" />
                )}
                {message.text}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 block">
                    Name
                  </label>
                  <input
                    type="text"
                    name="Name"
                    value={form.Name}
                    onChange={handleChange}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 block">
                    Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    value={form.Email}
                    onChange={handleChange}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 block">
                    Phone
                  </label>
                  <input
                    type="text"
                    name="Phone"
                    value={form.Phone}
                    onChange={handleChange}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 block">
                    Age
                  </label>
                  <input
                    type="number"
                    name="Age"
                    value={form.Age}
                    onChange={handleChange}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!hasChanges || status === "loading"}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                  !hasChanges || status === "loading"
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                }`}
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    Saving...
                  </span>
                ) : (
                  "Update Profile"
                )}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-red-100 p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-50 rounded-xl">
                <AlertTriangle className="size-5 text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Danger Zone</h2>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Once you delete your account, there is no going back. Please be
              certain.
            </p>
            <button
              onClick={() => setShowConfirm(true)}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-red-500 text-white hover:bg-red-600 transition-all hover:shadow-lg"
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full mx-4 border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-50 rounded-xl">
                <AlertTriangle className="size-5 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">
                Delete Account
              </h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Are you sure you want to delete your account? This action cannot
              be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={deleting}
                className="flex-1 px-4 py-3 rounded-xl font-bold text-sm bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 px-4 py-3 rounded-xl font-bold text-sm bg-red-500 text-white hover:bg-red-600 transition-all disabled:opacity-50"
              >
                {deleting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    Deleting...
                  </span>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Setting;
