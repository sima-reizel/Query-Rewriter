export const updateStatus = (element, msg, isError = false) => {
  element.textContent = msg;
  element.style.color = isError ? 'red' : 'green';
};

export const parseNegativeKeywords = (value) => {
  return value
    .split(/\s+/)
    .map(word => word.trim())
    .filter(Boolean);
};
