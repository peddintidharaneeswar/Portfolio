import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEARNING_MILESTONES, STUDENT_PROFILE } from '../data/portfolioData';
import { validateContactForm, type ContactFormInput } from '../utils/portfolio';
import { AcademicTimeline } from './AcademicTimeline';
import { Reveal } from './Reveal';
import { ScrollParallax } from './ScrollMotion';

export function AboutSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="font-['Times_New_Roman',Times,serif] text-[50px] leading-tight font-medium text-[#2563EB] dark:text-[#60A5FA]">About</p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113] dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              Learning with curiosity in Kurnool
            </h2>
            <div className="space-y-4 text-base leading-[1.7] text-zinc-600 dark:text-zinc-300 max-w-[62ch]">
              {STUDENT_PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <ScrollParallax from={14} to={-14} className="lg:col-span-7">
            <Reveal delay={0.08}>
              <AcademicTimeline milestones={LEARNING_MILESTONES} />
            </Reveal>
          </ScrollParallax>
        </div>
  );
}

export function ContactSection() {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedNote, setSubmittedNote] = useState<ContactFormInput | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDENT_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedNote({
      name: formState.name.trim(),
      email: formState.email.trim(),
      message: formState.message.trim(),
    });
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="font-['Courier_New',Courier,monospace] text-[40px] leading-tight font-medium text-[#2563EB] dark:text-[#60A5FA]">Contact</p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113] dark:text-zinc-50"
                style={{ textWrap: 'balance' }}
              >
                Open to study collaborations and student projects
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Whether you are a fellow student at {STUDENT_PROFILE.college}, a mentor, or someone building an open-source starter project, feel free to reach out.
              </p>

              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${STUDENT_PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#111113] dark:text-zinc-100 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
                  >
                    <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span>{STUDENT_PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-[#14161A] border border-zinc-200 dark:border-white/15 hover:border-zinc-300 dark:hover:border-white/30 active:scale-[0.97] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {STUDENT_PROFILE.college} · {STUDENT_PROFILE.branch} · {STUDENT_PROFILE.year}
                </p>
              </div>
            </Reveal>

            <ScrollParallax from={12} to={-12} className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="bg-[#F7F8FA] dark:bg-[#191B20] border border-zinc-200/75 dark:border-white/10 rounded-2xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {submittedNote ? (
                    <motion.div
                      key="contact-submitted"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                      role="status"
                      aria-live="polite"
                    >
                      <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                        Message Prepared
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#111113] dark:text-zinc-50">
                        Thanks, {submittedNote.name}.
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        Your note has been recorded locally for review, and you can also open your mail client directly to send it to{' '}
                        <span className="font-medium text-[#111113] dark:text-zinc-100">
                          {STUDENT_PROFILE.email}
                        </span>
                        .
                      </p>
                      <div className="p-4 bg-zinc-50 dark:bg-[#17191E] border border-zinc-200/70 dark:border-white/10 rounded-xl text-sm text-zinc-700 dark:text-zinc-200 space-y-1">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">From: {submittedNote.email}</p>
                        <p>{submittedNote.message}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={`mailto:${STUDENT_PROFILE.email}?subject=${encodeURIComponent(
                            `Portfolio Inquiry from ${submittedNote.name}`,
                          )}&body=${encodeURIComponent(submittedNote.message)}`}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white dark:text-[#111113] bg-[#111113] dark:bg-zinc-50 hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-white active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Open in Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmittedNote(null)}
                          className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:text-[#111113] dark:hover:text-white border border-zinc-200 dark:border-white/15 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
                        >
                          Send Another Note
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-zinc-700 dark:text-zinc-200 mb-1.5"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            value={formState.name}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, name: e.target.value }));
                              if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }
                            }}
                            placeholder="Your name"
                            className="w-full px-3.5 py-2.5 text-sm text-[#111113] dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 bg-[#FAFAFA] dark:bg-[#17191E] border border-zinc-200 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#1D2026] transition-colors"
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-zinc-700 dark:text-zinc-200 mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            value={formState.email}
                            onChange={(e) => {
                              setFormState((prev) => ({ ...prev, email: e.target.value }));
                              if (errors.email) {
                                setErrors((prev) => ({ ...prev, email: undefined }));
                              }
                            }}
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 text-sm text-[#111113] dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 bg-[#FAFAFA] dark:bg-[#17191E] border border-zinc-200 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#1D2026] transition-colors"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-zinc-700 dark:text-zinc-200 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          value={formState.message}
                          onChange={(e) => {
                            setFormState((prev) => ({ ...prev, message: e.target.value }));
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }));
                            }
                          }}
                          placeholder="Share a project idea, question, or collaboration note..."
                          className="w-full px-3.5 py-2.5 text-sm text-[#111113] dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 bg-[#FAFAFA] dark:bg-[#17191E] border border-zinc-200 dark:border-white/15 rounded-lg focus:outline-none focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#1D2026] transition-colors resize-y"
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          Direct reply via email
                        </span>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white dark:text-[#111113] bg-[#111113] dark:bg-zinc-50 hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-white active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          <Send className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send Message</span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
                </div>
              </Reveal>
            </ScrollParallax>
    </div>
  );
}

export function AboutContactSection() {
  return (
    <>
      <AboutSection />
      <ContactSection />
    </>
  );
}

