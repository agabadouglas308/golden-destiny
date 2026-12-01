// Every fact on the site that could go out of date lives here.
// Change it once, and it changes in the header, footer and every page.

export const site = {
  name: 'Golden Destiny Nursery & Primary Schools',
  shortName: 'Golden Destiny',
  motto: 'We shall reach the shore',
  tagline: 'Nursery and primary education, day and boarding.',
  poBox: 'P.O. Box 12000',
  country: 'Uganda',
  // The pin the school supplied, in Nsaggu, Entebbe.
  location: {
    lat: 0.2235879236290815,
    lng: 32.488117284591155,
    area: 'Nsaggu',
    town: 'Entebbe',
    label: 'Nsaggu, Entebbe, Uganda',
  },
  emis: '539568',
  phones: ['0756 127 781', '0776 933 444', '0777 201 625', '0708 619 218'],
  whatsapp: '256756127781',
};

const coords = `${site.location.lat},${site.location.lng}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${coords}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;

// Keyless Google Maps embed. The pin is the school gate.
export const mapEmbedUrl = `https://maps.google.com/maps?q=${coords}&hl=en&z=17&output=embed`;

export const telHref = (phone: string) => `tel:+256${phone.replace(/\D/g, '').replace(/^0/, '')}`;

export const waHref = (message = 'Hello Golden Destiny, I would like to ask about admissions.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/nursery', label: 'Nursery' },
  { href: '/primary', label: 'Primary' },
  { href: '/news', label: 'News & Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];
