import popmapImg from '../assets/projects/PopMap.png'
import gititImg from '../assets/projects/Customer.png'
import tap3dImg from '../assets/projects/Tap3D.png'

export const projects = [
  {
    id: 'popmap',
    title: 'PopMap',
    subtitle: 'Event Mapping Platform',
    description:
      'A full-stack SaaS platform that lets event organizers create interactive digital maps for festivals and events. Organizers can place vendors, stages, and attractions, then share the live map instantly via QR code.',
    longDescription:
      'Built independently from idea to deployed MVP. Features include real-time marker management, JWT authentication, role-based admin panel, collaborator access system, and mobile-first public viewer.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Google Maps API', 'JWT', 'REST API'],
    links: {
      live: 'https://pop-map-frontend.onrender.com/',
      github: 'https://github.com/ASorogin/pop-map-backend',
    },
    image: popmapImg,
    featured: true,
    color: '#1A6BCC',
  },
  {
    id: 'project-2',
    title: 'Customer Deploy Page',
    subtitle: 'Frontend Project',
    description:
      'Customer Project — a polished frontend project showcasing modern React patterns, clean UI, and smooth interactions.',
    longDescription: '',
    tags: ['React.js', 'CSS', 'JavaScript'],
    links: {
      live: 'https://gitit-kabiri.vercel.app/',
      github: 'https://github.com/ASorogin/gitit-landing-page',
    },
    image: gititImg,
    featured: false,
    color: '#0F7B6C',
    comingSoon: false,
  },
  {
    id: 'project-3',
    title: 'Tap3D Deploy Page',
    subtitle: 'Frontend Project',
    description:
      'Tap3D — another frontend project highlighting creative UI/UX, component architecture, and responsive design.',
    longDescription: '',
    tags: ['React.js', 'CSS', 'JavaScript'],
    links: {
      live: 'https://tap3d.co.il/',
      github: 'https://github.com/ASorogin/tech-landing-rtl',
    },
    image: tap3dImg,
    featured: false,
    color: '#7B3FBF',
    comingSoon: false,
  },
]