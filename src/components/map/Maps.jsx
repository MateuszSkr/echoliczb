import { useState, useEffect, useRef, useCallback } from "react";
import { getColorForValue } from "../../utils/colors";
import { addRegion } from "../../store/regions";
import { rangesColors } from "../../constants/constantData";
import { GoPlus } from "react-icons/go";
import { LuMinus } from "react-icons/lu";
import RegionDetails from "./RegionDetails";
import { memo } from "react";

const MapComponent = ({ thresholds, mapData, regionType, unit }) => {
  const [svgLoaded, setSvgLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth >= 1024);

  const svgRef = useRef(null);
  const zoomRef = useRef(1);
  const positionRef = useRef({ x: 0, y: 0 });
  const isPanningRef = useRef(false);
  const startCoordsRef = useRef({ x: 0, y: 0 });
  const initialDistanceRef = useRef(null);

  /* Funkcje dotyczące tooltip z danymi */
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    name: "",
    value: null,
  });

  const handleMouseEnter = useCallback((event, name, value) => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    setTooltip({
      visible: true,
      x: event.clientX,
      y: event.clientY + scrollY + 10, // Dodajemy przesunięcie strony
      name,
      value,
    });
  }, []);

  const handleMouseMoveTooltip = useCallback((event) => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    setTooltip((prev) => ({
      ...prev,
      x: event.clientX,
      y: event.clientY + scrollY + 10, // Dodajemy przesunięcie strony
    }));
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTooltip({ visible: false, x: 0, y: 0, name: "", value: null });
  }, []);

  /* Koniec funkcji dotyczących tooltip z danymi */

  // Zoomowanie i przesuwanie
  const handleZoom = useCallback((event) => {
    zoomRef.current *= event.deltaY > 0 ? 0.9 : 1.1;
    updateTransform();
  }, []);

  // Inicjuje przesuwanie mapy
  const handleMouseDown = useCallback((event) => {
    isPanningRef.current = true;
    startCoordsRef.current = {
      x: event.clientX - positionRef.current.x,
      y: event.clientY - positionRef.current.y,
    };
  }, []);

  // Przesuwa mapę
  const handleMouseMove = useCallback((event) => {
    if (!isPanningRef.current) return;
    positionRef.current = {
      x: event.clientX - startCoordsRef.current.x,
      y: event.clientY - startCoordsRef.current.y,
    };
    updateTransform();
  }, []);

  const handleMouseUp = useCallback(() => {
    isPanningRef.current = false;
  }, []);

  const updateTransform = useCallback(() => {
    if (svgRef.current) {
      svgRef.current.style.transform = `scale(${zoomRef.current}) translate(${positionRef.current.x}px, ${positionRef.current.y}px)`;
    }
  }, []);

  // Podczas przybliżania i oddalania mapy scrollem zapobiega scrollowaniu strony
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth >= 1024);

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // ⬅️ Uruchamiamy raz po zamontowaniu

  useEffect(() => {
    const svgContainer = svgRef.current;
    if (!svgContainer) return;

    const handleTouchMovePrevent = (event) => event.preventDefault();
    svgContainer.addEventListener("touchmove", handleTouchMovePrevent, {
      passive: false,
    });

    return () => {
      svgContainer.removeEventListener("touchmove", handleTouchMovePrevent);
    };
  }, []);

  // Obsługa eventu "wheel" na `svgContainer`
  useEffect(() => {
    const svgContainer = svgRef.current;
    if (!svgContainer) return;

    const handleWheel = (event) => event.preventDefault();
    svgContainer.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      svgContainer.removeEventListener("wheel", handleWheel);
    };
  }, [svgRef.current]);

  // Wypełnianie mapy kolorami oraz dodawanie eventów
  useEffect(() => {
    if (mapData.length > 0 && svgLoaded) {
      mapData.forEach(({ id, value, name }) => {
        const region = document.getElementById(id);
        if (region) {
          region.style.fill = getColorForValue(value, thresholds, rangesColors);
          region.addEventListener("mouseenter", (event) =>
            handleMouseEnter(event, name, value)
          );
          region.addEventListener("mousemove", handleMouseMoveTooltip);
          region.addEventListener("mouseleave", handleMouseLeave);
          region.addEventListener("click", () => addRegion(id, name));
        }
      });
    }
  }, [
    mapData,
    svgLoaded,
    handleMouseEnter,
    handleMouseMoveTooltip,
    handleMouseLeave,
  ]); // Dodajemy zależności

  // Pobranie mapy SVG i wstawienie do komponentu
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/static/${regionType}.svg`)
      .then((res) => res.text())
      .then((data) => {
        const parser = new DOMParser();
        const svgElement = parser.parseFromString(
          data,
          "image/svg+xml"
        ).documentElement;
        if (svgRef.current) {
          svgRef.current.appendChild(svgElement);
        }
        setSvgLoaded(true); // 🔥 Ustawiamy, że SVG jest już wczytane
      })
      .catch(() => console.error("Błąd pobierania Mapy"));
  }, [regionType]);

  // Dotyk - przesuwanie
  const handleTouchStart = useCallback((event) => {
    if (event.touches.length === 1) {
      // Jedno palec = panning
      isPanningRef.current = true;
      startCoordsRef.current = {
        x: event.touches[0].clientX - positionRef.current.x,
        y: event.touches[0].clientY - positionRef.current.y,
      };
    }
  }, []);

  const handleTouchMove = useCallback(
    (event) => {
      if (isPanningRef.current && event.touches.length === 1) {
        event.preventDefault();
        positionRef.current = {
          x: event.touches[0].clientX - startCoordsRef.current.x,
          y: event.touches[0].clientY - startCoordsRef.current.y,
        };
        updateTransform();
      }
    },
    [updateTransform]
  );

  const handleTouchEnd = useCallback(() => {
    isPanningRef.current = false;
  }, []);

  const getDistance = (touches) => {
    const [a, b] = touches;
    return Math.sqrt(
      (a.clientX - b.clientX) ** 2 + (a.clientY - b.clientY) ** 2
    );
  };

  const handlePinchStart = useCallback((event) => {
    if (event.touches.length === 2) {
      initialDistanceRef.current = getDistance(event.touches);
    }
  }, []);

  const handlePinchMove = useCallback(
    (event) => {
      if (event.touches.length === 2 && initialDistanceRef.current) {
        const newDistance = getDistance(event.touches);
        const scaleChange = newDistance / initialDistanceRef.current;
        zoomRef.current *= scaleChange;
        initialDistanceRef.current = newDistance;
        updateTransform();
      }
    },
    [updateTransform]
  );

  const handleZoomIn = useCallback(() => {
    zoomRef.current *= 1.1;
    updateTransform();
  }, [updateTransform]);

  const handleZoomOut = useCallback(() => {
    zoomRef.current *= 0.9;
    updateTransform();
  }, [updateTransform]);
  return (
    <div className="flex flex-col items-center h-auto xxs:min-h-[400px]">
      {tooltip.visible && (
        <div
          style={{
            position: "absolute",
            top: tooltip.y,
            left: tooltip.x,
            background: "rgba(0, 0, 0, 0.7)",
            color: "white",
            padding: "5px 10px",
            borderRadius: "5px",
            pointerEvents: "none",
            zIndex: 1000,
          }}
        >
          <strong>{tooltip.name}</strong>
          <br />
          {unit === "zł"
            ? tooltip.value.toLocaleString("pl-PL", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })
            : tooltip.value.toLocaleString("pl-PL", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 20,
              })}{" "}
          {unit}
        </div>
      )}
      <div className="flex flex-row items-center overflow-hidden mt-[10%] md:mt-[5%] w-[90%] sm:w-[70%] lg:w-[60%]">
        <div
          className="overflow-hidden lg:w-[70%]"
          onWheel={handleZoom}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={(e) => {
            handleTouchStart(e);
            handlePinchStart(e);
          }}
          onTouchMove={(e) => {
            handleTouchMove(e);
            handlePinchMove(e);
          }}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={{ cursor: isPanningRef.current ? "grabbing" : "grab" }}
        >
          <div ref={svgRef} />
        </div>
        <div className="flex flex-col justify-end py-2 lg:mr-[15px] !min-w-[34px]">
          <div className="border-2 rounded-xl h-[70px] overflow-hidden">
            <button
              className="h-[50%] w-full !border-b-2 flex justify-center items-center transition-colors duration-500 hover:cursor-pointer hover:bg-[#d32f2f]"
              onClick={handleZoomIn}
            >
              <GoPlus />
            </button>
            <button
              className="h-[50%] w-full flex justify-center items-center transition-colors duration-500 hover:cursor-pointer hover:bg-[#d32f2f]"
              onClick={handleZoomOut}
            >
              <LuMinus />
            </button>
          </div>
        </div>

        {isMobile ? (
          <RegionDetails
            mapData={mapData}
            regionType={regionType}
            thresholds={thresholds}
            unit={unit}
          />
        ) : null}
      </div>
    </div>
  );
};

export default memo(MapComponent);
