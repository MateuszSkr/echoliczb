import { rangesColors } from "../../constants/constantData";

const Legend = ({ thresholds, unit }) => {
  return (
    <div className="ml-[5%] sm:ml-[15%] lg:ml-[20%] p-2 w-[90%] mt-[5%] sm:w-[70%] lg:w-[60%] border-2 bg-gray-400 rounded-lg shadow-md flex flex-wrap justify-center gap-2 sm:gap-4">
      {/* Szary kolor dla braku danych */}
      <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-[#121826]">
        <span
          className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-gray-400"
          style={{ backgroundColor: "#D3D3D3" }} // Szary kolor
        />
        <span>Brak danych</span>
      </div>
      {thresholds.length > 1 &&
        thresholds.slice(0, -1).map((value, index) => {
          const min =
            unit === "zł"
              ? value.toLocaleString("pl-PL", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              : value;
          const max =
            unit === "zł"
              ? thresholds[index + 1].toLocaleString("pl-PL", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              : thresholds[index + 1];

          const label =
            index === thresholds.length - 2
              ? `≥ ${min} ${unit}`
              : `${min} - ${max} ${unit}`;

          return (
            <div
              key={index}
              className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-[#121826]"
            >
              <span
                className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-gray-400"
                style={{ backgroundColor: rangesColors[index] }}
              />
              <span>{label}</span>
            </div>
          );
        })}
    </div>
  );
};

export default Legend;
