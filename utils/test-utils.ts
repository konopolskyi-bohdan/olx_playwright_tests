export const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const getRandomEmail = (prefix = "autotest"): string => {
  const timestamp = Date.now();
  const suffix = getRandomNumber(1000, 9999);
  return `${prefix}+${timestamp}${suffix}@example.com`;
};

export const normalizeText = (value: string): string => {
  return value.trim().replace(/\s+/g, " ");
};
