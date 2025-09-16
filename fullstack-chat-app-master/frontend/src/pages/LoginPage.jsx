import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
// import AuthImagePattern from "../components/AuthImagePattern";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare } from "lucide-react";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="h-screen grid lg:grid-cols-2">
     {/* Left Side - Form */}
{/* Left Side - Form */}
<div className="flex flex-col justify-center items-center p-6 sm:p-12 bg-black">
  <div className="w-full max-w-md space-y-8">
    {/* Title */}
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
      <p className="text-gray-300">Sign in to your account</p>
    </div>

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="email"
        placeholder="Email"
        className="w-full px-5 py-3 border border-gray-600 text-white bg-black rounded-lg focus:ring-2 focus:ring-white placeholder-gray-400"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        className="w-full px-5 py-3 border border-gray-600 text-white bg-black rounded-lg focus:ring-2 focus:ring-white placeholder-gray-400"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />

      <button
        type="submit"
        className="w-full py-3 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
        style={{ backgroundColor: "crimson" }}
        disabled={isLoggingIn}
      >
        {isLoggingIn ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading...
          </>
        ) : (
          "Sign in"
        )}
      </button>
    </form>

    {/* Signup Link */}
    <div className="text-center mt-4">
      <p className="text-gray-400">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-white font-semibold underline">
          Create account
        </Link>
      </p>
    </div>
  </div>
</div>


      {/* Right Side - Image/Pattern */}
      {/* <AuthImagePattern
        title={"Welcome back!"}
        subtitle={"Sign in to continue your conversations and catch up with your messages."}
      /> */}
      {/* Right Side - Video Background */}

{/* <div className="hidden lg:flex items-center justify-center relative">
  <video
    className="w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/vid.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-12 text-white">
    <h2 className="text-4xl font-bold mb-4">Welcome back!</h2>
    <p className="text-lg max-w-md">
      Sign in to continue your conversations and catch up with your messages.
    </p>
  </div> */}
{/* </div> */}
{/* Right Side - Video Background */}
<div className="hidden lg:flex items-center justify-center relative w-full h-full">
  <video
    className="w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/vid.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay text */}
  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-12 text-white">
    <h2 className="text-4xl font-bold mb-4">Welcome back!</h2>
    <p className="text-lg max-w-md">
      Sign in to continue your conversations and catch up with your messages.
    </p>
  </div>
</div>

    </div>
  );
};
export default LoginPage;

