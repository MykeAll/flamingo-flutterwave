export function capitalizeFirstLetter(value: string): string {
  if (!value) return "";

  const trimmed = value.trimStart();

  if (!trimmed) return "";

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function capitalizeSentences(value: string): string {
  if (!value) return "";

  const trimmed = value.trimStart();

  if (!trimmed) return "";

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
