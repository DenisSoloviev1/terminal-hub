/**
 * Форматирует разницу между переданным и текущим временем в читаемый вид
 * @param targetTime - время для сравнения
 * @returns разница в формате "дни часы минуты" или "часы минуты" или "минуты"
 */
export function getTimeDifference(targetTime: number | undefined): string {
  if (!targetTime) return 'неизвестно';

  const now = new Date();
  const diffMs = targetTime - now.getTime();
  const diffMinutes = Math.floor(Math.abs(diffMs) / (1000 * 60));

  const diffDays = Math.floor(diffMinutes / (60 * 24));
  const diffHours = Math.floor((diffMinutes % (60 * 24)) / 60);
  const remainingMinutes = diffMinutes % 60;

  const parts: string[] = [];

  if (diffDays > 0) {
    parts.push(`${diffDays}д.`);
  }

  if (diffHours > 0) {
    parts.push(`${diffHours}ч.`);
  }

  if (remainingMinutes > 0 || parts.length === 0) {
    parts.push(`${remainingMinutes}мин.`);
  }

  return parts.join(' ') + ' назад';
}
