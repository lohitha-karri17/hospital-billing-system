export const getFromStorage = (key, defaultValue = []) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const setToStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};