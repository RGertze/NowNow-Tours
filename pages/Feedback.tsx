import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

// Trips travellers can choose from. Add each new departure here.
const TRIPS = [
  'Cape Town, December 2026',
  'Cape Town, Crossover 2026/27',
  'Victoria Falls',
  'Lubango',
  'Lesotho',
  'Mozambique',
  'Zanzibar',
  'Bali',
  'Other',
];

const RATING_GROUPS: { title: string; items: { key: string; label: string }[] }[] = [
  {
    title: 'Your overall trip',
    items: [
      { key: 'overall', label: 'Overall experience' },
      { key: 'value', label: 'Value for money' },
    ],
  },
  {
    title: 'Before the trip',
    items: [
      { key: 'booking', label: 'Booking and payment process' },
      { key: 'communication', label: 'Communication and the WhatsApp group' },
      { key: 'preTripInfo', label: 'Information before departure (rules, packing list, itinerary)' },
    ],
  },
  {
    title: 'Transport',
    items: [
      { key: 'busComfort', label: 'Comfort and cleanliness of the bus' },
      { key: 'driving', label: 'Driving: safety and smoothness' },
      { key: 'stops', label: 'Stops and breaks on the road' },
    ],
  },
  {
    title: 'Accommodation',
    items: [
      { key: 'accommodation', label: 'Comfort and cleanliness' },
      { key: 'location', label: 'Location' },
      { key: 'accommodationService', label: 'Service from the accommodation staff' },
    ],
  },
  {
    title: 'The Now Now team',
    items: [
      { key: 'team', label: 'Friendliness and helpfulness' },
      { key: 'organisation', label: 'Organisation and time management' },
      { key: 'safety', label: 'How safe you felt during the trip' },
    ],
  },
];

const ACTIVITIES = [
  { key: 'tableMountain', label: 'Table Mountain' },
  { key: 'boatCruise', label: 'Boat cruise' },
  { key: 'wineTasting', label: 'Wine tasting' },
  { key: 'strawberryPicking', label: 'Strawberry picking' },
  { key: 'braai', label: 'Group braai' },
  { key: 'freeTime', label: 'Free time and shopping' },
];

const YES_NO = [
  { key: 'rulesClear', label: 'Were the trip rules clear before you travelled?' },
  { key: 'groupOnTime', label: 'Did the group keep to time?' },
  { key: 'paceRight', label: 'Was the pace of the trip right for you?' },
];

const NEXT = ['Cape Town', 'Victoria Falls', 'Lubango', 'Lesotho', 'Mozambique', 'Zanzibar', 'Bali'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
  'w-full rounded-lg border border-baobab-200 bg-white px-4 py-3 text-baobab-800 focus:border-sunset-500 focus:outline-none focus:ring-2 focus:ring-sunset-200';

const Scale: React.FC<{
  name: string;
  label: string;
  value?: number;
  min?: number;
  max?: number;
  onChange: (v: number) => void;
}> = ({ name, label, value, min = 1, max = 5, onChange }) => (
  <fieldset className="py-3 border-b border-baobab-100 last:border-0">
    <legend className="text-baobab-800 mb-2">{label}</legend>
    <div className="flex flex-wrap gap-2" role="radiogroup">
      {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => (
        <label key={n} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={n}
            checked={value === n}
            onChange={() => onChange(n)}
            className="sr-only peer"
          />
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-baobab-200 bg-white font-semibold text-baobab-700 transition-colors peer-checked:border-sunset-500 peer-checked:bg-sunset-500 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-sunset-300">
            {n}
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);

const Section: React.FC<{ title: string; hint?: string; children: React.ReactNode }> = ({ title, hint, children }) => (
  <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
    <h2 className="text-xl font-semibold text-baobab-800 mb-1">{title}</h2>
    {hint && <p className="text-sm text-gray-600 mb-3">{hint}</p>}
    {children}
  </section>
);

const Feedback: React.FC = () => {
  const [trip, setTrip] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [activities, setActivities] = useState<Record<string, number>>({});
  const [otherActivity, setOtherActivity] = useState('');
  const [recommend, setRecommend] = useState<number | undefined>();
  const [yesNo, setYesNo] = useState<Record<string, string>>({});
  const [favourite, setFavourite] = useState('');
  const [changeActivity, setChangeActivity] = useState('');
  const [bestMoment, setBestMoment] = useState('');
  const [improve, setImprove] = useState('');
  const [addActivity, setAddActivity] = useState('');
  const [nextTrips, setNextTrips] = useState<string[]>([]);
  const [nextOther, setNextOther] = useState('');
  const [testimonialConsent, setTestimonialConsent] = useState('no');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const toggleNext = (t: string) =>
    setNextTrips((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trip) {
      setError('Please choose the trip you were on.');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trip, name, contact, ratings, activities, otherActivity, recommend, yesNo,
          favourite, changeActivity, bestMoment, improve, addActivity,
          nextTrips, nextOther, testimonialConsent, website,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.success) throw new Error(body.error || 'Your feedback could not be saved.');
      setStatus('sent');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Your feedback could not be saved. Please try again.');
    }
  };

  if (status === 'sent') {
    return (
      <div className="min-h-screen py-28 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
          <CheckCircle className="w-14 h-14 text-safari-500 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold text-baobab-800 mb-2">Thank you for your feedback</h1>
          <p className="text-gray-700">
            We read every response and use it to plan the next trip. We hope to travel with you again soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-28 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-baobab-800 mb-3">Trip feedback</h1>
        <p className="text-lg text-gray-700 mb-8">
          Thank you for travelling with Now Now Tours &amp; Safaris. Tell us what worked and what we should do better.
          It takes about 5 minutes.
        </p>

        <form onSubmit={submit} className="grid gap-6" noValidate>
          <Section title="Your trip">
            <div className="grid gap-4">
              <label className="grid gap-1" htmlFor="fb-trip">
                <span className="font-medium text-baobab-800">Which trip were you on? *</span>
                <select id="fb-trip" className={inputClass} value={trip} onChange={(e) => setTrip(e.target.value)} required>
                  <option value="">Choose a trip</option>
                  {TRIPS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-1" htmlFor="fb-name">
                  <span className="font-medium text-baobab-800">Your name (optional)</span>
                  <input id="fb-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="grid gap-1" htmlFor="fb-contact">
                  <span className="font-medium text-baobab-800">Cell or email (optional)</span>
                  <input id="fb-contact" className={inputClass} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Only if you'd like a reply" />
                </label>
              </div>
            </div>
          </Section>

          {RATING_GROUPS.map((group, gi) => (
            <Section key={group.title} title={group.title} hint={gi === 0 ? '1 = very poor, 5 = excellent' : undefined}>
              {group.items.map((item) => (
                <Scale
                  key={item.key}
                  name={`r-${item.key}`}
                  label={item.label}
                  value={ratings[item.key]}
                  onChange={(v) => setRatings((r) => ({ ...r, [item.key]: v }))}
                />
              ))}
              {gi === 0 && (
                <Scale
                  name="recommend"
                  label="How likely are you to recommend Now Now to a friend? (0 = not at all, 10 = definitely)"
                  value={recommend}
                  min={0}
                  max={10}
                  onChange={setRecommend}
                />
              )}
            </Section>
          ))}

          <Section title="Activities" hint="Rate each activity you did. Skip any you didn't take part in.">
            {ACTIVITIES.map((a) => (
              <Scale
                key={a.key}
                name={`a-${a.key}`}
                label={a.label}
                value={activities[a.key]}
                onChange={(v) => setActivities((s) => ({ ...s, [a.key]: v }))}
              />
            ))}
            <div className="grid gap-4 mt-4">
              <label className="grid gap-1" htmlFor="fb-other-activity">
                <span className="font-medium text-baobab-800">Another activity you did (and how you'd rate it)</span>
                <input id="fb-other-activity" className={inputClass} value={otherActivity} onChange={(e) => setOtherActivity(e.target.value)} />
              </label>
              <label className="grid gap-1" htmlFor="fb-favourite">
                <span className="font-medium text-baobab-800">Which activity did you enjoy most?</span>
                <input id="fb-favourite" className={inputClass} value={favourite} onChange={(e) => setFavourite(e.target.value)} />
              </label>
              <label className="grid gap-1" htmlFor="fb-change">
                <span className="font-medium text-baobab-800">Which activity would you change or drop, and why?</span>
                <textarea id="fb-change" rows={3} className={inputClass} value={changeActivity} onChange={(e) => setChangeActivity(e.target.value)} />
              </label>
            </div>
          </Section>

          <Section title="The group and the rules">
            {YES_NO.map((q) => (
              <fieldset key={q.key} className="py-3 border-b border-baobab-100 last:border-0">
                <legend className="text-baobab-800 mb-2">{q.label}</legend>
                <div className="flex flex-wrap gap-2">
                  {['Yes', 'Partly', 'No'].map((opt) => (
                    <label key={opt} className="cursor-pointer">
                      <input
                        type="radio"
                        name={`yn-${q.key}`}
                        className="sr-only peer"
                        checked={yesNo[q.key] === opt}
                        onChange={() => setYesNo((s) => ({ ...s, [q.key]: opt }))}
                      />
                      <span className="inline-block rounded-lg border border-baobab-200 bg-white px-4 py-2 font-medium text-baobab-700 peer-checked:border-sunset-500 peer-checked:bg-sunset-500 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-sunset-300">
                        {opt}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </Section>

          <Section title="Tell us more">
            <div className="grid gap-4">
              <label className="grid gap-1" htmlFor="fb-best">
                <span className="font-medium text-baobab-800">The best moment of your trip</span>
                <textarea id="fb-best" rows={3} className={inputClass} value={bestMoment} onChange={(e) => setBestMoment(e.target.value)} />
              </label>
              <label className="grid gap-1" htmlFor="fb-improve">
                <span className="font-medium text-baobab-800">One thing we should do better next time</span>
                <textarea id="fb-improve" rows={3} className={inputClass} value={improve} onChange={(e) => setImprove(e.target.value)} />
              </label>
              <label className="grid gap-1" htmlFor="fb-add">
                <span className="font-medium text-baobab-800">An activity or stop you'd like us to add</span>
                <input id="fb-add" className={inputClass} value={addActivity} onChange={(e) => setAddActivity(e.target.value)} />
              </label>
              <fieldset>
                <legend className="font-medium text-baobab-800 mb-2">Where would you like to travel with us next?</legend>
                <div className="flex flex-wrap gap-2">
                  {NEXT.map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={nextTrips.includes(t)} onChange={() => toggleNext(t)} />
                      <span className="inline-block rounded-full border border-baobab-200 bg-white px-4 py-2 text-sm font-medium text-baobab-700 peer-checked:border-safari-500 peer-checked:bg-safari-500 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-safari-300">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
                <input
                  id="fb-next-other"
                  className={`${inputClass} mt-3`}
                  value={nextOther}
                  onChange={(e) => setNextOther(e.target.value)}
                  placeholder="Somewhere else?"
                  aria-label="Somewhere else"
                />
              </fieldset>
            </div>
          </Section>

          <Section title="Sharing your comments">
            <fieldset>
              <legend className="text-baobab-800 mb-2">May we quote your comments on our website and social media?</legend>
              <div className="grid gap-2">
                {[
                  { v: 'yes_named', l: 'Yes, with my first name' },
                  { v: 'yes_anonymous', l: 'Yes, but anonymously' },
                  { v: 'no', l: 'No' },
                ].map((o) => (
                  <label key={o.v} className="flex items-center gap-3 cursor-pointer text-baobab-800">
                    <input
                      type="radio"
                      name="testimonial"
                      checked={testimonialConsent === o.v}
                      onChange={() => setTestimonialConsent(o.v)}
                      className="h-4 w-4 accent-sunset-500"
                    />
                    {o.l}
                  </label>
                ))}
              </div>
            </fieldset>
          </Section>

          {/* Honeypot field, hidden from people */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="fb-website">Website</label>
            <input id="fb-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>

          {error && <p className="text-red-600 font-medium" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="justify-self-start px-8 py-3 bg-sunset-500 hover:bg-sunset-600 disabled:opacity-60 text-white rounded-lg font-semibold transition-colors"
          >
            {status === 'sending' ? 'Sending…' : 'Send feedback'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Feedback;
