const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

/* يحوّل أرقام أي نص معروض إلى الأرقام العربية (مع الفاصلة العشرية العربية) */
export function toArabicDigits(value: string | number) {
  return String(value)
    .replace(/(\d)\.(\d)/g, "$1٫$2")
    .replace(/\d/g, (digit) => arabicDigits[Number(digit)]);
}
