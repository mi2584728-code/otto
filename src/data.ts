export type Car = {
  id: string
  name: string
  trim: string
  year: number
  price: number
  photo: string
  range: number
  zeroTo100: number
  seats: number
  boot: number
  body: string
  use: string[]
  scores: { range: number; comfort: number; performance: number; tech: number }
  why: string
}

export const CARS: Car[] = [
  {
    id: 'audi-gt',
    name: 'Audi RS e-tron GT',
    trim: 'quattro · carbon roof',
    year: 2024,
    price: 118400,
    photo: 'cars/audi-gt.jpg',
    range: 598,
    zeroTo100: 3.3,
    seats: 4,
    boot: 405,
    body: 'Sportback',
    use: ['fun', 'trips'],
    scores: { range: 82, comfort: 78, performance: 96, tech: 84 },
    why: 'The most exciting car here that still swallows a weekend bag.',
  },
  {
    id: 'mercedes-eqe',
    name: 'Mercedes-AMG EQE 43',
    trim: '4MATIC · premium package',
    year: 2023,
    price: 96200,
    photo: 'cars/mercedes-eqe.jpg',
    range: 533,
    zeroTo100: 4.2,
    seats: 5,
    boot: 430,
    body: 'Sedan',
    use: ['commute', 'trips', 'family'],
    scores: { range: 74, comfort: 94, performance: 82, tech: 92 },
    why: 'Quietest cabin in the set, and the back seat adults actually fit in.',
  },
  {
    id: 'porsche-taycan',
    name: 'Porsche Taycan 4S',
    trim: 'Performance battery plus',
    year: 2024,
    price: 124900,
    photo: 'cars/porsche-taycan.jpg',
    range: 512,
    zeroTo100: 3.9,
    seats: 4,
    boot: 366,
    body: 'Sedan',
    use: ['fun'],
    scores: { range: 68, comfort: 74, performance: 98, tech: 80 },
    why: 'Still the benchmark for a car that feels alive at 60 km/h.',
  },
  {
    id: 'polestar-2',
    name: 'Polestar 2 Long Range',
    trim: 'Dual motor · pilot pack',
    year: 2023,
    price: 48500,
    photo: 'cars/polestar-2.jpg',
    range: 551,
    zeroTo100: 4.5,
    seats: 5,
    boot: 405,
    body: 'Fastback',
    use: ['commute', 'trips', 'family'],
    scores: { range: 84, comfort: 72, performance: 76, tech: 78 },
    why: 'Best range per euro in the set, and it does not feel like a compromise.',
  },
  {
    id: 'bmw-i4',
    name: 'BMW i4 M50',
    trim: 'xDrive · M sport pro',
    year: 2023,
    price: 67900,
    photo: 'cars/bmw-i4.jpg',
    range: 511,
    zeroTo100: 3.9,
    seats: 5,
    boot: 470,
    body: 'Sportback',
    use: ['commute', 'fun', 'family'],
    scores: { range: 72, comfort: 80, performance: 90, tech: 82 },
    why: 'A family hatchback with a 3.9-second party trick.',
  },
]

export const CREDITS = [
  { car: 'Audi RS e-tron GT', author: 'Nimda01', license: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Audi_RS_e-tron_GT_quattro_(front_view).jpg' },
  { car: 'Mercedes-AMG EQE', author: 'Alexander Migl', license: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Mercedes-AMG_EQE_43_(V295)_1X7A6059.jpg' },
  { car: 'Porsche Taycan', author: 'S5A-0043', license: 'CC BY 4.0', href: 'https://commons.wikimedia.org/wiki/Category:Porsche_Taycan' },
  { car: 'Polestar 2', author: 'S5A-0043', license: 'CC BY 4.0', href: 'https://commons.wikimedia.org/wiki/Category:Polestar_2' },
  { car: 'BMW i4', author: 'Alexander Migl', license: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:BMW_i4_1X7A0308.jpg' },
]

export const euro = (n: number) => '€' + n.toLocaleString('en-US')
export const monthly = (price: number) => '€' + Math.round((price * 1.06) / 48).toLocaleString('en-US')
