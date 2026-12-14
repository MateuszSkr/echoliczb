import { getColorForValue } from "../../utils/colors";
import { rangesColors } from "../../constants/constantData";
import { addRegion } from "../../store/regions";
import { TiArrowUp } from "react-icons/ti";
const RegionDetails = ({ mapData, regionType, thresholds, unit }) => {
  if (!mapData) return null;
  return (
    <div className="w-[90%] ml-[5%] mt-[100px] lg:mt-0 h-[450px] sm:w-[70%] sm:ml-[15%] lg:w-[30%] lg:!ml-0">
      <div className="h-[90%] w-full border-2 rounded-xl overflow-y-auto scrollable overflow-x-hidden">
        <div className="bg-gray-400 w-full h-[10%] max-h-[50px] flex items-center justify-center text-[#121826] border-b-2">
          {regionType}
        </div>
        {mapData.map((objData, index) => {
          if (!objData.value) return null;

          return (
            <div
              style={{
                backgroundColor: getColorForValue(
                  objData.value,
                  thresholds,
                  rangesColors
                ),
              }}
              className={`hover:cursor-pointer hover:!bg-gray-400 transition-colors duration-300 w-full h-auto flex flex-col text-[#121826] ${
                index !== mapData.length - 1 ? "border-b-2" : ""
              }`}
              key={objData.id}
              onClick={() => addRegion(objData.id, objData.name)}
            >
              <div className="flex flex-col p-2 flex-grow">
                <div className="break-all">
                  {objData.name}
                  {":"}
                </div>
                <div className="break-all">
                  {unit === "zł"
                    ? objData.value.toLocaleString("pl-PL", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : objData.value.toLocaleString("pl-PL", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 20,
                      })}{" "}
                  {unit}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="h-auto text-xs flex flex-row mt-[10px]">
        <TiArrowUp size={15} />
        Kliknij aby dodać region do wykresu
      </div>
    </div>
  );
};

export default RegionDetails;
