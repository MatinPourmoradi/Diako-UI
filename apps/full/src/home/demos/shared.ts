/** Columns of the busy-hours heatmap. */
export const HOURS = ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];

export const pad = (value: number) => String(value).padStart(2, "0");
const today = new Date();
/** This month as "YYYY-MM", so the calendar opens where the visitor is. */
export const MONTH = `${today.getFullYear()}-${pad(today.getMonth() + 1)}`;
