export const badWords: string[] = [
  // Arabic vulgarities
  "قحبة", "قوادة", "قواد", "شرموطة", "شرمولة", "كس", "نيك", "زامل", "عاهرة", "ولد القحبة", "بن القحبة", "وسخ", "كلب", "حيوان", "حمار", "تفو", "مكوي", "معفن", "محوي", "زملة", "ترمة", "ترمتك", "بوترمة", "كركر", "اخنا", "تاخنا",

  // Latin/Franco/Arabizi variations
  "9a7ba", "9a7eba", "9a7eba", "9ahba", "9ehba", "qahba", "kahba", "k7ba", "kz", "kss", "kouss", "nik", "niyyek", "nikek", "nikk", "n1k", "zamel", "zml", "zmlt", "zmlaa", "charmouta", "chermouta", "chermou9a", "chermo9a", "3ahira", "3ahra", "3a7ra", "htchoun", "7tchoun", "7atchoun", "mokoua", "klb", "7mar", "hmar", "weld l9a7ba", "bn l9a7ba", "bn qahba", "bn kahba", "bn 9a7ba", "bn chermouta",

  // With leetspeak and slight obfuscations
  "n!k", "n1k", "n*kk", "z@m3l", "z@m@l", "k0ss", "k*ss", "kz*", "sh3rmoTa", "shrmuTa", "7mar", "7m@r", "3@hira", "3a7ira", "9@7ba", "k@hba", "k7ba", "kl@b", "m0k", "mok", "mak",

  // Additional slurs and insults
  "khanz", "fkrek", "fkrk", "krk", "krek", "trmtek", "trmtk", "zbi", "zabi", "tbon", "tboun", "9lawi", "l9lawi", "l9laoui", "9laoui", "akhna", "takhna", "ms3ouda", "bikhil", "3abla", "7amqa", "7maq", "bouzebal", "na3ja"
];

export function containsBadWords(text: string): { found: boolean; words: string[] } {
  const normalizedText = text.toLowerCase();
  const foundWords = badWords.filter(word => 
    normalizedText.includes(word.toLowerCase())
  );
  
  return {
    found: foundWords.length > 0,
    words: foundWords
  };
}