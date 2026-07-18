'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Filter, 
  Lock, 
  LogOut, 
  RefreshCw, 
  MessageSquare,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { getAdminReviews, updateReviewStatus, ReviewDTO } from '@/lib/api';

export default function AdminReviewsPage() {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Reviews states
  const [reviews, setReviews] = useState<ReviewDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');
  const [processingId, setProcessingId] = useState<string | null>(null);

  // Retrieve passcode from session storage on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('admin_review_passcode');
    if (saved) {
      verifySavedPasscode(saved);
    }
  }, []);

  const verifySavedPasscode = async (savedCode: string) => {
    setIsVerifying(true);
    try {
      const data = await getAdminReviews(savedCode);
      setReviews(data);
      setPasscode(savedCode);
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_review_passcode', savedCode);
    } catch (err) {
      sessionStorage.removeItem('admin_review_passcode');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsVerifying(true);

    try {
      const data = await getAdminReviews(passcode);
      setReviews(data);
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_review_passcode', passcode);
    } catch (err: any) {
      setAuthError(err.message === 'unauthorized' ? 'Invalid passcode. Please try again.' : 'Failed to connect to the server.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasscode('');
    setReviews([]);
    sessionStorage.removeItem('admin_review_passcode');
  };

  const fetchReviews = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getAdminReviews(passcode);
      setReviews(data);
    } catch (err: any) {
      setError('Failed to fetch reviews.');
      if (err.message === 'unauthorized') {
        handleLogout();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (reviewId: string, newStatus: 'Approved' | 'Rejected' | 'Pending') => {
    setProcessingId(reviewId);
    try {
      const updated = await updateReviewStatus(reviewId, newStatus, passcode);
      // Update local state
      setReviews(prev => prev.map(r => r.review_id === reviewId ? updated : r));
    } catch (err: any) {
      alert('Failed to update review status.');
      if (err.message === 'unauthorized') {
        handleLogout();
      }
    } finally {
      setProcessingId(null);
    }
  };

  // Stats calculation
  const stats = {
    total: reviews.length,
    pending: reviews.filter(r => r.status === 'Pending').length,
    approved: reviews.filter(r => r.status === 'Approved').length,
    rejected: reviews.filter(r => r.status === 'Rejected').length,
  };

  // Filtering logic
  const filteredReviews = reviews.filter(r => {
    if (activeTab === 'All') return true;
    return r.status === activeTab;
  });

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return isoString;
    }
  };

  if (isVerifying && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-charcoal-dark text-cream flex flex-col items-center justify-center p-6">
        <RefreshCw className="animate-spin text-gold mb-4" size={40} />
        <p className="font-display text-sm tracking-widest uppercase text-cream/60">Verifying session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-charcoal-dark text-cream flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gold/5 blur-[120px]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-md bg-charcoal/40 backdrop-blur-md border border-gold/15 rounded-3xl p-8 shadow-luxury z-10"
        >
          <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-6">
            <Lock size={24} />
          </div>

          <h2 className="font-serif text-3xl text-center mb-2">Admin Dashboard</h2>
          <p className="text-sm text-cream/55 text-center mb-6">Enter your administrator passcode to access review moderation.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs flex items-center gap-2">
                <AlertTriangle size={14} className="shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-display font-semibold uppercase tracking-wider text-cream/70 mb-2">
                Administrator Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-charcoal border border-gold/15 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold/50 transition-colors placeholder-cream/35"
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-cream font-display font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-luxury"
            >
              Verify & Enter
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charcoal-dark text-cream relative">
      {/* Background Ornaments */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px]" />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 bg-charcoal-dark/80 backdrop-blur-md border-b border-gold/10 z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold font-display font-bold text-sm">N</span>
            <div>
              <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-semibold font-display block">Management Suite</span>
              <h1 className="font-serif text-lg md:text-xl text-cream leading-none">Nirvana Builders</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={fetchReviews}
              disabled={isLoading}
              className="p-2.5 rounded-full bg-cream/5 hover:bg-cream/10 border border-cream/10 text-cream/70 hover:text-cream transition-colors duration-200"
              title="Refresh reviews"
            >
              <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-200 text-xs font-display tracking-wider uppercase transition-colors duration-200 flex items-center gap-2"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-16 relative z-10">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-cream mb-2">Review Moderation</h2>
            <p className="text-sm text-cream/50">Approve, reject, and monitor customer reviews and project ratings.</p>
          </div>
        </div>

        {/* Stats Blocks */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'All Reviews', count: stats.total, color: 'border-gold/15', icon: <MessageSquare size={18} className="text-gold" /> },
            { label: 'Pending Moderation', count: stats.pending, color: 'border-amber-500/25 bg-amber-500/5 text-amber-200', icon: <Clock size={18} className="text-amber-500" /> },
            { label: 'Approved & Public', count: stats.approved, color: 'border-emerald-500/25 bg-emerald-500/5 text-emerald-200', icon: <CheckCircle size={18} className="text-emerald-500" /> },
            { label: 'Rejected / Archived', count: stats.rejected, color: 'border-rose-500/25 bg-rose-500/5 text-rose-200', icon: <XCircle size={18} className="text-rose-500" /> },
          ].map((item, index) => (
            <div key={index} className={`rounded-2xl border p-5 transition-all duration-300 flex items-center justify-between gap-4 ${item.color}`}>
              <div>
                <span className="block text-[10px] font-display font-medium uppercase tracking-wider text-cream/40 mb-1">{item.label}</span>
                <span className="text-2xl font-serif font-semibold block leading-none text-cream">{item.count}</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-cream/5 flex items-center justify-center">
                {item.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Filters Tabs */}
        <div className="flex border-b border-cream/10 mb-8 overflow-x-auto">
          {(['All', 'Pending', 'Approved', 'Rejected'] as const).map((tab) => {
            const count = tab === 'All' ? stats.total : stats[tab.toLowerCase() as keyof typeof stats];
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-4 px-6 text-xs font-display font-medium tracking-wider uppercase transition-colors duration-300 whitespace-nowrap flex items-center gap-2 ${
                  activeTab === tab ? 'text-gold' : 'text-cream/40 hover:text-cream/70'
                }`}
              >
                {tab}
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${
                  activeTab === tab ? 'bg-gold/15 text-gold' : 'bg-cream/5 text-cream/40'
                }`}>
                  {count}
                </span>
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Reviews List */}
        {isLoading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <RefreshCw className="animate-spin text-gold mb-4" size={32} />
            <p className="text-sm text-cream/50">Fetching reviews list...</p>
          </div>
        ) : error ? (
          <div className="py-16 text-center border border-red-500/20 bg-red-500/5 rounded-3xl max-w-xl mx-auto">
            <AlertTriangle className="text-red-400 mx-auto mb-4" size={36} />
            <h4 className="font-serif text-xl text-cream mb-2">Error Loading Reviews</h4>
            <p className="text-sm text-cream/60 mb-6">{error}</p>
            <button
              onClick={fetchReviews}
              className="px-6 py-2.5 rounded-full bg-gold hover:bg-gold-light text-cream font-display text-xs uppercase tracking-wider transition-colors duration-300"
            >
              Retry
            </button>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="py-20 text-center border border-gold/10 bg-charcoal/20 rounded-3xl max-w-xl mx-auto">
            <MessageSquare className="text-gold/30 mx-auto mb-4" size={40} />
            <h4 className="font-serif text-xl text-cream mb-1">No Reviews Found</h4>
            <p className="text-sm text-cream/50">There are no reviews in the {activeTab.toLowerCase()} category.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((review) => (
                <motion.div
                  key={review.review_id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-charcoal border border-gold/10 hover:border-gold/25 rounded-2xl p-6 transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="flex-1 space-y-3 min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-display font-semibold text-cream text-base">{review.customer_name}</h4>
                      {review.project && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-gold/10 border border-gold/20 text-gold-light">
                          {review.project}
                        </span>
                      )}
                      <span className="text-[10px] text-cream/45">{formatDate(review.created_at)}</span>
                    </div>

                    <div className="flex items-center gap-1 text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          fill={i < review.rating ? 'currentColor' : 'none'} 
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>

                    <p className="text-cream/80 text-sm leading-relaxed max-w-3xl pr-4">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  {/* Actions Column */}
                  <div className="flex flex-row sm:flex-row items-center gap-3 shrink-0 self-end lg:self-center">
                    {/* Status Badge */}
                    <div className="mr-2">
                      {review.status === 'Pending' && (
                        <span className="px-3 py-1 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-300 text-[10px] tracking-wider uppercase font-display flex items-center gap-1.5">
                          <Clock size={11} />
                          Pending
                        </span>
                      )}
                      {review.status === 'Approved' && (
                        <span className="px-3 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 text-[10px] tracking-wider uppercase font-display flex items-center gap-1.5">
                          <CheckCircle size={11} />
                          Approved
                        </span>
                      )}
                      {review.status === 'Rejected' && (
                        <span className="px-3 py-1 rounded-full border border-rose-500/35 bg-rose-500/10 text-rose-300 text-[10px] tracking-wider uppercase font-display flex items-center gap-1.5">
                          <XCircle size={11} />
                          Rejected
                        </span>
                      )}
                    </div>

                    {/* Moderation Controls */}
                    {review.status === 'Pending' && (
                      <>
                        <button
                          disabled={processingId === review.review_id}
                          onClick={() => handleStatusUpdate(review.review_id, 'Approved')}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-cream text-[11px] font-display uppercase tracking-wider transition-colors duration-200"
                        >
                          Approve
                        </button>
                        <button
                          disabled={processingId === review.review_id}
                          onClick={() => handleStatusUpdate(review.review_id, 'Rejected')}
                          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-cream text-[11px] font-display uppercase tracking-wider transition-colors duration-200"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {review.status === 'Approved' && (
                      <button
                        disabled={processingId === review.review_id}
                        onClick={() => handleStatusUpdate(review.review_id, 'Rejected')}
                        className="px-4 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-950/70 border border-rose-500/25 disabled:opacity-50 text-rose-200 text-[11px] font-display uppercase tracking-wider transition-colors duration-200"
                      >
                        Reject
                      </button>
                    )}

                    {review.status === 'Rejected' && (
                      <button
                        disabled={processingId === review.review_id}
                        onClick={() => handleStatusUpdate(review.review_id, 'Approved')}
                        className="px-4 py-2 rounded-xl bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-500/25 disabled:opacity-50 text-emerald-200 text-[11px] font-display uppercase tracking-wider transition-colors duration-200"
                      >
                        Approve
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
