import { useNavigate } from "react-router-dom";

const RegionButtons = ({ regionType }) => {
  const navigate = useNavigate();
  return (
    <div className="w-[90%] h-full flex text-xs ml-[5%] sm:w-[70%] sm:ml-[15%] lg:w-[60%] lg:ml-[20%]">
      <div className="h-full w-[33%] flex justify-start items-center min-h-[70px]">
        <div
          className={`h-[60%] w-[90%] border-2 rounded-xl flex justify-center items-center hover:cursor-pointer transition-colors duration-300 ${
            regionType === "polska"
              ? "bg-[#D32F2F]"
              : "hover:bg-red-200 hover:text-[#121826]"
          }`}
          onClick={() => navigate("/polska")}
        >
          POLSKA
        </div>
      </div>
      <div className="h-full w-[33%] flex justify-center items-center min-h-[70px]">
        <div
          className={`text-[8px] sm:text-xs h-[60%] w-[90%] border-2 rounded-xl flex justify-center items-center hover:cursor-pointer transition-colors duration-300 ${
            regionType === "wojewodztwa"
              ? "bg-[#D32F2F]"
              : "hover:bg-red-200 hover:text-[#121826]"
          }`}
          onClick={() => navigate("/wojewodztwa")}
        >
          WOJEWÓDZTWA
        </div>
      </div>
      <div className="h-full w-[33%] flex justify-end items-center min-h-[70px]">
        <div
          className={`h-[60%] w-[90%] border-2 rounded-xl flex justify-center items-center hover:cursor-pointer transition-colors duration-300 ${
            regionType === "powiaty"
              ? "bg-[#D32F2F]"
              : "hover:bg-red-200 hover:text-[#121826]"
          }`}
          onClick={() => navigate("/powiaty")}
        >
          POWIATY
        </div>
      </div>
    </div>
  );
};
export default RegionButtons;
