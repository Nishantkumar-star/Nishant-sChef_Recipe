import React from "react";
import { Search, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
const Navbar = ({ handleSearch }) => {
  const [input, setinput] = useState("");
  const navigate = useNavigate();
  const SearchHandler = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleSearch(input.trim());
      navigate(`search/${input}`);
      setinput("");
    }
  };
  return (
    <>
      <nav className="sticky to-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-r-blue-900/50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              to={"/"}
              className="flex items-center text-2xl font-black text-white hover:text-blue-400 transition duration-300 tracking-widest"
            >
              <Zap className="w-7 h-7 mr-2 text-yellow-400 fill-yellow-400/20 " />
              <span className="text-blue-400">Nishant's</span>Chef
            </Link>
            <form
              onSubmit={SearchHandler}
              className="flex-1 max-w-lg mx-4 flex"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setinput(e.target.value)}
                placeholder="search dishes, ingredients, or cuisine..."
                className="w-full px-4 py-1 border border-gray-700 bg-gray-900 text-gray-50
               rounded-l-full focus:outline-none focus:ring-4 focus:ring-blue-600/50
               transition placeholder-gray-500 shadow-inner shadow-black"
              />
              <button
                type="submit"
                className="bg-linear-to-r from-blue-600 to-cyan-500 text-white p-2.5 rounded-r-full"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
