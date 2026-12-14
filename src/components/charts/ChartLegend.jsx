import { getSelectedRegions, subscribe, removeRegion } from "../../store/regions";
import { useState, useEffect } from "react";
import { TiArrowDown } from "react-icons/ti";
import { chartColors, unitData } from "../../constants/constantData";
const ChartLegend = ({ unit, regionType }) => {
  const [selectedRegions, setSelectedRegions] = useState(getSelectedRegions());

  useEffect(() => {
    const handleRegionChange = (regions) => {
      setSelectedRegions(regions);
    };

    const unsubscribe = subscribe(handleRegionChange);
    return () => unsubscribe();
  }, []);
  const handleRemoveRegion = (id) => {
    if (regionType === "polska") {
      return;
    }
    removeRegion(id);
  };
  return (
    <div className="flex flex-col mt-[10%]">
      {selectedRegions.length >= 10 ? (
        <div className="border-[#d32f2f] text-xs sm:text-lg h-[50px] max-w-sm w-auto border-2 rounded-xl flex items-center justify-center mb-[3%]">
          Można maksymalnie dodać 10 regionów
        </div>
      ) : null}
      <p className="flex text-xs pb-3 w-full justify-between">
        {regionType !== "polska" ? (
          <span className="flex items-center justify-start">
            <TiArrowDown size={20} />
            Kliknij aby usunąć region
          </span>
        ) : null}
        <span className="!text-sm flex justify-end pl-[3px]">
          {unit} - {unitData[unit]}
        </span>
      </p>
      {selectedRegions.map((region, index) => (
        <div key={region.id} className="flex items-center mb-1">
          <span
            className="w-5 h-5 rounded-full mr-2 cursor-pointer"
            style={{ backgroundColor: chartColors[index % chartColors.length] }}
            onClick={() => handleRemoveRegion(region.id)}
          ></span>
          <span>{region.name}</span>
        </div>
      ))}
    </div>
  );
};

export default ChartLegend;
