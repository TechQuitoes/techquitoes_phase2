import { createContext, useCallback, useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SiteUIContext = createContext();

export const SiteUIProvider = ({ children }) => {
  const [contactMode, setContactMode] = useState("call"); // 'call' | 'brief'
  const [briefPrefill, setBriefPrefill] = useState("");
  const [prefillTick, setPrefillTick] = useState(0);
  const [modalState, setModalState] = useState({ type: null, data: null });

  const location = useLocation();
  const navigate = useNavigate();

  const scrollToConnect = useCallback(() => {
    const scrollTarget = () => {
      const el =
        document.getElementById("connect-section") ||
        document.getElementById("contact");
      el?.scrollIntoView({ behavior: "smooth" });
    };

    if (location.pathname === "/") {
      scrollTarget();
    } else {
      navigate("/");
      setTimeout(scrollTarget, 150);
    }
  }, [location.pathname, navigate]);

  const triggerContact = useCallback(
    ({ mode = "call", prefill = "" } = {}) => {
      setContactMode(mode);
      if (prefill) {
        setBriefPrefill(prefill);
        setPrefillTick((t) => t + 1);
      }
      scrollToConnect();
    },
    [scrollToConnect]
  );

  const openProjectModal = useCallback((project) => {
    setModalState({ type: "project", data: project });
  }, []);

  const openLegalModal = useCallback((title) => {
    setModalState({ type: "legal", data: title });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({ type: null, data: null });
  }, []);

  return (
    <SiteUIContext.Provider
      value={{
        contactMode,
        setContactMode,
        briefPrefill,
        prefillTick,
        triggerContact,
        modalState,
        openProjectModal,
        openLegalModal,
        closeModal,
      }}
    >
      {children}
    </SiteUIContext.Provider>
  );
};

export const useSiteUI = () => useContext(SiteUIContext);
