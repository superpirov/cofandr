const NBSP = "\u00A0";
const SHORT_WORD = /^[а-яё]{1,2}$/i;

/**
 * Русская типографика: одно- и двухбуквенные слова (предлоги, союзы, частицы)
 * приклеиваются к следующему слову, тире — к предыдущему, чтобы не висеть
 * в конце/начале строки.
 */
export function typo(text: string): string {
  const words = text.split(" ");
  let out = "";

  words.forEach((word, index) => {
    out += word;
    if (index < words.length - 1) {
      out += SHORT_WORD.test(word) ? NBSP : " ";
    }
  });

  return out.replace(/\s+([—–])\s+/g, `${NBSP}$1 `);
}
