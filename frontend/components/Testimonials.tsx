'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ArrowUpRight, X, CheckCircle } from 'lucide-react';
import { testimonialsData, Testimonial } from '@/data/testimonials';
import { getPublicReviews, submitReview } from '@/lib/api';

const ROTATE_MS = 6000;

const initials = (name: string) => {
  const words = name.replace(/[^A-Za-z. ]/g, '').split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1][0] : (words[0]?.[1] ?? '');
  return (first + last).toUpperCase();
};

export const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(testimonialsData);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [formProject, setFormProject] = useState('');
  const [formComment, setFormComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const count = testimonials.length;
  const t = testimonials[active] || testimonials[0];

  useEffect(() => {
    async function loadReviews() {
      try {
        const approved = await getPublicReviews();
        const mapped: Testimonial[] = approved.map((r) => ({
          id: r.review_id,
          name: r.customer_name,
          role: 'Verified Customer',
          project: r.project ?? 'Nirvana Builders Project',
          comment: r.comment,
          rating: r.rating
        }));
        setTestimonials([...testimonialsData, ...mapped]);
      } catch (err) {
        console.error('Failed to load reviews:', err);
      }
    }
    loadReviews();
  }, []);

  useEffect(() => {
    if (paused || count === 0) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    // Simple validation
    if (formName.trim().length < 2) {
      setSubmitError('Name must be at least 2 characters long.');
      setIsSubmitting(false);
      return;
    }
    if (formComment.trim().length < 10) {
      setSubmitError('Review comment must be at least 10 characters long.');
      setIsSubmitting(false);
      return;
    }

    try {
      await submitReview({
        customer_name: formName.trim(),
        rating: formRating,
        comment: formComment.trim(),
        project: formProject || undefined,
      });
      setSubmitSuccess(true);
      setFormName('');
      setFormRating(5);
      setFormProject('');
      setFormComment('');
    } catch (err: any) {
      setSubmitError('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="py-20 md:py-32 bg-charcoal-dark"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold font-display block mb-4">Client Endorsements</span>
            <h2 className="font-serif text-4xl md:text-5xl text-cream leading-[1.1]">Testimonials</h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5 text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <span className="font-display text-sm text-cream/60">5.0 &middot; Trusted by homeowners</span>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2.5 rounded-full bg-gold hover:bg-gold-light text-cream font-display font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-luxury"
            >
              Write a Review
            </button>
          </div>
        </div>

        {/* Showcase */}
        {count > 0 && t && (
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured quote */}
            <div className="lg:col-span-8 relative rounded-[2rem] bg-charcoal text-cream overflow-hidden p-8 sm:p-12 md:p-14 flex">
              <div className="absolute -top-8 right-2 text-gold/10 pointer-events-none">
                <Quote size={170} strokeWidth={1} />
              </div>
              <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="relative z-10 flex flex-col w-full"
                >
                  <div className="flex gap-1 text-gold-light mb-6">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="font-serif text-xl sm:text-2xl md:text-[1.9rem] leading-snug text-cream/95 mb-8 flex-1">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                  <div className="flex items-center gap-4 pt-6 border-t border-cream/10">
                    <span className="w-12 h-12 rounded-full bg-gold/15 ring-1 ring-gold/40 flex items-center justify-center font-display font-semibold text-gold-light text-sm shrink-0">
                      {initials(t.name)}
                    </span>
                    <div>
                      <h4 className="font-display font-semibold text-sm text-cream">{t.name}</h4>
                      <span className="text-[12px] text-gold-light">{t.role} &middot; <span className="text-cream/55">{t.project}</span></span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Selectors */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {testimonials.map((item, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActive(i)}
                    className={`group text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 flex items-center gap-4 ${
                      isActive
                        ? 'bg-sand border-gold/40 shadow-luxury'
                        : 'bg-charcoal-dark border-gold/8 hover:border-gold/30 hover:bg-sand/50'
                    }`}
                  >
                    <span className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-semibold text-sm shrink-0 transition-colors duration-300 ${
                      isActive ? 'bg-gold text-cream' : 'bg-gold/12 text-gold'
                    }`}>
                      {initials(item.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display font-semibold text-[13px] text-cream truncate">{item.name}</h4>
                      <span className="text-[11px] text-cream/50 truncate block">{item.project}</span>
                    </div>
                    <ArrowUpRight size={16} className={`shrink-0 transition-opacity duration-300 ${isActive ? 'text-gold opacity-100' : 'text-cream/30 opacity-0 group-hover:opacity-100'}`} />
                  </button>
                );
              })}

              {/* Auto-rotate progress */}
              <div className="mt-2 h-1 rounded-full bg-charcoal/10 overflow-hidden">
                <motion.div
                  key={active}
                  className="h-full bg-gold rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: ROTATE_MS / 1000, ease: 'linear' }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Review Submission Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-charcoal-dark/80 backdrop-blur-md"
            />
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-lg rounded-3xl bg-charcoal border border-gold/15 p-6 sm:p-8 shadow-luxury text-cream overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

              <div className="flex justify-between items-center mb-6 relative z-10">
                <div>
                  <h3 className="font-serif text-2xl text-cream">Submit a Review</h3>
                  <p className="text-xs text-cream/50 mt-1">Share your experience with Nirvana Builders</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-cream/5 hover:bg-cream/10 flex items-center justify-center text-cream/70 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {submitSuccess ? (
                <div className="text-center py-8 relative z-10">
                  <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="font-display font-semibold text-lg mb-2 text-cream">Review Submitted!</h4>
                  <p className="text-sm text-cream/70 max-w-sm mx-auto mb-6">
                    Thank you for your feedback. Your review is currently pending moderation and will be displayed once approved by our team.
                  </p>
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      setSubmitSuccess(false);
                    }}
                    className="px-6 py-2.5 rounded-full bg-gold hover:bg-gold-light text-cream font-display text-xs uppercase tracking-wider transition-colors duration-300"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs">
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-display font-medium uppercase tracking-wider text-cream/70 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-charcoal-dark border border-gold/10 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold/40 transition-colors"
                      placeholder="e.g. Rajat Kumar"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-display font-medium uppercase tracking-wider text-cream/70 mb-2">
                      Rating *
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="text-gold transition-scale duration-150 hover:scale-110"
                        >
                          <Star
                            size={28}
                            fill={star <= (hoverRating || formRating) ? 'currentColor' : 'none'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-display font-medium uppercase tracking-wider text-cream/70 mb-2">
                      Project
                    </label>
                    <select
                      value={formProject}
                      onChange={(e) => setFormProject(e.target.value)}
                      className="w-full bg-charcoal-dark border border-gold/10 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold/40 transition-colors appearance-none"
                    >
                      <option value="">Select a Project (Optional)</option>
                      <option value="Nirvana’s Fortune Park">Nirvana’s Fortune Park</option>
                      <option value="Nirvana’s Fortune Leaf">Nirvana’s Fortune Leaf</option>
                      <option value="Nirvana’s Dwarakamai">Nirvana’s Dwarakamai</option>
                      <option value="Nirvana’s Sirisurya Nivas">Nirvana’s Sirisurya Nivas</option>
                      <option value="Nirvana’s IMR Tulasi Vanam">Nirvana’s IMR Tulasi Vanam</option>
                      <option value="Nirvana’s Manohara">Nirvana’s Manohara</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-display font-medium uppercase tracking-wider text-cream/70 mb-2">
                      Your Feedback *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formComment}
                      onChange={(e) => setFormComment(e.target.value)}
                      className="w-full bg-charcoal-dark border border-gold/10 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold/40 transition-colors resize-none"
                      placeholder="Share details of your experience with us..."
                    />
                    <div className="flex justify-between mt-1 text-[10px] text-cream/40">
                      <span>Min 10 characters</span>
                      <span>{formComment.length}/1000</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light disabled:opacity-50 text-cream font-display font-medium text-xs tracking-wider uppercase transition-all duration-300 mt-2 shadow-luxury flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Testimonials;

