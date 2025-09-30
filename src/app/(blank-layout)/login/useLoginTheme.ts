import { useEffect, useState } from "react";

export default function useLoginTheme() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    setDark(savedTheme === "dark");

    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme");
      setDark(newTheme === "dark");
    };

    window.addEventListener("themeChange", handleThemeChange);
    window.addEventListener("storage", (e) => {
      if (e.key === "theme") setDark(e.newValue === "dark");
    });

    return () => {
      window.removeEventListener("themeChange", handleThemeChange);
      window.removeEventListener("storage", handleThemeChange);
    };
  }, []);

  return dark;
}
