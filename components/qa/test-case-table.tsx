'use client'

import type { TestCaseRow, TestCaseStatus } from '@/lib/qa-data'
import { CheckCircle2, XCircle, Clock, ShieldCheck } from 'lucide-react'

function StatusBadge({ status }: { status: TestCaseStatus }) {
  const config: Record<
    TestCaseStatus,
    { classes: string; icon: React.ReactNode }
  > = {
    Passed: {
      classes:
        'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    Failed: {
      classes:
        'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    'Verified (Black Box)': {
      classes:
        'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25',
      icon: <ShieldCheck className="w-3.5 h-3.5 shrink-0" />,
    },
    'Planned (TODO)': {
      classes:
        'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
  }

  const current = config[status]

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${current.classes}`}
    >
      {current.icon}
      <span>{status}</span>
    </span>
  )
}

export function TestCaseTable({
  testCases,
  language = 'en',
}: {
  testCases: TestCaseRow[]
  language?: 'en' | 'id'
}) {
  const headers =
    language === 'id'
      ? [
          'Test Case ID',
          'Skenario',
          'Langkah Pengujian',
          'Hasil yang Diharapkan',
          'Hasil Aktual',
          'Status',
        ]
      : [
          'Test Case ID',
          'Scenario',
          'Test Steps',
          'Expected Result',
          'Actual Result',
          'Status',
        ]

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
      <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/60">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3.5 font-semibold text-foreground text-xs uppercase tracking-wider whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {testCases.map((tc) => (
            <tr
              key={tc.id}
              className="align-top hover:bg-muted/30 transition-colors"
            >
              <td className="px-4 py-4 font-mono text-xs font-semibold text-primary whitespace-nowrap">
                {tc.id}
              </td>
              <td className="px-4 py-4 font-medium text-foreground min-w-[170px]">
                {tc.scenario}
                {tc.notes && (
                  <p className="mt-1.5 text-[11px] font-normal text-muted-foreground leading-relaxed">
                    {tc.notes}
                  </p>
                )}
              </td>
              <td className="px-4 py-4 text-muted-foreground min-w-[220px]">
                <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                  {tc.testSteps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </td>
              <td className="px-4 py-4 text-muted-foreground min-w-[190px] leading-relaxed">
                {tc.expectedResult}
              </td>
              <td className="px-4 py-4 text-foreground/90 min-w-[200px] leading-relaxed">
                {tc.actualResult}
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={tc.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
