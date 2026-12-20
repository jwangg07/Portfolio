import Arrow from '@/components/shared/Arrow'
import type { PortfolioProject } from '@/features/portfolio/types'

export default function ProjectLinks({ project }: { project: PortfolioProject }) {
  const links = [
    { label: 'Live demo', href: project.projectUrl },
    { label: 'GitHub', href: project.githubUrl },
    { label: 'Devpost', href: project.devpostUrl },
  ]

  return (
    <div className="project-links">
      {links.map(({ label, href }) => href && (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} for ${project.title} (opens in a new tab)`}
        >
          {label} <Arrow direction="up-right" />
        </a>
      ))}
    </div>
  )
}
