// ADD A PROJECT: copy one block below, paste it at the end of the list and edit it.
//   status:   'completed' | 'progress' | 'concept'
//   image:    put the screenshot in public/Images/ (800 x 500 px) and use '/Images/your-file.png'
//   url:      the live link (or '#' until you have one)
//   featured: true = also shown on the home page (the first 3 featured ones)
export type Project = {
  name: string;
  description: string;
  tech: string[];
  status: 'completed' | 'progress' | 'concept';
  url: string;
  image: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Church Website',
    description: 'A website that introduces the church, shares its activities and helps visitors connect.',
    tech: ['Tailwind', 'TypeScript'],
    status: 'completed',
    url: 'https://bnbm.vercel.app',
    image: '/Images/church-beloved.png',
    featured: true,
  },
  {
    name: 'Motion Boys',
    description: '	An e-commerce store for sneakers, clothing and accessories.',
    tech: ['Next.js', 'Tailwind', 'TypeScript'],
    status: 'progress',
    url: 'https://motionboys.vercel.app',
    
    image: '/Images/store-motionboys.png',
    featured: true,
  },
  {
    name: 'Websetly',
    description: 'A web design agency offering website development, redesign and optimization.',
    tech: ['Astro', 'Css', 'TypeScript'],
    status: 'completed',
    url: 'https://websetly.pages.dev',
    image: '/Images/websetly.png',
    featured: true,
  },
  {
    name: 'Mashinc Realty',
    description: 'A real estate agency offering property listings, market insights, and agent connections.',
    tech: ['HTML', 'Css', 'JavaScript'],
    status: 'progress',
    url: 'https://mashinc-1.pages.dev/',
    image: '/Images/mashinc.png',
    featured: true,
  },
];
