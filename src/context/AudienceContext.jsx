import { createContext, useContext, useState } from "react";

const AudienceContext = createContext();

export const AudienceProvider = ({ children }) => {
  // "startup" = dark hero ("AI Solution"), "business" = light hero ("Digital Solutions")
  const [audience, setAudience] = useState("business");
  const [themeWaveKey, setThemeWaveKey] = useState(0);

  const changeAudience = (nextAudience) => {
    if (!nextAudience) return;
    setAudience(nextAudience);
    setThemeWaveKey((prev) => prev + 1);
  };

  return (
    <AudienceContext.Provider
      value={{ audience, setAudience: changeAudience, themeWaveKey }}
    >
      {children}
    </AudienceContext.Provider>
  );
};

export const useAudience = () => useContext(AudienceContext);
