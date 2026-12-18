'use client'

import {
  Binary,
  Box,
  Braces,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  Plug,
  Server,
  Sparkles,
  Table2,
  Terminal,
} from 'lucide-react'

interface SkillIconProps {
  name: string
}

export function SkillIcon({ name }: SkillIconProps) {
  switch (name) {
    case 'PHP':
      return <Braces className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <text
            x="12.5"
            y="17.5"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            fill="#1A1A1A"
          >
            JS
          </text>
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <text
            x="12.5"
            y="17.5"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      )
    case 'Python':
      return <Terminal className="w-3.5 h-3.5 text-sky-400 shrink-0" />
    case 'Dart':
      return <Code2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.5" fill="none">
            <ellipse cx="12" cy="12" rx="9.8" ry="3.9" />
            <ellipse cx="12" cy="12" rx="9.8" ry="3.9" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.8" ry="3.9" transform="rotate(120 12 12)" />
          </g>
        </svg>
      )
    case 'Next.js':
      return <Layers className="w-3.5 h-3.5 text-foreground shrink-0" />
    case 'Tailwind CSS':
      return <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
    case 'Flutter':
      return <Layers className="w-3.5 h-3.5 text-sky-400 shrink-0" />

    case 'Laravel':
      return <Server className="w-3.5 h-3.5 text-red-400 shrink-0" />
    case 'Node.js':
      return <Server className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
    case 'FastAPI':
      return <Plug className="w-3.5 h-3.5 text-teal-400 shrink-0" />
    case 'REST API':
      return <Network className="w-3.5 h-3.5 text-primary shrink-0" />

    case 'MySQL':
      return <Database className="w-3.5 h-3.5 text-amber-400 shrink-0" />
    case 'PostgreSQL':
      return <Database className="w-3.5 h-3.5 text-blue-400 shrink-0" />

    case 'Scikit-learn':
      return <Cpu className="w-3.5 h-3.5 text-orange-400 shrink-0" />
    case 'OpenCV':
      return <Eye className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
    case 'Pandas':
      return <Table2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
    case 'NumPy':
      return <Binary className="w-3.5 h-3.5 text-sky-400 shrink-0" />
    case 'Feature Extraction':
      return <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
    case 'Classification Algorithms':
      return <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />

    case 'Playwright':
      return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
    case 'Postman':
      return <Plug className="w-3.5 h-3.5 text-orange-400 shrink-0" />
    case 'Git':
    case 'GitHub':
      return <GitBranch className="w-3.5 h-3.5 text-foreground shrink-0" />
    case 'Docker':
      return <Box className="w-3.5 h-3.5 text-blue-400 shrink-0" />

    default:
      return <Code2 className="w-3.5 h-3.5 text-primary shrink-0" />
  }
}
