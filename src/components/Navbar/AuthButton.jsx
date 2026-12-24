import { LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const AuthButton = ({
  isDarkHero = false,
  isSolidHeader = false,
  allowDarkTheme,
  onNavigate,
}) => {
  const useDarkTheme = allowDarkTheme ?? isSolidHeader;
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully 👋");
    if (onNavigate) onNavigate();
    navigate("/login", { replace: true });
  };

  const handleLoginClick = () => {
    if (onNavigate) onNavigate();
    navigate("/login");
  };

  const handleAdminClick = () => {
    if (onNavigate) onNavigate();
    navigate("/admin");
  };

  // ================= NOT LOGGED IN =================
  if (!user) {
    return (
      <button
        type="button"
        onClick={handleLoginClick}
        aria-label="Login"
        title="Login"
        className={
          isDarkHero
            ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white shadow-sm transition-colors hover:bg-white/15"
            : useDarkTheme
            ? "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink shadow-sm transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15"
            : "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink shadow-sm transition-colors hover:bg-white"
        }
      >
        <UserRound className="h-4 w-4" />
      </button>
    );
  }

  // ================= LOGGED IN =================
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleAdminClick}
        aria-label="Admin Dashboard"
        title="Admin Dashboard"
        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-violet-600 px-3.5 text-xs font-display font-bold text-white shadow-sm transition-all duration-300 hover:bg-violet-700"
      >
        <ShieldCheck className="h-3.5 w-3.5" />
        <span>Admin</span>
      </button>

      <button
        type="button"
        onClick={handleLogout}
        aria-label="Logout"
        title="Logout"
        className={
          isDarkHero
            ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white shadow-sm transition-colors hover:border-red-400/50 hover:bg-red-500/20 hover:text-red-200"
            : useDarkTheme
            ? "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink shadow-sm transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-red-500/20 dark:hover:text-red-300"
            : "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200/80 bg-white/90 text-brand-ink shadow-sm transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
        }
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
};

export default AuthButton;
