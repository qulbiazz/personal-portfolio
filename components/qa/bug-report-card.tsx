'use client'

import type { BugReportItem } from '@/lib/qa-data'
import { Bug, AlertTriangle, CheckCircle2, FileText } from 'lucide-react'

const severityStyles: Record<BugReportItem['severity'], string> = {
  Critical: 'bg-rose-600/15 text-rose-700 dark:text-rose-400 border-rose-500/30',
  High: 'bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30',
  Medium: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30',
  Low: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
}

const statusStyles: Record<BugReportItem['status'], string> = {
  Open: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25',
  'Needs Investigation':
    'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25',
  Resolved:
    'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25',
}

export function BugReportCard({
  bug,
  language = 'en',
}: {
  bug: BugReportItem
  language?: 'en' | 'id'
}) {
  const labels =
    language === 'id'
      ? {
          module: 'Modul',
          severity: 'Severity',
          priority: 'Priority',
          steps: 'Langkah Reproduksi',
          expected: 'Hasil yang Diharapkan',
          actual: 'Hasil Aktual',
          evidence: 'Bukti / Referensi',
        }
      : {
          module: 'Module',
          severity: 'Severity',
          priority: 'Priority',
          steps: 'Steps to Reproduce',
          expected: 'Expected Result',
          actual: 'Actual Result',
          evidence: 'Evidence',
        }

  return (
    <article className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-md">
              <Bug className="w-3.5 h-3.5" />
              {bug.bugId}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${statusStyles[bug.status]}`}
            >
              {bug.status === 'Resolved' ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <AlertTriangle className="w-3 h-3" />
              )}
              {bug.status}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-foreground leading-snug pt-1">
            {bug.title}
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span
            className={`px-2.5 py-1 rounded-lg border font-semibold ${severityStyles[bug.severity]}`}
          >
            {labels.severity}: {bug.severity}
          </span>
          <span className="px-2.5 py-1 rounded-lg border border-border bg-muted/60 text-foreground font-semibold">
            {labels.priority}: {bug.priority}
          </span>
        </div>
      </div>

      <div className="text-xs sm:text-sm text-muted-foreground bg-muted/40 border border-border/70 rounded-xl px-3.5 py-2.5">
        <span className="font-semibold text-foreground">{labels.module}: </span>
        {bug.module}
      </div>

      <div className="space-y-2">
        <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {labels.steps}
        </h5>
        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed pl-1">
          {bug.stepsToReproduce.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20">
          <h5 className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
            {labels.expected}
          </h5>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            {bug.expectedResult}
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-rose-500/[0.04] border border-rose-500/20">
          <h5 className="text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 mb-1">
            {labels.actual}
          </h5>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            {bug.actualResult}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 text-xs text-muted-foreground pt-1 border-t border-border/60">
        <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-semibold text-foreground">{labels.evidence}: </span>
          <span className="font-mono text-[11px] sm:text-xs break-all">{bug.evidence}</span>
        </p>
      </div>
    </article>
  )
}
