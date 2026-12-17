import React, { useState } from "react";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/dist/react";
import { AppContext } from "../context/ThemeContext";
import "../styles/globals.css";
import "../styles/illustrations.css";
import "../styles/prism.css";

function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState("theme-light");

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "theme-dark" ? "theme-light" : "theme-dark";
      const root = document.documentElement;
      root.classList.remove("theme-dark", "theme-light");
      root.classList.add(next);
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) {
        themeColor.setAttribute(
          "content",
          next === "theme-dark" ? "#0e0f11" : "#ffffff"
        );
      }
      return next;
    });
  };

  return (
    <AppContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div id="portal-root"></div>
      <Component {...pageProps} />
      <Analytics />
    </AppContext.Provider>
  );
}

export default MyApp;
