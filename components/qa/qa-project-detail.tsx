'use client'

import Link from 'next/link'
import type { QAProject } from '@/lib/qa-data'
import { TestCaseTable } from './test-case-table'
import { BugReportCard } from './bug-report-card'
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Code2,
  Terminal,
  FileCheck2,
  FolderGit2,
  Globe,
  Layers,
} from 'lucide-react'

function SectionHeading({
  number,
  title,
}: {
  number: string
  title: string
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-lg">
        {number}
      </span>
      <h2 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
        {title}
      </h2>
    </div>
  )
}

export function QAProjectDetail({
  project,
  language = 'en',
  siblingProjects = [],
}: {
  project: QAProject
  language?: 'en' | 'id'
  siblingProjects?: QAProject[]
}) {
  const labels =
    language === 'id'
      ? {
          back: 'Kembali ke Proyek Unggulan',
          repo: 'Buka Repositori GitHub',
          target: 'Target Aplikasi',
          placeholderNotice:
            'Placeholder Terdokumentasi (TODO): Proyek ini belum memiliki file koleksi Postman atau log eksekusi yang dijalankan. Seluruh skenario di bawah merupakan template rencana uji jujur tanpa hasil uji fiktif.',
          s1: '1. Ringkasan Proyek (Project Overview)',
          s2: '2. Tujuan Pengujian (Testing Objectives)',
          s3: '3. Aplikasi yang Diuji (Application Under Test)',
          s4: '4. Ruang Lingkup Pengujian (Testing Scope)',
          inScope: 'Dalam Cakupan (In-Scope)',
          outScope: 'Di Luar Cakupan (Out-of-Scope)',
          s5: '5. Lingkungan Pengujian (Test Environment)',
          s6: '6. Skenario Pengujian (Test Scenarios)',
          s7: '7. Tabel Test Case (Test Cases)',
          s8: '8. Hasil Eksekusi Pengujian (Test Execution Results)',
          executedAt: 'Waktu Eksekusi',
          command: 'Metode / Perintah',
          browserMatrix: 'Matriks Hasil Lintas Browser',
          apiMatrix: 'Rencana Cakupan Endpoint & Validasi HTTP',
          notes: 'Catatan Analisis',
          s9: '9. Laporan Bug (Bug Reports)',
          noBugs:
            'Tidak ada laporan bug yang tercatat pada proyek ini (placeholder menunggu eksekusi aktual).',
          s10: '10. Ringkasan & Rekomendasi (Test Summary)',
          conclusion: 'Kesimpulan',
          recommendations: 'Rekomendasi Tindak Lanjut',
          codeTitle: 'Implementasi Otomasi Pengujian',
          evidenceTitle: 'Tangkapan Layar & Bukti Pengujian',
          otherCases: 'Studi Kasus QA Lainnya',
        }
      : {
          back: 'Back to Featured Projects',
          repo: 'View GitHub Repository',
          target: 'Target URL',
          placeholderNotice:
            'Documented Placeholder (TODO): No executed Postman collection or Newman report exists for this project yet. The structure below outlines planned API test coverage without fabricating results.',
          s1: 'Project Overview',
          s2: 'Testing Objectives',
          s3: 'Application Under Test',
          s4: 'Testing Scope',
          inScope: 'In Scope',
          outScope: 'Out of Scope',
          s5: 'Test Environment',
          s6: 'Test Scenarios',
          s7: 'Test Cases',
          s8: 'Test Execution Results',
          executedAt: 'Executed At',
          command: 'Execution Method / Command',
          browserMatrix: 'Cross-Browser Execution Matrix',
          apiMatrix: 'Planned HTTP Methods & Validation Scope',
          notes: 'Analytical Notes',
          s9: 'Bug Reports',
          noBugs:
            'No bug reports recorded for this project yet (pending actual execution).',
          s10: 'Test Summary',
          conclusion: 'Conclusion',
          recommendations: 'Recommendations',
          codeTitle: 'Automated Test Implementation',
          evidenceTitle: 'Screenshots & Execution Evidence',
          otherCases: 'Other QA Case Studies',
        }

  const statToneClasses = {
    neutral: 'border-border bg-card text-foreground',
    success: 'border-emerald-500/25 bg-emerald-500/[0.05] text-emerald-700 dark:text-emerald-400',
    danger: 'border-rose-500/25 bg-rose-500/[0.05] text-rose-700 dark:text-rose-400',
    warning: 'border-amber-500/25 bg-amber-500/[0.05] text-amber-700 dark:text-amber-400',
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-12">
      {/* Top navigation & Header */}
      <div className="space-y-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{labels.back}</span>
        </Link>

        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
              {project.order}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-foreground border border-border">
              {project.category}
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                project.isPlaceholder
                  ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25'
                  : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
              }`}
            >
              {project.statusBadge}
            </span>
          </div>

          <div className="space-y-2.5">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight"
              style={{ fontFamily: 'var(--font-instrument-serif)', fontWeight: 400 }}
            >
              {project.title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Tools & Action Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border/60">
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted/70 text-foreground/90 border border-border"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-xs sm:text-sm font-semibold hover:opacity-85 transition-opacity"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>{labels.repo}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.targetUrl && (
                <a
                  href={project.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm font-semibold hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>{labels.target}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {project.isPlaceholder && (
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-800 dark:text-amber-300">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{labels.placeholderNotice}</p>
            </div>
          )}
        </div>
      </div>

      {/* 01. Project Overview */}
      <section>
        <SectionHeading number="01" title={labels.s1} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {project.overview}
        </div>
      </section>

      {/* 02. Testing Objectives */}
      <section>
        <SectionHeading number="02" title={labels.s2} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <ul className="space-y-3 text-sm text-foreground/90">
            {project.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-3 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03. Application Under Test & 05. Test Environment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section>
          <SectionHeading number="03" title={labels.s3} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3 h-full">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Layers className="w-4 h-4" />
              <span>{project.applicationUnderTest.type}</span>
            </div>
            <h3 className="text-base font-bold text-foreground">
              {project.applicationUnderTest.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.applicationUnderTest.description}
            </p>
            <p className="text-xs font-mono text-muted-foreground break-all pt-2 border-t border-border/60">
              {project.applicationUnderTest.urlOrRepo}
            </p>
          </div>
        </section>

        <section>
          <SectionHeading number="05" title={labels.s5} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 h-full">
            <dl className="divide-y divide-border text-xs sm:text-sm">
              {project.testEnvironment.map((env) => (
                <div
                  key={env.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:justify-between gap-1"
                >
                  <dt className="font-semibold text-muted-foreground">{env.label}</dt>
                  <dd className="font-mono text-foreground sm:text-right break-all">
                    {env.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      {/* 04. Testing Scope */}
      <section>
        <SectionHeading number="04" title={labels.s4} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.03] p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {labels.inScope}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {project.testingScope.inScope.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-muted/30 p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <XCircle className="w-4 h-4" />
              {labels.outScope}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {project.testingScope.outOfScope.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/60 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 06. Test Scenarios */}
      <section>
        <SectionHeading number="06" title={labels.s6} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.testScenarios.map((sc) => (
            <div
              key={sc.id}
              className="rounded-2xl border border-border bg-card p-5 space-y-2"
            >
              <span className="font-mono text-xs font-bold text-primary">
                {sc.id}
              </span>
              <h3 className="text-sm font-bold text-foreground leading-snug">
                {sc.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {sc.objective}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 07. Test Cases Table */}
      <section>
        <SectionHeading number="07" title={labels.s7} />
        <TestCaseTable testCases={project.testCases} language={language} />
      </section>

      {/* Optional API Spec Matrix for API Testing */}
      {project.apiSpecAreas && project.apiSpecAreas.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-base font-bold text-foreground">{labels.apiMatrix}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.apiSpecAreas.map((area) => (
              <div
                key={area.method + area.area}
                className="rounded-xl border border-border bg-card p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {area.method}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {area.area}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{area.validationFocus}</p>
                </div>
                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 shrink-0">
                  {area.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 08. Test Execution Results */}
      <section className="space-y-5">
        <SectionHeading number="08" title={labels.s8} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {project.executionResults.summaryStats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border p-4 ${statToneClasses[stat.tone || 'neutral']}`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                {stat.label}
              </p>
              <p className="text-base sm:text-lg font-bold mt-1 leading-snug">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="font-semibold text-foreground">{labels.executedAt}:</span>
            <span className="text-muted-foreground">{project.executionResults.executedAt}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
            <span className="font-semibold text-foreground shrink-0">{labels.command}:</span>
            <code className="font-mono text-xs bg-muted px-2.5 py-1 rounded-md text-foreground break-all">
              {project.executionResults.commandOrMethod}
            </code>
          </div>
        </div>

        {project.executionResults.browserMatrix && (
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-foreground">{labels.browserMatrix}</h3>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/60">
                    <th className="px-4 py-3 font-semibold">Test Case</th>
                    <th className="px-4 py-3 font-semibold">Chromium</th>
                    <th className="px-4 py-3 font-semibold">Firefox</th>
                    <th className="px-4 py-3 font-semibold">WebKit</th>
                    <th className="px-4 py-3 font-semibold">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {project.executionResults.browserMatrix.map((row) => (
                    <tr key={row.caseId}>
                      <td className="px-4 py-3 font-medium text-foreground">{row.caseId}</td>
                      <td className="px-4 py-3 text-emerald-700 dark:text-emerald-400 font-medium">
                        {row.chromium}
                      </td>
                      <td
                        className={`px-4 py-3 font-medium ${
                          row.firefox.toLowerCase().includes('fail') ||
                          row.firefox.toLowerCase().includes('gagal')
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {row.firefox}
                      </td>
                      <td
                        className={`px-4 py-3 font-medium ${
                          row.webkit.toLowerCase().includes('fail') ||
                          row.webkit.toLowerCase().includes('gagal')
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {row.webkit}
                      </td>
                      <td className="px-4 py-3 font-semibold text-foreground">{row.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-border bg-muted/30 p-5 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            {labels.notes}
          </h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {project.executionResults.notes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Code Snippet & Evidence Gallery */}
      {project.codeSnippet && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <span>{labels.codeTitle}</span>
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              {project.codeSnippet.filename}
            </span>
          </div>
          <pre className="rounded-2xl border border-border bg-neutral-950 text-neutral-100 p-4 sm:p-5 overflow-x-auto text-xs leading-relaxed font-mono">
            <code>{project.codeSnippet.code}</code>
          </pre>
        </section>
      )}

      {project.evidenceGallery && project.evidenceGallery.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-primary" />
            <span>{labels.evidenceTitle}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.evidenceGallery.map((item) => (
              <a
                key={item.src}
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors"
              >
                <div className="aspect-video w-full bg-muted overflow-hidden border-b border-border">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <p className="p-3.5 text-xs text-muted-foreground leading-relaxed">
                  {item.caption}
                </p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 09. Bug Reports */}
      <section className="space-y-4">
        <SectionHeading number="09" title={labels.s9} />
        {project.bugReports.length > 0 ? (
          <div className="space-y-4">
            {project.bugReports.map((bug) => (
              <BugReportCard key={bug.bugId} bug={bug} language={language} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-5 text-sm text-muted-foreground">
            {labels.noBugs}
          </div>
        )}
      </section>

      {/* 10. Test Summary */}
      <section>
        <SectionHeading number="10" title={labels.s10} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary">
              {labels.conclusion}
            </h3>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              {project.testSummary.conclusion}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-border/60">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {labels.recommendations}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              {project.testSummary.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sibling QA case studies navigation */}
      {siblingProjects.length > 0 && (
        <section className="pt-6 border-t border-border space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            {labels.otherCases}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siblingProjects.map((sib) => (
              <Link
                key={sib.slug}
                href={`/projects/${sib.slug}`}
                className="rounded-2xl border border-border bg-card p-4 hover:border-primary/40 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-primary">
                    {sib.order}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{sib.category}</span>
                </div>
                <p className="font-bold text-foreground text-sm sm:text-base">{sib.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
