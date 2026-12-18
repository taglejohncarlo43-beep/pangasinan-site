// composables/useHeritage.ts
export interface HeritageSite {
  id: string
  name: string
  town: string
  category: string
  blurb: string
  hue: number
  image: string
}

const sites: HeritageSite[] = [
  {
    id: 'hundred-islands',
    name: 'Hundred Islands',
    town: 'Alaminos',
    category: 'Island',
    blurb:
      'A scatter of 124 limestone islets you can island-hop in a day. Governor, Quezon and Children’s Island have the easiest landings.',
    hue: 190,
    image: '/images/hundred-islands.jpg',
  },
  {
    id: 'cape-bolinao-lighthouse',
    name: 'Cape Bolinao Lighthouse',
    town: 'Bolinao',
    category: 'Lighthouse',
    blurb:
      'A 19th-century tower on the northwest tip, with a sweeping view of the South China Sea.',
    hue: 210,
    image: '/images/cape-bolinao-lighthouse.jpg',
  },
  {
    id: 'balungao-hot-spring',
    name: 'Balungao Hot Spring',
    town: 'Balungao',
    category: 'Hot spring',
    blurb:
      'Geothermal pools set in the foothills near the Agno River. Go early, when the water is hottest and the crowd is thin.',
    hue: 20,
    image: '/images/balungao-hot-spring.jpg',
  },
]

export const useHeritage = () => sites