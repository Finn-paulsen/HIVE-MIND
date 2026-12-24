const CATEGORY_LABELS = {
  airport: 'Flughafen',
  rail: 'Bahn',
  bank: 'Bank',
  energy: 'Energie',
  datacenter: 'Rechenzentrum',
  power: 'Kraftwerk',
  water: 'Wasserwerk',
  hospital: 'Krankenhaus',
  police: 'Polizei',
  military: 'Militär',
  government: 'Behörde',
  fire: 'Feuerwehr',
  port: 'Hafen',
  school: 'Schule',
  university: 'Universität',
  metro: 'U-Bahn',
  bridge: 'Brücke',
  cityhall: 'Rathaus',
  control: 'Leitstelle',
};

export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] || category || 'Sonstiges';
}
