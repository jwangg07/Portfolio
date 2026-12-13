import type { PortfolioProject } from '../features/portfolio/types'
import { projectImages } from './project-images'

// imageSrc: public path (e.g. /projects/demo.webp) or full image URL.
// previewVideo: optional silent 16:9 loop. The gallery always opens imageSrc.
// githubUrl and devpostUrl: buttons below the description; empty means no button.
// projectUrl: public demo link. Leave empty for unpublished builds.
export const projects: PortfolioProject[] = [
  {
    title: 'Mini Mailroom',
    date: 'November 2026 – Present',
    description: 'A pixel-art Gmail client. Sign in with Google, page through your inbox, read messages and compose email from a tiny mailroom.',
    stack: 'React, TypeScript, Python, FastAPI, Gmail API, AWS Lambda, DynamoDB',
    imageSrc: projectImages.minimailroom,
    previewVideo: '/projects/optimized/motion/minimailroom.5561c0ae4502.mp4',
    previewMotion: 'letter',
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
    previewVideo: '/projects/optimized/motion/mailbuds.273ae6a87064.mp4',
    previewMotion: 'route',
    imageAlt: 'MailBuds app preview',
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
    previewVideo: '/projects/optimized/motion/oboxle.a48e8b7f1b18.mp4',
    imageAlt: 'Oboxle showing two players boxing in a split-screen match',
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
    previewVideo: '/projects/optimized/motion/findr.ffe3b8682417.mp4',
    imageAlt: 'Findr event discovery platform preview',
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
    previewVideo: '/projects/optimized/motion/ubcschedules.8c31fe41c3ab.mp4',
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
    previewVideo: '/projects/optimized/motion/notetakingapp.67d637b24fc4.mp4',
    imageAlt: 'Note taking app preview',
    githubUrl: 'https://github.com/jwangg07/note-taking-app',
    devpostUrl: '',
    projectUrl: ''
  },
]
