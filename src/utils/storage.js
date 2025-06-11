// utils/storage.js

export const setItemWithExpiry = (key, value, ttl) => {
  const now = Date.now();
  const item = {
    value,
    expiry: now + ttl, // مثلا 5 دقیقه = 5 * 60 * 1000
  };
  localStorage.setItem(key, JSON.stringify(item));
};

export const getItemWithExpiry = (key) => {
  const itemStr = localStorage.getItem(key);
  if (!itemStr) return null;

  try {
    const item = JSON.parse(itemStr);
    if (Date.now() > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return item.value;
  } catch (e) {
    return null;
  }
};
