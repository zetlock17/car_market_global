const API_URL = import.meta.env.VITE_API_URL || "http://car-market-global.ru";

export const getAssetUrl = (assetName: string): string => {
  // Check if the assetName already contains the base URL
  if (assetName.startsWith('http://') || assetName.startsWith('https://')) {
    return assetName;
  }
  
  // Check if the assetName already has a leading slash
  if (assetName.startsWith('/')) {
    return `${API_URL}${assetName}`;
  }

  return `${API_URL}/assets/${assetName}`;
};
