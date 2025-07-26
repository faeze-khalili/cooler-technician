export const updateInstallCount = (technicianId) => {
  const today = new Date().toISOString().slice(0, 10); // "2025-07-24"
  const key = `installCount-${technicianId}`;

  const raw = localStorage.getItem(key);
  let data = raw ? JSON.parse(raw) : { date: today, count: 0 };

  if (data.date !== today) {
    data = { date: today, count: 0 }; // reset for new day
  }

  data.count += 1;

  localStorage.setItem(key, JSON.stringify({ ...data }));
};

export const getInstallCount = (technicianId) => {
  const today = new Date().toISOString().slice(0, 10);
  const key = `installCount-${technicianId}`;

  const raw = localStorage.getItem(key);
  if (!raw) return 0;

  const data = JSON.parse(raw);
  if (data.date !== today) return 0;

  return data.count;
};
