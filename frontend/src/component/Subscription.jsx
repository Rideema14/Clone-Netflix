import React from "react";

function Subscription() {
  return (
    <div className="flex flex-col items-center gap-5 py-16 text-center">
      <p className="text-lg md:text-xl text-gray-300 max-w-[700px]">
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <div className="flex flex-col md:flex-row items-center gap-3 w-full justify-center">
        <input
          type="text"
          placeholder="Email Address"
          className="border border-gray-500 rounded p-3 w-[350px] md:w-[400px] bg-black/40 text-white placeholder-gray-400"
        />

        <button className="bg-red-600 hover:bg-red-700 transition text-white text-xl md:text-2xl py-3 px-8 rounded font-semibold shadow-md">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Subscription;
