// Money pages get the quote checklist, city cross-links and mid-page call/WhatsApp bands.
export const isMoneyPath = (path: string): boolean =>
  /^\/(car-parking-shades(-[a-z-]+)?|cantilever-car-parking-shades|tensile-structures(-[a-z]+)?)$/.test(path);

export const CITY_LINK_LIST: { key: string; name: string }[] = [
  { key: 'karachi', name: 'Karachi' },
  { key: 'rawalpindi', name: 'Rawalpindi' },
  { key: 'faisalabad', name: 'Faisalabad' },
  { key: 'multan', name: 'Multan' },
  { key: 'peshawar', name: 'Peshawar' },
  { key: 'sialkot', name: 'Sialkot' },
  { key: 'lahore', name: 'Lahore' },
  { key: 'islamabad', name: 'Islamabad' },
];
