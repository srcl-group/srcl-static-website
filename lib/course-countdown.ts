/** Use an explicit timestamp so every visitor counts down to the same instant. */
export function getCourseCountdown(startsAt: string, now: number) {
  const start = Date.parse(startsAt);
  if (!Number.isFinite(start)) return null;

  const totalSeconds = Math.max(0, Math.ceil((start - now) / 1000));
  return {
    totalSeconds,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}
