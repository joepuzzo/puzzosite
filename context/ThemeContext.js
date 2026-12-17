import React from "react";

export const AppContext = React.createContext({
  theme: "theme-light",
  toggleTheme: () => {},
});
