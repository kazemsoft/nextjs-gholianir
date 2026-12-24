const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const HALF_SPACE = '\u200c';

export interface CleanOptions {
  persianDigits: boolean;
}

/** Normalises Persian text that was typed or exported with Arabic characters. */
export function cleanPersianText(text: string, { persianDigits }: CleanOptions): string {
  let result = text
    .replace(/[\u064a\u0649]/g, '\u06cc') // Arabic yeh, alef maksura
    .replace(/\u0643/g, '\u06a9') // Arabic kaf
    .replace(/[ \t]+/g, ' ')
    .replace(/ +([.،؛:!؟])/g, '$1')
    // Verb prefix: "می خوانم"
    .replace(/(^|\s)(ن?می) (?=[آ-ی])/g, `$1$2${HALF_SPACE}`)
    // Plural ending: "کتاب ها"
    .replace(/([آ-ی]) (ها(?:ی|یی|یم|یت|یش)?)(?=[\s.،؛:!؟]|$)/g, `$1${HALF_SPACE}$2`);

  if (persianDigits) {
    result = result
      .replace(/[0-9]/g, (digit) => PERSIAN_DIGITS[Number(digit)])
      .replace(/[٠-٩]/g, (digit) => PERSIAN_DIGITS[ARABIC_DIGITS.indexOf(digit)]);
  }

  return result;
}
