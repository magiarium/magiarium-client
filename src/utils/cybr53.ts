/**
 * cybr53ハッシュ化関数
 *
 * ※主にID自体に意味を持たせる必要がなく、UIDであることを担保したい場合のみに利用(再帰処理などでkeyやidを動的に生成する際など)
 *
 * @param str ハッシュ化対象テキスト
 * @param seed シード値(デフォルトは0)
 * @returns 最大53ビットの整数値
 */
export const cyrb53 = (str: string, seed = 0): number => {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;

  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);

    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }

  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);

  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);

  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
};
