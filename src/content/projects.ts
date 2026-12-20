import type { PortfolioProject } from '../features/portfolio/types'
import { projectGalleries } from './project-galleries'
import { projectImages } from './project-images'

// imageSrc: public path (e.g. /projects/demo.webp) or full image URL.
// previewVideo: optional silent 16:9 demo played once on hover.
// gallery: optional ordered slides. Without it, the viewer opens imageSrc.
// githubUrl and devpostUrl: buttons below the description; empty means no button.
// projectUrl: public demo link. Leave empty for unpublished builds.
export const projects: PortfolioProject[] = [
  {
    title: 'Mini Mailroom',
    date: 'November 2026 – Present',
    description: 'A pixel-art Gmail client. Sign in with Google, page through your inbox, read messages and compose email from a tiny mailroom.',
    stack: 'React, TypeScript, Python, FastAPI, Gmail API, AWS Lambda, DynamoDB',
    imageSrc: projectImages.minimailroom,
    imageAlt: 'Pixel-art mailroom at night with a mail carrier and a robot sorting letters',
    githubUrl: 'https://github.com/jwangg07/Mini-Mailroom',
    devpostUrl: '',
    projectUrl: ''
  },
  {
    title: 'MailBuds',
    date: 'November 2026',
    description: 'Turns voice and text updates from friends into a shared AI-generated newspaper. Explore stories on a 3D globe or get them by email.',
    stack: 'React, TypeScript, Three.js, Python, FastAPI, Supabase, Gemini, Resend',
    imageSrc: projectImages.mailbuds,
    previewVideo: '/projects/optimized/motion/mailbuds.1f9989564596.mp4',
    gallery: projectGalleries.mailbuds,
    imageAlt: 'Friends on the MailBuds globe',
    githubUrl: 'https://github.com/isabelleezhan/mailbuds',
    devpostUrl: 'https://devpost.com/software/mailbuds',
    projectUrl: 'https://whydidmyfriendsleaveme.vercel.app/'
  },
  {
    title: 'Oboxle',
    date: 'October 2026',
    description: 'A real-time boxing game in the browser. Your webcam tracks your movements so you can spar with another player.',
    stack: 'React, TypeScript, Node.js, Express, Gemini, MongoDB',
    imageSrc: projectImages.oboxle,
    previewVideo: '/projects/optimized/motion/oboxle.b499220d6788.mp4',
    gallery: projectGalleries.oboxle,
    imageAlt: 'Oboxle multiplayer boxing match with a webcam view of the player',
    githubUrl: 'https://github.com/jwangg07/StormHacks2026',
    devpostUrl: 'https://devpost.com/software/oboxle',
    projectUrl: ''
  },
  {
    title: 'Findr',
    date: 'September 2026',
    description: 'Helps students find nearby events and explore what’s happening around campus.',
    stack: 'Next.js, Supabase, Gemini',
    imageSrc: projectImages.findr,
    previewVideo: '/projects/optimized/motion/findr.28765fa1969e.mp4',
    gallery: projectGalleries.findr,
    imageAlt: 'Findr showing featured events at UBC',
    githubUrl: 'https://github.com/br-iscool/hellohacks2026',
    devpostUrl: 'https://devpost.com/software/findr-ebl63c',
    projectUrl: ''
  },
  {
    title: 'UBCSchedules',
    date: 'July–August 2026',
    description: 'Generates every possible weekly timetable for your chosen UBC courses so you can compare schedules before registering.',
    stack: 'React, JavaScript, Node.js, Express, Resend',
    imageSrc: projectImages.ubcschedules,
    imageAlt: 'UBC Schedules example calendar preview',
    githubUrl: 'https://github.com/jwangg07/UBCSchedules',
    devpostUrl: '',
    projectUrl: 'https://ubcschedules.vercel.app/'
  },
  {
    title: 'Personal Note Taking App',
    date: 'January 2026 – April 2026',
    description: 'A desktop app for sticky notes. Notes stay on your device, so they’re private and available offline.',
    stack: 'Java, Swing, JUnit',
    imageSrc: projectImages.notetakingapp,
    imageAlt: 'Note taking app preview',
    githubUrl: 'https://github.com/jwangg07/note-taking-app',
    devpostUrl: '',
    projectUrl: ''
  },
]
