import React from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = ({ dark = true }) => {
  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    } else {
      html.classList.add('dark');
      document.body.style.backgroundColor = '#05060a';
      document.body.style.color = '#ffffff';
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 p-3 rounded-full dark-glass dark-ring hover:dark-glass-hover transition-all duration-300"
      aria-label="Toggle theme"
    >
      {dark ? (
        <Sun size={20} className="dark-text-primary" />
      ) : (
        <Moon size={20} className="dark-text-primary" />
      )}
    </button>
  );
};

export default ThemeToggle;
