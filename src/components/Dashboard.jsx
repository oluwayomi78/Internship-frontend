import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { LogOut, User, Mail, Shield, LayoutDashboard, Loader2 } from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          withCredentials: true,
        });
        setUser(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          navigate("/login");
        } else {
          setError(err.response?.data?.message || "An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
            try {
              await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <span className="ml-3 text-lg font-medium text-gray-600">Loading your profile...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 p-4">
        <div className="max-w-md rounded-xl bg-white p-8 shadow-lg text-center">
          <div className="mb-4 text-red-500">⚠️</div>
          <h2 className="text-xl font-bold text-gray-800">Something went wrong</h2>
          <p className="mt-2 text-gray-600">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-6 text-indigo-600 font-medium hover:underline">
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="hidden w-64 flex-col bg-white border-r border-slate-200 lg:flex">
        <div className="flex h-20 items-center px-6">
          <div className="flex items-center gap-2 font-bold text-indigo-600 text-xl">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">CP</div>
            <span>Dashboard</span>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          <a href="#" className="flex items-center gap-3 rounded-lg bg-indigo-50 px-3 py-2 text-indigo-700 font-medium">
            <LayoutDashboard size={20} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 transition-colors">
            <User size={20} /> Profile
          </a>
        </nav>
      </aside>

      <main className="flex-1">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
          <h1 className="text-xl font-semibold text-slate-800">Overview</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-red-50 hover:text-red-600 hover:border-red-100"
          >
            <LogOut size={16} />
            Logout
          </button>
        </header>

        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight">Welcome back, {user.name}! 👋</h2>
            <p className="mt-1 text-slate-500">Here’s what’s happening with your account today.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-6 border-b pb-4">Account Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <User size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Full Name</p>
                    <p className="text-base font-semibold text-slate-800">{user.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Email Address</p>
                    <p className="text-base font-semibold text-slate-800">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <Shield size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Account Role</p>
                    <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700 uppercase tracking-wider">
                      {user.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-indigo-600 p-6 text-white shadow-lg shadow-indigo-200">
              <h3 className="text-lg font-semibold mb-4">Account Security</h3>
              <p className="text-indigo-100 text-sm mb-6">
                Your account is currently active and secured with session-based authentication.
              </p>
              <button className="w-full rounded-xl bg-white/10 py-3 text-sm font-semibold transition-all hover:bg-white/20">
                Update Security Settings
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;