export function isPast(value: string) {
  return new Date(value).getTime() < Date.now();
}

export function daysBetween(start: string, end: string) {
  const diff = new Date(end).getTime() - new Date(start).getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
