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
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    greeting: 'Hi, I’m Jerry Wang',
    headline: 'I fit blocks together.',
    description: 'I’m a full-stack developer studying computer science at UBC. I like automating everyday tasks and experimenting with AI.',
    resumeHref: 'https://drive.google.com/file/d/17rfqfPy_jljDpgBJo4ilXSdHvvtDOYHp/view?usp=drive_link',
  },
  about: {
    description: 'I’m in my second year at the University of British Columbia. Most of my projects start with something I do every day, like sorting email or fitting classes into a weekly schedule.',
    hobbies: 'Away from the keyboard, you’ll find me on a volleyball or badminton court. Back at my desk, it’s usually Tetris or Minesweeper.',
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
