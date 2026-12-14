import { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  BarChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceArea,
} from "recharts";
import { getSelectedRegions, resetRegions, subscribe } from "../../store/regions";
import { chartColors, partiesRanges } from "../../constants/constantData";

const ChartComponent = ({
  data,
  partiesColors,
  regionLevel,
  minYear,
  maxYear,
  unit,
}) => {
  const [selectedRegions, setSelectedRegions] = useState(getSelectedRegions());
  const [interval, setInterval] = useState(2);

  const transformedLineData = useMemo(() => {
    if (!data || !data.results) return [];

    let yearMap = new Map();

    // Tworzymy pełny zakres lat od minYear do maxYear
    for (let year = Number(minYear); year <= Number(maxYear); year++) {
      yearMap.set(year.toString(), { year: year.toString() });
    }

    selectedRegions.forEach((region) => {
      const regionData = data.results.find((entry) => entry.id === region.id);
      if (!regionData) return;

      regionData.values.forEach(({ year, val }) => {
        const yearStr = year.toString();
        if (yearMap.has(yearStr)) {
          yearMap.get(yearStr)[region.id] = val;
        }
      });
    });

    return Array.from(yearMap.values());
  }, [selectedRegions, data, minYear, maxYear]);

  const transformedBarData = useMemo(() => {
    if (!data || !data.results || minYear !== maxYear) return [];

    let dataEntry = { name: `${minYear}` };

    selectedRegions.forEach((region) => {
      const regionData = data.results.find((entry) => entry.id === region.id);
      const value =
        regionData?.values.find(({ year }) => year === minYear)?.val ?? 0;

      dataEntry[region.name] = value;
    });

    return [dataEntry];
  }, [selectedRegions, data, minYear, maxYear]);

  /*Liczy automatyczna wysokosc Chart*/
  const chartHeight = Math.max(window.innerHeight * 0.5, 250);

  const adjustedRanges = partiesRanges.map(({ start, end, color }) => ({
    start: start < minYear ? minYear : start,
    end: end < maxYear ? end : maxYear,
    color,
  }));

  const { minY, maxY } = useMemo(() => {
    if (!data) return { minY: 0, maxY: 100 };

    let allValues = data.results.flatMap((entry) =>
      selectedRegions.map((region) => entry[region.id] ?? 0)
    );

    let minVal = Math.min(...allValues);
    let maxVal = Math.max(...allValues);

    let buffer = (maxVal - minVal) * 0.1;
    minVal = Math.floor(minVal - buffer);
    maxVal = Math.ceil(maxVal + buffer);

    return { minY: Math.max(minVal, 0), maxY: maxVal };
  }, [data, selectedRegions]);

  const adjustedLeftMargin = () => {
    if (window.innerWidth < 640 && data.max_val.toString().length > 4) {
      const lengthDifference = data.max_val.toString().length - 4;
      return lengthDifference * 8;
    }
    return data.max_val.toString().length;
  };

  useEffect(() => {
    const handleRegionChange = (regions) => {
      setSelectedRegions(regions);
    };

    const unsubscribe = subscribe(handleRegionChange);
    resetRegions(regionLevel);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const updateInterval = () => {
      const width = window.innerWidth;
      if (width >= 1536) setInterval(0);
      else if (width >= 768) setInterval(1);
      else if (width < 400) setInterval(4);
      else setInterval(2);
    };

    updateInterval();
    window.addEventListener("resize", updateInterval);
    return () => window.removeEventListener("resize", updateInterval);
  }, []);
  return (
    <div className="h-auto w-full bg-white rounded-xl bg-[#f7f7f7] mt-[10%] md:mt-[2%]">
      <ResponsiveContainer width="100%" height={chartHeight} id="chart_bg">
        {minYear === maxYear ? (
          <BarChart
            data={transformedBarData}
            width={600}
            height={300}
            margin={{ top: 40, right: 15 }}
            overflow="visible"
          >
            <XAxis dataKey="name" tick={{ fontSize: 12 }} strokeWidth={2} />
            <YAxis
              tickFormatter={(value) =>
                unit === "zł"
                  ? value.toLocaleString("pl-PL", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) + " zł"
                  : `${value.toLocaleString("pl-PL", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 20,
                    })} ${unit}`
              }
              strokeWidth={2}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{
                backgroundColor: "#9CA3AF",
                borderRadius: "8px",
                border: "1px solid #121826",
                padding: "10px",
              }}
              labelStyle={{
                fontWeight: "bold",
                color: "#d32f2f",
              }}
              itemStyle={{
                color: "#121826",
              }}
              formatter={(value) => `${value} ${unit}`}
            />
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={1} />

            {selectedRegions.map((region, index) => (
              <Bar
                key={region.id}
                dataKey={region.name}
                fill={chartColors[index % chartColors.length]}
                name={region.name}
              />
            ))}
          </BarChart>
        ) : (
          <LineChart
            data={transformedLineData}
            width={600}
            height={300}
            margin={{ top: 40, left: adjustedLeftMargin() }}
            overflow="visible"
          >
            <XAxis
              dataKey="year"
              type="category"
              tick={{ fontSize: 12 }}
              strokeWidth={2}
              interval={interval}
            />
            <YAxis
              tickFormatter={(value) =>
                unit === "zł"
                  ? value.toLocaleString("pl-PL", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) + " zł"
                  : `${value.toLocaleString("pl-PL", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 20,
                    })} ${unit}`
              }
              strokeWidth={2}
              tickCount={6}
              tick={{ fontSize: 15 }}
              domain={[minY, maxY]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#9CA3AF",
                borderRadius: "8px",
                border: "1px solid #121826",
                padding: "10px",
              }}
              labelStyle={{
                fontWeight: "bold",
                color: "#d32f2f",
              }}
              itemStyle={{
                color: "#121826",
              }}
              formatter={(value) =>
                unit === "zł"
                  ? value.toLocaleString("pl-PL", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) + " zł"
                  : `${value.toLocaleString("pl-PL", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 20,
                    })} ${unit}`
              }
            />
            <CartesianGrid strokeDasharray="4 4" strokeOpacity={1} />
            {partiesColors
              ? adjustedRanges.map(({ start, end, color }, index) => {
                  return (
                    <ReferenceArea
                      key={index}
                      x1={start}
                      x2={end}
                      strokeOpacity={0}
                      fill={color}
                      fillOpacity={0.5}
                    />
                  );
                })
              : null}
            {selectedRegions.map((region, index) => (
              <Line
                key={region.id}
                dataKey={region.id}
                stroke={chartColors[index % chartColors.length]}
                strokeWidth={3}
                dot={{ r: 6 }}
                name={region.name}
                connectNulls={true}
              />
            ))}
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;
