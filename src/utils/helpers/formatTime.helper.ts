import {
  differenceInHours,
  formatDistanceToNow,
  isValid,
} from 'date-fns';

// Use the site's publication day and yyyy/MM/dd on both Vercel and the client.
const publicationDate = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function formatSmartDate(
  dateInput: string | Date | undefined | null
): string {
  if (!dateInput) return 'N/A';

  const date = new Date(dateInput);

  if (!isValid(date)) return 'Invalid date';

  const hoursAgo = differenceInHours(new Date(), date);

  if (hoursAgo < 1) {
    return formatDistanceToNow(date, { addSuffix: true });
  } else if (hoursAgo < 24) {
    return `${hoursAgo}h ago`;
  } else {
    return publicationDate.format(date);
  }
}
