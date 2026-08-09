
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TESTIMONIALS_DATA } from '../constants';
import type { Testimonial } from '../types';
import TravelPlanningWizard from './TravelPlanningWizard';

const StarDisplay: React.FC<{ rating?: number; size?: number }> = ({ rating = 5, size = 16 }) => (
  <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of 5`}>
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-${size/4} h-${size/4} ${i < rating ? 'text-sunset-500' : 'text-safari-200'}`}
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Avatar: React.FC<{ name: string; image?: string; className?: string }> = ({ name, image, className = 'w-16 h-16' }) => (
  image ? (
    <img src={image} alt={name} className={`${className} rounded-xl object-cover shadow-md`} />
  ) : (
    <div className={`${className} rounded-xl shadow-md bg-gradient-to-br from-safari-500 to-sunset-500 flex items-center justify-center text-white font-bold`}>
      {getInitials(name)}
    </div>
  )
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -24 }}
    transition={{ duration: 0.4 }}
    className="group relative h-full"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-safari-200 to-sunset-200 rounded-2xl opacity-0 group-hover:opacity-70 transition-all duration-300 blur group-hover:blur-lg"></div>
    <div className="relative bg-white p-6 rounded-2xl shadow-md text-left border border-safari-100 group-hover:border-sunset-300 transform transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <Avatar name={testimonial.name} image={testimonial.image} />
        <div className="flex-1">
          <h4 className="text-baobab-900 font-semibold mb-1">{testimonial.name}</h4>
          <p className="text-xs uppercase tracking-wide text-sunset-600 font-semibold mb-2">
            {testimonial.tripCountry ? `${testimonial.tripCountry}${testimonial.tripDate ? ' · '+testimonial.tripDate : ''}` : 'Traveler'}
          </p>
          <StarDisplay rating={testimonial.rating || 5} />
        </div>
      </div>
      <div className="mt-4 relative">
        <div className="absolute -top-6 -left-2 text-7xl font-serif text-safari-100 select-none" aria-hidden>&ldquo;</div>
        <p className="text-sm text-baobab-700 leading-relaxed relative z-10">
          {testimonial.quote}
        </p>
      </div>
    </div>
  </motion.div>
);

const initialRatings = {
  overall_rating: 5,
  travel_planning_rating: 5,
  accommodation_rating: 5,
  transport_rating: 5,
  activities_rating: 5,
  staff_rating: 5,
  responsiveness_rating: 5,
};

const RATING_FIELDS: { key: keyof typeof initialRatings; label: string }[] = [
  { key: 'overall_rating', label: 'Overall Experience' },
  { key: 'travel_planning_rating', label: 'Travel Planning' },
  { key: 'accommodation_rating', label: 'Accommodation' },
  { key: 'transport_rating', label: 'Transport' },
  { key: 'activities_rating', label: 'Activities & Excursions' },
  { key: 'staff_rating', label: 'Staff Service' },
  { key: 'responsiveness_rating', label: 'Responsiveness' },
];

const RatingRow: React.FC<{ label: string; value: number; onChange: (v: number) => void }> = ({ label, value, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-1.5">
    <span className="text-sm text-baobab-700">{label}</span>
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map(r => (
        <button
          key={r}
          type="button"
          onClick={() => onChange(r)}
          className={`p-1 rounded-md transition ${r <= value ? 'text-sunset-500' : 'text-safari-300'} hover:scale-110`}
          aria-label={`${label}: set rating ${r}`}
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
        </button>
      ))}
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const [isPlanningWizardOpen, setIsPlanningWizardOpen] = useState(false);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Form state
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [ratings, setRatings] = useState({ ...initialRatings });
  const [favouriteExperience, setFavouriteExperience] = useState('');
  const [improvementFeedback, setImprovementFeedback] = useState('');
  const [additionalFeedback, setAdditionalFeedback] = useState('');
  const [sharingPermission, setSharingPermission] = useState<'named' | 'anonymous'>('anonymous');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch approved traveler feedback and merge with the curated list
  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          const approved: Testimonial[] = data.testimonials.map((t: any) => ({
            name: t.anonymous ? 'Anonymous Traveler' : t.name,
            quote: t.favourite_experience,
            tripCountry: t.destination,
            tripDate: t.travel_date,
            rating: t.overall_rating,
          }));
          setTestimonials((prev) => [...approved, ...prev]);
        }
      })
      .catch(() => {});
  }, []);

  // Auto rotate featured testimonial
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name || !favouriteExperience) {
      setError('Please fill in your name and favourite experience.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          location,
          destination,
          travel_date: travelDate,
          ...ratings,
          favourite_experience: favouriteExperience,
          improvement_feedback: improvementFeedback,
          additional_feedback: additionalFeedback,
          sharing_permission: sharingPermission,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setName(''); setLocation(''); setDestination(''); setTravelDate('');
        setRatings({ ...initialRatings });
        setFavouriteExperience(''); setImprovementFeedback(''); setAdditionalFeedback('');
        setSharingPermission('anonymous');
      } else {
        setError(result.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-sunset-50 to-safari-50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4841c' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center px-5 py-2 rounded-full bg-baobab-100 text-baobab-700 text-sm font-medium shadow-sm">• Testimonials</div>
          <h2 className="mt-6 text-4xl lg:text-5xl font-bold tracking-tight text-baobab-900">What our travelers say</h2>
          <p className="mt-4 text-baobab-600 max-w-2xl">Real feedback from real NowNow Tours &amp; Safaris travelers.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Featured testimonial panel */}
          <div className="lg:col-span-1">
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-xl bg-baobab-900 aspect-[3/4] flex items-end"
              whileHover={{ scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-[url('/images/hero/Head%20of%20the%20Lion%20Camps%20Bay.jpg')] bg-cover bg-center opacity-70" />
              {/* Rotating featured testimonial overlay */}
              <div className="p-8 relative z-10 w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featuredIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                  >
                    <p className="text-white text-lg font-medium leading-relaxed mb-6 line-clamp-6">&ldquo;{testimonials[featuredIndex]?.quote}&rdquo;</p>
                    <div className="flex items-center gap-4">
                      <Avatar name={testimonials[featuredIndex]?.name || ''} image={testimonials[featuredIndex]?.image} className="w-14 h-14" />
                      <div>
                        <p className="text-white font-semibold">{testimonials[featuredIndex]?.name}</p>
                        <p className="text-white/70 text-sm">
                          {testimonials[featuredIndex]?.tripCountry ? testimonials[featuredIndex].tripCountry : 'Traveler'}
                          {testimonials[featuredIndex]?.tripDate ? ` · ${testimonials[featuredIndex].tripDate}` : ''}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Testimonials list */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence>
                {testimonials.slice(0,6).map((t) => (
                  <TestimonialCard key={t.name + t.quote.slice(0,8)} testimonial={t} />
                ))}
              </AnimatePresence>
            </div>

            {/* Submission form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-10 bg-white border border-safari-200 rounded-2xl p-8 shadow-md"
            >
              <h3 className="text-xl font-bold text-baobab-900 mb-4">Share your experience</h3>
              {submitted ? (
                <p className="text-safari-700 font-medium">Thank you for sharing your experience! We'll review it before it appears on the site.</p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <p className="text-sm text-baobab-600 mb-6">Tell us about your trip. Submissions are reviewed before appearing publicly.</p>
                  {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex flex-col">
                      <label className="text-xs font-semibold text-baobab-700 mb-1">Your Name</label>
                      <input value={name} onChange={(e)=>setName(e.target.value)} className="rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400" placeholder="E.g. Visto Kadila" />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs font-semibold text-baobab-700 mb-1">Your Location</label>
                      <input value={location} onChange={(e)=>setLocation(e.target.value)} className="rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400" placeholder="E.g. Ongwediva" />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs font-semibold text-baobab-700 mb-1">Destination</label>
                      <input value={destination} onChange={(e)=>setDestination(e.target.value)} className="rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400" placeholder="E.g. Cape Town" />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="text-xs font-semibold text-baobab-700 mb-1 block">Travel Dates</label>
                    <input value={travelDate} onChange={(e)=>setTravelDate(e.target.value)} className="w-full rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400" placeholder="E.g. 28 Dec 2025 - 2 Jan 2026" />
                  </div>

                  <div className="mb-6 border border-safari-100 rounded-xl p-4 bg-safari-50/50">
                    {RATING_FIELDS.map(({ key, label }) => (
                      <RatingRow
                        key={key}
                        label={label}
                        value={ratings[key]}
                        onChange={(v) => setRatings((prev) => ({ ...prev, [key]: v }))}
                      />
                    ))}
                  </div>

                  <div className="mb-6">
                    <label className="text-xs font-semibold text-baobab-700 mb-1 block">Favourite Experience</label>
                    <textarea value={favouriteExperience} onChange={(e)=>setFavouriteExperience(e.target.value)} rows={2} className="w-full rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400 resize-none" placeholder="What did you enjoy most about the trip?" />
                  </div>
                  <div className="mb-6">
                    <label className="text-xs font-semibold text-baobab-700 mb-1 block">Anything we could improve?</label>
                    <textarea value={improvementFeedback} onChange={(e)=>setImprovementFeedback(e.target.value)} rows={2} className="w-full rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400 resize-none" placeholder="Optional" />
                  </div>
                  <div className="mb-6">
                    <label className="text-xs font-semibold text-baobab-700 mb-1 block">Additional Feedback</label>
                    <textarea value={additionalFeedback} onChange={(e)=>setAdditionalFeedback(e.target.value)} rows={2} className="w-full rounded-lg border border-safari-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sunset-400 resize-none" placeholder="Optional" />
                  </div>

                  <div className="mb-6">
                    <label className="text-xs font-semibold text-baobab-700 mb-2 block">May we share this publicly?</label>
                    <div className="flex items-center gap-6 text-sm text-baobab-700">
                      <label className="flex items-center gap-2">
                        <input type="radio" name="sharing" checked={sharingPermission === 'named'} onChange={() => setSharingPermission('named')} />
                        Yes, use my name
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" name="sharing" checked={sharingPermission === 'anonymous'} onChange={() => setSharingPermission('anonymous')} />
                        Yes, but keep me anonymous
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-gradient-to-r from-sunset-500 to-safari-500 hover:from-sunset-600 hover:to-safari-600 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
                    >
                      {submitting ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlanningWizardOpen(true)}
                      className="px-6 py-3 rounded-full bg-white border border-safari-300 hover:border-sunset-400 text-baobab-700 font-semibold shadow-sm hover:shadow-md transition"
                    >
                      Plan a Trip
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <TravelPlanningWizard
        isOpen={isPlanningWizardOpen}
        onClose={() => setIsPlanningWizardOpen(false)}
      />
    </section>
  );
};

export default Testimonials;
