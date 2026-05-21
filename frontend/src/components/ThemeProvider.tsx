"use client";

import {
  useEffect,
  useState,
} from "react";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [theme, setTheme] =
    useState("light");

  // INITIAL THEME
  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme")
      || "light";

    setTheme(savedTheme);

    document.documentElement.setAttribute(
      "data-theme",
      savedTheme
    );

  }, []);

  // TOGGLE
  const toggleTheme = () => {

    const newTheme =
      theme === "light"
        ? "dark"
        : "light";

    setTheme(newTheme);

    localStorage.setItem(
      "theme",
      newTheme
    );

    document.documentElement.setAttribute(
      "data-theme",
      newTheme
    );
  };

  return (

    <>

      {children}

      {/* THEME BUTTON */}
      <button
        onClick={toggleTheme}
        className="
          btn btn-primary
          rounded-2xl
          fixed bottom-6 right-6
          z-50 shadow-xl
        "
      >

        {
          theme === "light"
            ? "🌙 Dark"
            : "☀️ Light"
        }

      </button>

    </>

  );
}