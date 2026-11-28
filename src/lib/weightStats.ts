import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../config';

// Derives the numbers on /fremgang from the same CSV the chart reads, at build
// time, so the stat cards and the text can't drift from the data.

const CSV_PATH = fileURLToPath(new URL('../../public/data/weight-data.csv', import.meta.url));
const DAY_MS = 24 * 60 * 60 * 1000;

export interface Measurement {
  date: Date;
  kg: number;
}

function parseCsv(text: string): Measurement[] {
  return text
    .split(/\r?\n/)
    .slice(1) // header: Dato;Vekt
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [dato, vekt] = line.split(';');
      const [dd, mm, yyyy] = (dato ?? '').split('.').map(Number);
      return { date: new Date(Date.UTC(yyyy!, mm! - 1, dd!)), kg: parseFloat((vekt ?? '').replace(',', '.')) };
    })
    .filter(m => !Number.isNaN(m.kg) && !Number.isNaN(m.date.getTime()))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export function getWeightStats() {
  const data = parseCsv(readFileSync(CSV_PATH, 'utf-8'));
  if (data.length === 0) throw new Error(`No measurements in ${CSV_PATH}`);

  const latest = data[data.length - 1]!;
  const lowest = data.reduce((min, m) => (m.kg < min.kg ? m : min));
  const startDate = new Date(`${siteConfig.startDate}T00:00:00Z`);
  const startWeight = siteConfig.startWeight;

  const months =
    (latest.date.getUTCFullYear() - startDate.getUTCFullYear()) * 12 +
    (latest.date.getUTCMonth() - startDate.getUTCMonth());
  const weeks = (latest.date.getTime() - startDate.getTime()) / (7 * DAY_MS);
  const totalLoss = round1(startWeight - latest.kg);

  return {
    startWeight,
    startDate,
    current: latest,
    lowest,
    totalLoss,
    months,
    years: Math.floor(months / 12),
    kgPerWeek: weeks > 0 ? totalLoss / weeks : 0,
  };
}

/** Norwegian number formatting: 98.6 → "98,6". */
export const formatKg = (n: number, decimals = 1) =>
  n.toLocaleString('nb-NO', { minimumFractionDigits: 0, maximumFractionDigits: decimals });

export const formatMonthYear = (d: Date) =>
  d.toLocaleDateString('nb-NO', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) =>
  d.toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
