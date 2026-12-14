const getThresholds = (minValue, maxValue, numColors) => {
  const step = (maxValue - minValue) / numColors;
  const useDecimals = maxValue <= 5;

  return Array.from({ length: numColors + 1 }, (_, i) => {
    const value = minValue + i * step;
    if (i === 0) return minValue;
    return useDecimals ? parseFloat(value.toFixed(2)) : Math.round(value);
  });
};

const getColorForValue = (value, thresholds, colors) => {
  if (value === null) {
    return "#D3D3D3"; // Szary kolor dla braku danych
  }

  for (let i = 0; i < thresholds.length - 1; i++) {
    if (value >= thresholds[i] && value < thresholds[i + 1]) {
      return colors[i];
    }
  }
  return colors[colors.length - 1];
};

export { getThresholds, getColorForValue };
