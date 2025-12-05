import { useEffect, useState } from "react";
import bgimg from "../assets/bannerbg.png";

const Header= () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="relative h-screen w-full text-white overflow-hidden">
      {/* Full-width background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform transition-transform duration-500"
        style={{
          backgroundImage: `url(${bgimg})`,
          scale: 1 + scroll * 0.0005,
        }}
      ></div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80"></div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center">
        {/* Top navbar */}
        <div className="w-full flex justify-between items-center py-6 px-6 md:px-12">
          <div className="text-4xl md:text-5xl font-bold text-red-600 cursor-pointer drop-shadow-lg">
            NETFLEX
          </div>
          <div className="flex items-center space-x-4">
            <select className="bg-black border border-gray-500 text-white p-2 rounded">
              <option value="English">English</option>
              <option value="Arabic">Arabic</option>
            </select>
            <button className="bg-red-600 px-6 py-2 rounded font-semibold hover:bg-red-700 transition">
              Sign In
            </button>
          </div>
        </div>

        {/* Hero text */}
        <div className="space-y-6 mt-20 md:mt-32 px-4 md:px-0">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-2xl">
            Unlimited films, series and more
          </h1>
          <p className="text-xl md:text-2xl font-semibold drop-shadow-lg">
            Watch anywhere. Cancel anytime.
          </p>
          <p className="text-gray-300 drop-shadow-md">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          {/* Email input + button */}
          <div className="mt-6 w-full max-w-xl mx-auto relative">
  <input
    type="email"
    placeholder="Email address"
    className="w-full p-4 rounded text-black outline-none shadow-lg"
  />
  <button className="absolute left-1/2 -translate-x-1/2 top-1/2 bg-red-600 px-8 py-3 rounded font-semibold hover:bg-red-700 transition shadow-lg">
    Get Started
  </button>
</div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black/90 to-transparent"></div>
    </header>
  );
};

export default Header;

