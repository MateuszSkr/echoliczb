import { defaultRegionChart } from "../constants/constantData";

const selectedRegions = [];
const listeners = [];

// Dodanie regionu (ID + nazwa)
export const addRegion = (regionId, regionName) => {
  if (selectedRegions.length >= 10) {
    return;
  }

  if (!selectedRegions.some((region) => region.id === regionId)) {
    selectedRegions.push({ id: regionId, name: regionName });
    notifyListeners();
  }
};

//reset regionow do domyslnej wartosci
export const resetRegions = (regionLevel) => {
  clearRegions();
  addRegion(
    defaultRegionChart[regionLevel].id,
    defaultRegionChart[regionLevel].name
  );
};

// Usunięcie regionu z listy
export const removeRegion = (regionId) => {
  const index = selectedRegions.findIndex((region) => region.id === regionId);
  if (index !== -1) {
    selectedRegions.splice(index, 1);
    notifyListeners();
  }
};

// Pobranie aktualnej listy regionów
export const getSelectedRegions = () => {
  return [...selectedRegions]; // Kopia, by uniknąć mutacji
};

// Czyszczenie wszystkich wybranych regionów
const clearRegions = () => {
  selectedRegions.length = 0;
  notifyListeners();
};

// 🔥 Funkcje nasłuchujące zmiany 🔥
export const subscribe = (callback) => {
  listeners.push(callback);
  return () => unsubscribe(callback);
};

const unsubscribe = (callback) => {
  const index = listeners.indexOf(callback);
  if (index !== -1) {
    listeners.splice(index, 1);
  }
};

const notifyListeners = () => {
  listeners.forEach((callback) => callback([...selectedRegions]));
};
