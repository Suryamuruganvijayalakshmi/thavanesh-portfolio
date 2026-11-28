import React, { useState } from 'react';
import { Mail, Send, Copy, Check, MessageSquare, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailAddress = 'thavanesh.d.ece@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    const subjectEncoded = encodeURIComponent(formData.subject || `Engineering Inquiry from ${formData.name}`);
    const bodyEncoded = encodeURIComponent(
      `Hi Thavanesh,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
    );

    const mailtoUrl = `mailto:${emailAddress}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32 bg-surface-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] sm:text-xs font-mono text-slate-600 uppercase tracking-wider mb-3 sm:mb-4 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            <span>Get in Touch</span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-black tracking-tight font-display">
            Have an Idea? Let's Engineer It.
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
            Interested in embedded systems, electronics, robotics, or engineering collaborations? Let's connect.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
          
          {/* Left Column: Direct Info & Social Connect */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            
            {/* Quick Email Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-sm">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1.5 sm:mb-2">
                Direct Contact Email
              </span>
              <div className="text-base sm:text-lg font-bold text-brand-black font-mono break-all">
                {emailAddress}
              </div>

              <div className="mt-5 sm:mt-6 flex flex-col xs:flex-row gap-2.5 sm:gap-3">
                <a
                  href={`mailto:${emailAddress}`}
                  className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-full bg-brand-black text-white text-xs font-medium hover:bg-slate-800 transition-all shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Email</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Network Cards */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-sm space-y-3 sm:space-y-4">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-400 block">
                Professional Networks
              </span>

              <a
                href="https://linkedin.com/in/thavanesh-d"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-50 border border-slate-200/70 hover:border-slate-300 transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                    <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-brand-black block group-hover:text-blue-600 transition-colors">
                      LinkedIn Profile
                    </span>
                    <span className="text-[11px] sm:text-xs text-slate-500 font-mono">
                      in/thavanesh-d
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://github.com/YOUR_USERNAME"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-surface-50 border border-slate-200/70 hover:border-slate-300 transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800">
                    <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-brand-black block group-hover:text-slate-900 transition-colors">
                      GitHub Repositories
                    </span>
                    <span className="text-[11px] sm:text-xs text-slate-500 font-mono">
                      github.com/YOUR_USERNAME
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-brand-black font-display">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Submissions automatically format a pre-addressed email to Thavanesh D.
              </p>

              {formError && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 sm:mt-6 space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Mercer"
                      className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-black/20 focus:border-brand-black transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-black/20 focus:border-brand-black transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Embedded Systems Internship / Project Collaboration"
                    className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-black/20 focus:border-brand-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your engineering inquiry, project scope, or opportunity..."
                    className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-black/20 focus:border-brand-black transition-all resize-none"
                  />
                </div>

                <div className="pt-1 sm:pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3 rounded-full bg-brand-black text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-all shadow-md active:scale-95 group disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Opening Mail Client...' : 'Send Message via Mailto'}</span>
                    <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <span className="block mt-2 text-[10px] sm:text-[11px] font-mono text-slate-400">
                    * Uses verified system mail client fallback. No spoofed server submissions.
                  </span>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
