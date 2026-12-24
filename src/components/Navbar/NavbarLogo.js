import { Link } from "react-router-dom";

const NavbarLogo = ({
  isDarkHero = false,
  isSolidHeader = false,
  allowDarkTheme,
}) => {
  const useDarkTheme = allowDarkTheme ?? isSolidHeader;
  const blackLogoClass =
    "h-7 w-[138px] shrink-0 object-contain sm:h-8 sm:w-[157px]";
  const whiteLogoClass =
    "h-[30.5px] w-[138px] shrink-0 object-contain sm:h-[35px] sm:w-[157px]";

  return (
    <Link
      to="/"
      aria-label="techquitoes Home"
      className="group inline-flex h-9 w-[138px] shrink-0 translate-y-1 items-center focus:outline-none sm:w-[157px]"
    >
      {isDarkHero ? (
        <img
          src="/techQlogo.png"
          alt="techquitoes"
          className={whiteLogoClass}
        />
      ) : useDarkTheme ? (
        <>
          <img
            src="/techqblack.png"
            alt="techquitoes"
            className={`${blackLogoClass} dark:hidden`}
          />
          <img
            src="/techQlogo.png"
            alt="techquitoes"
            className={`hidden ${whiteLogoClass} dark:block`}
          />
        </>
      ) : (
        <img
          src="/techqblack.png"
          alt="techquitoes"
          className={blackLogoClass}
        />
      )}
    </Link>
  );
};

export default NavbarLogo;
