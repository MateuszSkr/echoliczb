import { useState, useEffect } from "react";
import { LuSun, LuMoon } from "react-icons/lu";

const ThemeSwitch = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 hover:cursor-pointer ${
        darkMode ? "bg-gray-700" : "bg-gray-300"
      }`}
    >
      {darkMode ? (
        <LuSun
          className="absolute left-2 text-yellow-500 transition-opacity duration-300"
          size={18}
        />
      ) : (
        <LuMoon
          className="absolute right-2 text-yellow-400 transition-opacity duration-300"
          size={18}
        />
      )}

      <div
        className={`w-6 h-6 bg-white dark:bg-black rounded-full shadow-md transform transition-transform duration-300 ${
          darkMode ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
};

export default ThemeSwitch;
