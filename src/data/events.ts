import { photos, type Photo } from './photos';

export type SchoolEvent = {
  date: string; // ISO, used for sorting and machine-readable dates
  title: string;
  summary: string;
  body?: string;
  photo?: Photo;
};

// Sorted newest first. Add a new object at the top when there is news to post.
// NOTE: the title and wording of the November entry are placeholders derived
// from the photographs. Confirm the event with the school before launch.
export const events: SchoolEvent[] = [
  {
    date: '2026-11-29',
    title: 'A day out of the classroom',
    summary:
      'Assembly under the trees, games on the field and a session at the pool. Learners spent the day outdoors.',
    body:
      'The morning started with assembly in the compound, then the classes moved onto the field for games. A group went to the pool in the afternoon with staff. Photographs from the day have been added to the gallery.',
    photo: photos.cheering1,
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export const dateParts = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  return {
    day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase(),
    year: String(d.getFullYear()),
  };
};
