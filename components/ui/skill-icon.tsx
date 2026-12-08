'use client'

import {
  ArrowLeftRight,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Eye,
  FileText,
  Layers,
  LayoutTemplate,
  Lightbulb,
  ListChecks,
  MonitorSmartphone,
  MousePointerClick,
  Plug,
  RotateCcw,
  Route,
  Workflow,
} from 'lucide-react'

interface SkillIconProps {
  name: string
}

export function SkillIcon({ name }: SkillIconProps) {
  switch (name) {
    // Frontend Development
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path fill="#E34F26" d="M3 2h18l-1.64 18.4L12 22.5l-7.36-2.1L3 2z" />
          <path fill="#EF652A" d="M12 3.5v17.4l5.95-1.7L19.35 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.65l-.23-2.55H12V5.6H5.75l.65 7.45H12v-2.45zm0 6.3l-2.8-.75-.18-2H6.55l.33 3.85L12 19.4v-2.5z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.45h3.05l-.29 3.1-2.76.75v2.5l5.12-1.4.68-7.4H12zm0-5v2.45h5.82l.21-2.45H12z"
          />
        </svg>
      )

    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path fill="#1572B6" d="M3 2h18l-1.64 18.4L12 22.5l-7.36-2.1L3 2z" />
          <path fill="#33A9DC" d="M12 3.5v17.4l5.95-1.7L19.35 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.85l.2 2.45H12v-2.45zm0-5H6l.22 2.45H12V5.6zm0 11.3l-2.8-.75-.18-2H6.55l.33 3.85L12 19.4v-2.5z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.45h3.05l-.29 3.1-2.76.75v2.5l5.12-1.4.85-9.85H12v2.45h3.4l-.22 2.45H12z"
          />
        </svg>
      )

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <text
            x="12.5"
            y="18"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            fill="#1A1A1A"
          >
            JS
          </text>
        </svg>
      )

    case 'ReactJS':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.45" fill="none">
            <ellipse cx="12" cy="12" rx="9.8" ry="3.9" />
            <ellipse cx="12" cy="12" rx="9.8" ry="3.9" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.8" ry="3.9" transform="rotate(120 12 12)" />
          </g>
        </svg>
      )

    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="currentColor" className="text-foreground" />
          <path
            d="M8.5 16.5V8.2l7.9 9.9M15.5 8v5.4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            className="text-background"
          />
        </svg>
      )

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"
          />
        </svg>
      )

    case 'Git and GitHub':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-foreground" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.025a9.28 9.28 0 0 1 2.5-.337c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.338 4.687-4.563 4.937.363.313.675.913.675 1.85 0 1.338-.012 2.413-.012 2.75 0 .263.187.575.687.475A9.996 9.996 0 0 0 22 12c0-5.525-4.475-10-10-10z"
          />
        </svg>
      )

    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 2h3.5v6.67H8.5a3.33 3.33 0 0 1 0-6.67z" />
          <path fill="#FF7262" d="M12 2h3.5a3.33 3.33 0 1 1 0 6.67H12V2z" />
          <path fill="#A259FF" d="M8.5 8.67H12v6.66H8.5a3.33 3.33 0 1 1 0-6.66z" />
          <circle cx="15.33" cy="12" r="3.33" fill="#1ABCFE" />
          <path fill="#0ACF83" d="M8.5 15.33H12v3.34a3.33 3.33 0 1 1-3.5-3.34z" />
        </svg>
      )

    case 'Responsive Web Design':
      return <MonitorSmartphone className="w-3.5 h-3.5 shrink-0 text-sky-400" aria-hidden="true" />

    case 'REST API Integration':
      return <Plug className="w-3.5 h-3.5 shrink-0 text-emerald-400" aria-hidden="true" />

    // Quality Assurance
    case 'Playwright':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            fill="#2EAD33"
            d="M3 5.5C3 4.4 4.2 3.7 5.5 4c2.8.7 5.7.5 7.9-.4 1-.4 2.1.4 2 1.5l-.4 5.3c-.2 3.4-2.8 6.2-6.2 6.5C5.5 17.2 3 14.6 3 11.3V5.5z"
          />
          <path
            fill="#D65348"
            d="M10.4 9.5c0-1.1 1.2-1.8 2.4-1.4 2.4.8 5 .8 7.3 0 1.1-.4 2.2.4 2.1 1.6l-.4 4.8c-.2 3.3-2.9 5.9-6.2 6-3.1.1-5.6-2.4-5.4-5.5l.2-5.5z"
          />
          <circle cx="14.2" cy="13.2" r="1" fill="#FFFFFF" />
          <circle cx="18.3" cy="13.2" r="1" fill="#FFFFFF" />
          <path d="M14.3 16.3c1 .9 2.9.9 3.9 0" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>
      )

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <text
            x="12.5"
            y="18"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      )

    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path
            fill="#FFFFFF"
            d="M15.8 8.2l-5.7 3.1 2.2 1.4-2.1 3.1 1.2 1 3-3.2 1.4 2.1L15.8 8.2z"
          />
          <circle cx="16.2" cy="7.8" r="1.1" fill="#FFFFFF" />
        </svg>
      )

    case 'Manual Testing':
      return <ClipboardCheck className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />

    case 'Functional Testing':
      return <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-500" aria-hidden="true" />

    case 'Test Scenario Design':
      return <Workflow className="w-3.5 h-3.5 shrink-0 text-sky-400" aria-hidden="true" />

    case 'Test Case Design':
      return <ListChecks className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />

    case 'Positive and Negative Testing':
      return <ArrowLeftRight className="w-3.5 h-3.5 shrink-0 text-amber-500" aria-hidden="true" />

    case 'Regression Testing':
      return <RotateCcw className="w-3.5 h-3.5 shrink-0 text-sky-400" aria-hidden="true" />

    case 'Bug Reporting':
      return <Bug className="w-3.5 h-3.5 shrink-0 text-rose-500" aria-hidden="true" />

    case 'Test Documentation':
      return <FileText className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />

    // UI/UX Design
    case 'Design Thinking':
      return <Lightbulb className="w-3.5 h-3.5 shrink-0 text-amber-400" aria-hidden="true" />

    case 'Wireframing':
      return <LayoutTemplate className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />

    case 'Interactive Prototyping':
      return <MousePointerClick className="w-3.5 h-3.5 shrink-0 text-violet-400" aria-hidden="true" />

    case 'User Flow Mapping':
      return <Route className="w-3.5 h-3.5 shrink-0 text-sky-400" aria-hidden="true" />

    case 'Design System':
      return <Layers className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />

    case 'Usability Evaluation':
      return <Eye className="w-3.5 h-3.5 shrink-0 text-emerald-400" aria-hidden="true" />

    default:
      return <Code2 className="w-3.5 h-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
  }
}
