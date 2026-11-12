import type { Country } from "@/lib/types";

export const countries: Country[] = [
  { code: "JP", name: { en: "Japan", ar: "اليابان" }, continent: "asia" },
  { code: "IT", name: { en: "Italy", ar: "إيطاليا" }, continent: "europe" },
  { code: "TR", name: { en: "Türkiye", ar: "تركيا" }, continent: "asia" },
  { code: "ID", name: { en: "Indonesia", ar: "إندونيسيا" }, continent: "asia" },
  { code: "MA", name: { en: "Morocco", ar: "المغرب" }, continent: "africa" },
  { code: "EG", name: { en: "Egypt", ar: "مصر" }, continent: "africa" },
  { code: "IS", name: { en: "Iceland", ar: "آيسلندا" }, continent: "europe" },
  { code: "CH", name: { en: "Switzerland", ar: "سويسرا" }, continent: "europe" },
  { code: "TZ", name: { en: "Tanzania", ar: "تنزانيا" }, continent: "africa" },
  { code: "AR", name: { en: "Argentina", ar: "الأرجنتين" }, continent: "south-america" },
  { code: "GR", name: { en: "Greece", ar: "اليونان" }, continent: "europe" },
  { code: "ES", name: { en: "Spain", ar: "إسبانيا" }, continent: "europe" },
  { code: "HR", name: { en: "Croatia", ar: "كرواتيا" }, continent: "europe" },
  { code: "SA", name: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" }, continent: "asia" },
  { code: "FO", name: { en: "Faroe Islands", ar: "جزر فارو" }, continent: "europe" },
  { code: "NO", name: { en: "Norway", ar: "النرويج" }, continent: "europe" },
  { code: "PT", name: { en: "Portugal", ar: "البرتغال" }, continent: "europe" },
  { code: "LA", name: { en: "Laos", ar: "لاوس" }, continent: "asia" },
];

const byCode = new Map(countries.map((c) => [c.code, c]));

export function getCountry(code: string): Country {
  const country = byCode.get(code);
  if (!country) throw new Error(`Unknown country code: ${code}`);
  return country;
}
