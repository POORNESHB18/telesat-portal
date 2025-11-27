import { useState } from "react";

const VALID_USER = {
  email: "poornesh@gmail.com",
  password: "12345678",
};

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!email) return setError("Please enter email");
    if (!password) return setError("Please enter password");

    if (email === VALID_USER.email && password === VALID_USER.password) {
      onLoginSuccess(); 
    } else {
      setError("Invalid email or password");
    }
  }

  return (
    <div className="h-screen overflow-hidden bg-slate-50 flex items-center justify-center px-3 ">
      <div className="w-full max-w-6xl h-full md:h-[90vh] bg-white md:bg-transparent md:shadow-xl md:rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="hidden md:block h-full">
          <div
            className="
              h-full w-full
              bg-[url('https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1800&auto=format&fit=crop')]
              bg-cover bg-center
            "
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white px-6 py-8 md:px-16 md:py-12 flex flex-col">
          
          <header className="flex items-center justify-between mb-10">
            <div className="text-3xl font-semibold tracking-widest text-slate-700">
              TELESAT
            </div>

            <button className="hidden sm:flex items-center gap-1 border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-600">
              English
              <span className="text-[10px]">▾</span>
            </button>
          </header>

          
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-700 flex items-center gap-2">
              Welcome <span>👋</span>
            </h1>
            <p className="mt-2 text-sm text-slate-500 flex ">Lets start!</p>
          </div>

          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className=" text-xs font-medium text-slate-600 mb-1 flex">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full rounded-md border border-slate-200
                  px-4 py-3 text-sm
                  focus:outline-none focus:ring-2 focus:ring-sky-300
                "
                placeholder="Enter you Email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-600">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="text-[11px] text-slate-500 flex items-center gap-1 hover:text-slate-700"
                >
                  {showPassword ? "Hide" : "Show"}
                  <span className="inline-block text-xs">👁</span>
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="
                    w-full rounded-md border border-slate-200
                    px-4 py-3 text-sm
                    pr-10
                    focus:outline-none focus:ring-2 focus:ring-sky-300
                  "
                  placeholder="••••••••••"
                />
              </div>

              <div className="mt-2 text-right">
                <button
                  type="button"
                  className="text-[11px] text-sky-700 hover:underline"
                >
                  Forgot Password
                </button>
              </div>
            </div>

            {error && (
              <div className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="
                mt-2 w-full rounded-md bg-slate-900 text-white
                py-3 text-sm font-medium
                hover:bg-slate-800 transition
              "
            >
              Login
            </button>
          </form>

         
          <div className="mt-10 text-xs text-slate-500">
            <p className="mb-2">
              Don&apos;t have an account?{" "}
              <button className="text-sky-700 hover:underline">
                Contact Us
              </button>
            </p>
            <p className="text-[11px] text-slate-400">
              © 2025 ALL RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}





