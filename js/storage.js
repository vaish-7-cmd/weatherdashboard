const STORAGE_KEY = 'weatherPreferences';

export function saveCity(city) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ city }));
}

export function loadCity() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data).city : null;
}