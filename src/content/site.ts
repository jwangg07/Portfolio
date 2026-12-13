export const siteContent = {
  metadata: {
    title: 'Jerry Wang · Full-stack developer',
    description: 'Jerry Wang is a full-stack developer and UBC computer science student. Explore his projects, experience and an interactive falling-block game.',
  },
  header: {
    brand: 'Jerry Wang',
    homeLabel: 'Jerry Wang home',
    navigationLabel: 'Main navigation',
    navigation: [
      { label: 'About', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    name: 'Jerry Wang',
    role: 'Full-stack developer',
    school: 'CS at UBC',
    resumeHref: 'https://drive.google.com/file/d/17rfqfPy_jljDpgBJo4ilXSdHvvtDOYHp/view?usp=drive_link',
  },
  about: {
    description: 'Hi, I’m Jerry! I’m a second-year computer science student at the University of British Columbia.',
    interests: 'I like automating everyday tasks and experimenting with AI. Right now I’m building',
    project: ', a Gmail client that turns your inbox into a pixel-art post office.',
    hobbies: 'When I’m away from my desk, I’m usually playing volleyball or badminton. When I’m back, it’s Tetris or Minesweeper.',
  },
  contact: {
    heading: 'Let’s get in touch',
    description: 'Have a project in mind or just want to say hi? Send me a message.',
  },
  buildMode: {
    title: 'Build Mode',
    ariaLabel: 'Falling block game board',
    touchControls: [
      { action: 'left', label: '←', ariaLabel: 'Move left' },
      { action: 'right', label: '→', ariaLabel: 'Move right' },
      { action: 'rotate', label: '↻', ariaLabel: 'Rotate' },
      { action: 'down', label: '↓', ariaLabel: 'Soft drop' },
      { action: 'drop', label: 'Drop', ariaLabel: 'Hard drop' },
    ],
  },
  footer: {
    copyright: '© 2026 Jerry Wang',
    socialLinks: [
      { label: 'GitHub', href: 'https://github.com/jwangg07', display: 'github.com/jwangg07' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jwangg07', display: 'linkedin.com/in/jwangg07' },
      { label: 'Email', href: 'mailto:wangjerry1007@gmail.com', display: 'wangjerry1007@gmail.com' },
    ],
  },
} as const
