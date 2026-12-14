import { LuChartNoAxesCombined } from "react-icons/lu";
import ThemeSwitch from "./ThemeSwitch";

const Header = () => {
  return (
    <header className="h-[7vh] min-h-[50px] w-full bg-gray-400 flex items-center justify-center">
      {/* Wyśrodkowane logo przesunięte o -3 w osi X */}
      <div className="h-full w-full flex items-center justify-center transform -translate-x-3">
        <a
          className="flex items-center justify-center gap-2 text-xl font-bold"
          href="/"
        >
          <LuChartNoAxesCombined size={28} className="!text-[#D32F2F]" />
          <span>Echo Liczb</span>
        </a>
      </div>

      <div className="absolute right-4">
        <ThemeSwitch />
      </div>
    </header>
  );
};
export default Header;
