import { useEffect, useRef, useState } from 'react';
import { Download, Eye, FileText, Printer, Upload, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_SKILLS, EDUCATION_TIMELINE, PROFILE, PROJECTS } from '../data/portfolio';

export function ResumeSection() {
  const [hostedPdfUrl, setHostedPdfUrl] = useState<string | null>(null);
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.toLowerCase().includes('pdf')) {
          setHostedPdfUrl('/resume.pdf');
        }
      })
      .catch(() => {
        // Optional static resume.pdf not provided yet
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedPdfUrl) {
        URL.revokeObjectURL(uploadedPdfUrl);
      }
    };
  }, [uploadedPdfUrl]);

  const activePdfUrl = uploadedPdfUrl || hostedPdfUrl;
  const activePdfFilename = uploadedFileName || 'Nagaraj_Wagdargi_Resume.pdf';

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('Please select a valid PDF document (.pdf).');
      return;
    }

    setUploadError(null);
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedPdfUrl(nextUrl);
    setUploadedFileName(file.name);
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="resume" className="no-print py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-400">Curriculum Vitae</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Resume &amp; Academic Credentials
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Review a structured summary of my academic background, technical stack, and engineering
            projects, or download the attached PDF resume when provided.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Bento: Resume Actions & PDF Status */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {activePdfUrl ? 'Resume PDF Ready' : 'Resume Document'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {activePdfUrl
                      ? uploadedFileName
                        ? `Attached: ${uploadedFileName}`
                        : 'Available for direct PDF download'
                      : 'Add public/resume.pdf or attach a PDF below'}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {activePdfUrl
                  ? 'The resume PDF is ready to download or preview directly in your browser.'
                  : 'No external resume PDF is bundled yet. You can preview or print the verified academic resume sheet on the right, or attach a PDF file locally to enable instant download.'}
              </p>

              {uploadError && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
                  {uploadError}
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {activePdfUrl ? (
                <a
                  href={activePdfUrl}
                  download={activePdfFilename}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl accent-gradient-bg px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-950/40 whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl accent-gradient-bg px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-950/40 whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Eye className="h-4 w-4" />
                  <span>Preview Verified Resume</span>
                </button>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handlePrintResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-blue-400/40 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-violet-400/40 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Upload className="h-4 w-4" />
                  <span>{activePdfUrl ? 'Replace PDF' : 'Attach PDF'}</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-label="Attach resume PDF file"
                />
              </div>

              {activePdfUrl && (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 text-xs font-medium text-blue-300 transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Open Resume Preview</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Bento: Structured Resume Sheet Snapshot */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{PROFILE.name}</h3>
                <p className="mt-1 text-sm text-slate-300">{PROFILE.role}</p>
              </div>
              <div className="text-left text-xs text-slate-400 sm:text-right">
                <p>{PROFILE.university}</p>
                <p className="mt-0.5">{PROFILE.location}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Education
                </h4>
                <div className="mt-3 space-y-4">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.id}>
                      <p className="text-sm font-medium text-white">{edu.degree}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{edu.institution}</p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-slate-300">
                        {edu.highlight ? `${edu.status} · ${edu.highlight}` : edu.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Core Skills
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {ALL_SKILLS.join(' · ')}
                </p>

                <h4 className="mt-6 font-display text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Key Projects
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                  {PROJECTS.map((proj) => (
                    <li key={proj.id} className="truncate">
                      {proj.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {PROFILE.name} — Resume Preview
                  </h3>
                  <p className="text-xs text-slate-400">
                    {activePdfUrl ? activePdfFilename : 'Verified Academic & Technical Summary'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {activePdfUrl ? (
                    <a
                      href={activePdfUrl}
                      download={activePdfFilename}
                      className="inline-flex items-center gap-2 rounded-lg accent-gradient-bg px-3.5 py-2 text-xs font-medium text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePrintResume}
                      className="inline-flex items-center gap-2 rounded-lg accent-gradient-bg px-3.5 py-2 text-xs font-medium text-white"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print / Save PDF</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close resume preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {activePdfUrl ? (
                  <iframe
                    src={activePdfUrl}
                    title="Nagaraj Wagdargi Resume PDF"
                    className="h-[68vh] w-full rounded-xl border border-white/10 bg-white"
                  />
                ) : (
                  <div className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-[#080D1B] p-8 text-slate-200">
                    <div className="border-b border-white/10 pb-5">
                      <h4 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h4>
                      <p className="mt-1 text-sm text-blue-300">{PROFILE.role}</p>
                      <p className="mt-2 text-xs text-slate-400">
                        {PROFILE.location} · GitHub: github.com/rajj0777 · LinkedIn:
                        linkedin.com/in/nagaraj-wagdargi-6a861b433
                      </p>
                    </div>

                    <div className="mt-6">
                      <h5 className="font-display text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Education
                      </h5>
                      <div className="mt-3 space-y-3">
                        {EDUCATION_TIMELINE.map((edu) => (
                          <div key={edu.id} className="flex flex-col justify-between gap-1 sm:flex-row">
                            <div>
                              <p className="text-sm font-semibold text-white">{edu.degree}</p>
                              <p className="text-xs text-slate-400">{edu.institution}</p>
                            </div>
                            <span className="font-mono text-xs tabular-nums text-blue-300">
                              {edu.highlight || edu.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <h5 className="font-display text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Technical Skills
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {ALL_SKILLS.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6">
                      <h5 className="font-display text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Projects
                      </h5>
                      <div className="mt-3 space-y-3">
                        {PROJECTS.map((proj) => (
                          <div key={proj.id}>
                            <p className="text-sm font-semibold text-white">{proj.title}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                              {proj.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
