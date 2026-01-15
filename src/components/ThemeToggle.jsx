import React, {useCallback, useEffect, useState} from 'react';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
    setIsDark(savedTheme === "dark");
  } else {
    const darkSelected = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", darkSelected);
    setIsDark(darkSelected);
  }
}, []);

  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      document.documentElement.classList.toggle('dark', !prev);
      localStorage.setItem("theme", !prev ? "dark" : "light");
      return !prev;
    })
  }, []);

  return (
    <button onClick={toggleTheme}
      className='flex items-center gap-2 px-4 py-2 rounded-lg bg-box border text-blue-950 cursor-pointer hover:bg-box/65 transition-colors'>
      <span>{isDark ? "☀️" : "🌙"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  )
}

export default ThemeToggle;
