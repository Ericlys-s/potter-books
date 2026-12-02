// Extrai o ano de publicação de releaseDate (ex.: "Jun 26, 1997").
// Retorna o ano como texto ou null se não for possível identificar.
export function getPublicationYear(releaseDate) {
  if (!releaseDate) return null;

  const dateText = String(releaseDate);
  const yearMatch = dateText.match(/\b(1[0-9]{3}|20[0-9]{2})\b/);
  if (yearMatch) return yearMatch[0];

  const date = new Date(releaseDate);
  return Number.isNaN(date.getTime()) ? null : String(date.getFullYear());
}
