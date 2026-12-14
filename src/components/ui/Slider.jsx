import { useState, useEffect } from "react";
import { memo } from "react";
const RangeSlider = ({ handleSetYear, data }) => {
  if (data === null) return null;

  const minYear = data.years.split("-")[0];
  const maxYear = data.years.split("-")[1];

  const [year, setYear] = useState(maxYear);

  useEffect(() => {
    setYear(maxYear);
  }, [data]);

  return (
    <div className="flex flex-col justify-center items-center ml-[5%] w-[90%] sm:w-[70%] lg:w-[60%] gap-5 mt-[5%] sm:ml-[15%] lg:ml-[20%]">
      <div className="border-2 rounded-2xl p-3">{year}</div>
      {maxYear !== minYear ? (
        <input
          type="range"
          min={minYear}
          max={maxYear}
          step="1"
          value={year}
          onChange={(e) => {
            setYear(Number(e.target.value));
            handleSetYear(Number(e.target.value));
          }}
          className="w-full bg-gray-300 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      ) : null}
    </div>
  );
};

export default memo(RangeSlider);
