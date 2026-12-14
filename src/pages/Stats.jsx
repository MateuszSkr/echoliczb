import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { getThresholds } from "../utils/colors";
import { resetRegions } from "../store/regions";
import { TiArrowUp } from "react-icons/ti";
import { inflate } from "pako";
import MapComponent from "../components/map/Maps";
import ChartComponent from "../components/charts/Charts";
import RangeSlider from "../components/ui/Slider";
import DropdownMenu from "../components/ui/Menu";
import Footer from "../components/layout/Footer";
import Switch from "../components/ui/Switch";
import PartiesLegend from "../components/charts/PartiesLegend";
import ChartLegend from "../components/charts/ChartLegend";
import RegionButtons from "../components/map/RegionButtons";
import Legend from "../components/map/Legend";
import RegionDetails from "../components/map/RegionDetails";
import Header from "../components/layout/Header";
import { getDataURL } from "../constants/constantData";

const Stats = () => {
  const { regionType } = useParams();
  const allowedRegions = ["polska", "wojewodztwa", "powiaty"];

  if (!allowedRegions.includes(regionType)) {
    return (
      <div>
        <h1>404 - Nie znaleziono</h1>
        <p>Podana strona nie istnieje.</p>
      </div>
    );
  }
  const isReset = useRef(false);

  const regionToNuts = { polska: "00", wojewodztwa: "02", powiaty: "05" };
  const regionLevel = regionToNuts[regionType];

  const [data, setData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [year, setYear] = useState(null);
  const [thresholds, setThresholds] = useState(null);
  const [switchParties, setSwitchParties] = useState(false);
  const [topicId, setTopicId] = useState(`${regionLevel}a010101`);
  const [unit, setUnit] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  const handleError = (message) => {
    setErrorMessage(message);
    setTimeout(() => setErrorMessage(null), 2000);
  };

  useEffect(() => {
    setFilteredData(null);
    resetRegions(regionLevel);
    setTopicId(`${regionLevel}a010101`);
  }, [regionType]);

  //Wypełnia mape nowymi danymi
  useEffect(() => {
    if (data && year) {
      // Filtrowanie danych według aktualnego roku
      const filteredData = data.results.map((region) => {
        const valueObj = region.values.find((v) => v.year === year + "");
        return {
          id: region.id,
          name: region.name,
          value: valueObj ? valueObj.val : null, // Jeśli brak danych dla danego roku → null
        };
      });
      setFilteredData(filteredData);
    }
  }, [data, year]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          getDataURL({
            regionLevel: regionLevel,
            regionType: regionType,
            topicId: topicId,
          })
        );
        if (!response.ok) {
          if (response.status === 404) {
            handleError("Brak danych");
            return;
          }
          handleError("Błąd");
          return;
        }
        const compressedData = await response.arrayBuffer();
        const decompressedData = inflate(new Uint8Array(compressedData), {
          to: "string",
        });
        const jsonData = JSON.parse(decompressedData);
        if (!isReset.current) {
          setData({});
          setYear(null);
          setThresholds(null);
          isReset.current = true;
        }

        setData(jsonData);
        setYear(jsonData.years.split("-")[1]);
        setThresholds(
          getThresholds(jsonData.min_val, jsonData.max_val, 5)
        );
        if (jsonData.measureUnitId !== "-") {
          setUnit(jsonData.measureUnitId);
        } else {
          setUnit("");
        }
      } catch {
        handleError("Błąd");
        return;
      }
    };
    isReset.current = false;
    fetchData();
  }, [topicId]);

  //podczas przyblizania i oddalania mapy scrollem zapobiega scrollowaniu strony
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // ⬅️ Uruchamiamy raz po zamontowaniu

  if (!data || !year) {
    return <p>Ładowanie danych...</p>;
  }

  return (
    <>
      <Header />
      <main className="h-[80%] w-full">
        <div className={`mb-[3.5%] mt-[5%] h-[12.5%] w-full`}>
          <RegionButtons regionType={regionType} />
        </div>
        <div
          className={`w-[90%] sm:w-[70%] lg:w-[60%] ml-[5%] sm:ml-[15%] lg:ml-[20%] flex flex-col items-center
        transition-opacity duration-500 ease-in-out ${
          errorMessage ? "opacity-100" : "opacity-0"
        }`}
        >
          <p className="text-xs min-h-[16px]">{errorMessage}</p>
          <TiArrowUp className="!text-[#D32F2F]" />
        </div>
        <DropdownMenu
          handleSetPath={(categoryId) => setTopicId(categoryId)}
          regionType={regionType}
          description={data.opis}
          errorMessage={errorMessage}
          topicID={data.id.slice(2, data.id.length - 6)}
          regionLevel={regionLevel}
          callError={() => handleError("Błąd")}
        />
        {regionType !== "polska" && filteredData ? (
          <>
            <Legend thresholds={thresholds} unit={unit} />
            {data.id.slice(0, 2) === regionLevel ? (
              <MapComponent
                mapData={filteredData}
                thresholds={thresholds}
                regionType={regionType}
                unit={unit}
              />
            ) : null}
            <RangeSlider handleSetYear={setYear} data={data} />
          </>
        ) : null}
        {isMobile && regionType !== "polska" ? (
          <RegionDetails
            mapData={filteredData}
            regionType={regionType}
            thresholds={thresholds}
            unit={unit}
          />
        ) : null}

        <div className="w-[90%] sm:w-[70%] lg:w-[60%] ml-[5%] sm:ml-[15%] lg:ml-[20%]">
          <ChartLegend unit={unit} regionType={regionType} />
          <ChartComponent
            data={data}
            minYear={data.years.split("-")[0]}
            maxYear={data.years.split("-")[1]}
            partiesColors={switchParties}
            regionLevel={regionLevel}
            unit={unit}
          />
        </div>
        <div className="flex items-center justify-between w-[90%] sm:w-[70%] lg:w-[60%] ml-[5%] sm:ml-[15%] lg:ml-[20%] mt-[10%] border-2 rounded-2xl p-2">
          <div>Partie polityczne</div>
          <Switch
            isOn={switchParties}
            onToggle={() => setSwitchParties(!switchParties)}
          />
        </div>
        {switchParties ? (
          <PartiesLegend
            minYear={+data.years.split("-")[0]}
            maxYear={+data.years.split("-")[1]}
          />
        ) : null}
        <Footer />
      </main>
    </>
  );
};

export default Stats;
