import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white pt-10 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-gray-900">
          Contact Us
        </h1>
        <hr className="my-6 border-gray-300" />
        <div className="flex justify-center mt-12">
          <form className="w-full max-w-md space-y-6">
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
            <div>
              <label className="block text-gray-800 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="6"
                placeholder="Enter your message"
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-gray-400"
              ></textarea>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                disabled
                className="px-10 py-3 bg-gray-500 text-white rounded-md cursor-not-allowed opacity-70"
              >Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;