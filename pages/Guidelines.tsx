import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Clock, Wine, ShoppingBag, Package, Moon, Users, Utensils, Heart,
  FileText, Wallet, Smartphone, Shirt, Bus, Mountain, CheckSquare,
} from 'lucide-react';

type Block = { icon: React.ElementType; title: string; points: string[] };

const RULES: Block[] = [
  {
    icon: Clock,
    title: 'Time management',
    points: [
      'Be at the departure point at least 30 minutes before departure. The meeting time is the departure time.',
      'The bus waits a maximum of 15 minutes. After that it leaves, and catching up is at your own cost.',
      'When an activity ends, come straight back to the bus. In Cape Town every activity is booked back to back, so one late person makes the whole group late.',
    ],
  },
  {
    icon: Wine,
    title: 'Alcohol',
    points: [
      'You are welcome to enjoy a drink, but drink responsibly.',
      'No drinking to the point where you cause problems for the group, the driver, the accommodation or yourself.',
      'No open alcohol on the bus unless the team says it is allowed for that leg.',
    ],
  },
  {
    icon: ShoppingBag,
    title: 'Shopping',
    points: [
      'Keep to the shopping times given. When time is up, return to the bus.',
      'Be mindful of the group: the trip runs on one schedule and everyone has paid for the same activities.',
      'Keep an eye on the luggage space. Large purchases must fit on the bus and trailer.',
    ],
  },
  {
    icon: Package,
    title: 'Buying for people back home',
    points: [
      'If family or friends in Namibia want you to buy something, get their list before the trip.',
      'Ask them to send the money before you leave, not while you are in the shop.',
      'No late calls from the shop asking for more money or changing the list. It keeps the group waiting.',
    ],
  },
  {
    icon: Moon,
    title: 'Clubbing and nightlife',
    points: [
      'Every night out has a curfew, announced by the team on the day.',
      'NowNow transport back to the accommodation leaves at curfew only.',
      'If you stay after curfew, you get yourself back with your own Uber, at your own cost and risk.',
      'Use the buddy system: arrive together and leave together. Tell the team if you are staying on, so nobody is left at the club.',
    ],
  },
  {
    icon: Users,
    title: 'Visits and extra trips',
    points: [
      'Visiting family or friends, or planning your own outing? Tell the team at least one day ahead.',
      'Your plans must not delay or inconvenience the group.',
      'Do not bring the whole group along, and visitors may only join group activities with approval from the team.',
      'Extra trips are at your own cost and your own risk.',
    ],
  },
  {
    icon: Heart,
    title: 'General conduct',
    points: [
      'Respect fellow travellers, the driver, the team, accommodation staff and local people.',
      'Look after your own belongings, documents and money.',
      'Keep the bus and the accommodation clean.',
      'Serious or repeated misconduct can lead to removal from the trip without a refund.',
    ],
  },
];

const MEALS = [
  { meal: 'Group braai', who: "Covered by each traveller's braai contribution" },
  { meal: 'Dinners', who: 'Your own cost' },
  { meal: 'Other meals', who: 'As set out in your trip itinerary' },
];

const PACKING: Block[] = [
  {
    icon: FileText,
    title: 'Documents',
    points: [
      'Passport, valid for the whole trip, with blank pages for stamps',
      'Namibian ID card',
      'Photocopies of your passport and ID, kept separate from the originals',
      'Your signed indemnity form',
      'Medical aid card and travel insurance details, if you have them',
      'Emergency contact numbers written down',
    ],
  },
  {
    icon: Wallet,
    title: 'Money',
    points: [
      'A bank card that works in South Africa, such as FNB. Make sure your card and spending limit will cover what you plan to spend.',
      'Budget for dinners, shopping and any extra activities',
      'Money for your braai contribution',
    ],
  },
  {
    icon: Smartphone,
    title: 'Phone',
    points: [
      'Join the trip WhatsApp group',
      "Save your emergency contacts and the team leader's number",
    ],
  },
  {
    icon: Shirt,
    title: 'Clothes and essentials',
    points: [
      'Clothes for warm days and cool, windy evenings',
      'Light jacket or windbreaker',
      'Comfortable takkies with good grip',
      'Sandals or slides for the beach, swimwear and a towel',
      'One outfit for a night out',
      'Small daypack for activities, and toiletries',
      'Personal medication for the whole trip. Tell the team about any prescription medication.',
    ],
  },
  {
    icon: Bus,
    title: 'Bus and departure day',
    points: [
      'Snacks, wet wipes and hand sanitiser',
      'Arrive at least 30 minutes before departure',
      'Label your luggage with your name and cell number',
      'Passport, documents and medication in your day pack',
    ],
  },
  {
    icon: CheckSquare,
    title: 'Optional extras',
    points: [
      'Power bank, phone charger and a multi-plug adaptor',
      'Hat or cap, sunglasses and sunscreen',
      'Water bottle (you can also buy water along the way)',
      'Neck pillow, a light blanket, headphones and something to read or watch',
    ],
  },
];

const ACTIVITIES = [
  { name: 'Table Mountain hike', bring: 'Takkies with grip, a hat or sunscreen, water, snacks, a windbreaker, a power bank and a small backpack. The top is colder and windier than the city.' },
  { name: 'Boat cruise', bring: 'A jacket, plus an extra layer in case it gets cold, and sunglasses. Take seasickness tablets beforehand if you need them.' },
  { name: 'Wine tasting', bring: 'Your ID or passport, always. Over-18s only.' },
  { name: 'Strawberry picking', bring: 'A hat, and shoes that can get dirty or slides.' },
  { name: 'Beach', bring: 'Swimwear, a towel, sunscreen and slides.' },
  { name: 'Night out', bring: 'ID, a small bag, cash or card for an Uber. Know the curfew and the pickup point.' },
]

const Card: React.FC<{ block: Block; index: number }> = ({ block, index }) => {
  const Icon = block.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sunset-100 text-sunset-600">
          <Icon className="w-5 h-5" />
        </span>
        <h3 className="text-lg font-semibold text-baobab-800">{block.title}</h3>
      </div>
      <ul className="space-y-2 text-gray-700">
        {block.points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-safari-500" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Guidelines: React.FC = () => (
  <div className="min-h-screen py-28 px-4">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-baobab-800 mb-3">Trip rules and packing guide</h1>
        <p className="text-lg text-gray-700 mb-6 max-w-3xl">
          These rules keep the trip safe, on time and fun for everyone. By booking with NowNow Tours &amp; Safaris you
          agree to follow them. Please read them before you travel.
        </p>
        <nav className="flex flex-wrap gap-3 mb-12">
          <a href="#rules" className="px-5 py-2 rounded-full bg-sunset-500 text-white font-medium hover:bg-sunset-600">Trip rules</a>
          <a href="#packing" className="px-5 py-2 rounded-full bg-safari-500 text-white font-medium hover:bg-safari-600">What to bring</a>
          <Link to="/feedback" className="px-5 py-2 rounded-full border border-baobab-300 text-baobab-700 font-medium hover:bg-baobab-50">Give feedback</Link>
        </nav>
      </motion.div>

      <section id="rules" className="scroll-mt-28">
        <h2 className="text-2xl font-semibold text-baobab-800 mb-6">Trip rules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RULES.map((b, i) => <Card key={b.title} block={b} index={i} />)}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sunset-100 text-sunset-600">
                <Utensils className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-semibold text-baobab-800">Meals</h3>
            </div>
            <dl className="divide-y divide-baobab-100">
              {MEALS.map((m) => (
                <div key={m.meal} className="py-2 grid grid-cols-3 gap-2">
                  <dt className="font-medium text-baobab-800">{m.meal}</dt>
                  <dd className="col-span-2 text-gray-700">{m.who}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="packing" className="scroll-mt-28 mt-16">
        <h2 className="text-2xl font-semibold text-baobab-800 mb-2">What to bring</h2>
        <p className="text-gray-700 mb-6">Tick these off before departure day. The optional extras are nice to have, not required. The activity list below is suggestions only.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKING.map((b, i) => <Card key={b.title} block={b} index={i} />)}
        </div>

        <h3 className="text-xl font-semibold text-baobab-800 mt-12 mb-4 flex items-center gap-2">
          <Mountain className="w-5 h-5 text-safari-600" /> Activity by activity
        </h3>
        <div className="bg-white rounded-2xl shadow-lg divide-y divide-baobab-100">
          {ACTIVITIES.map((a) => (
            <div key={a.name} className="p-5 md:grid md:grid-cols-4 md:gap-4">
              <p className="font-semibold text-baobab-800 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-sunset-500 flex-none" /> {a.name}
              </p>
              <p className="md:col-span-3 text-gray-700 mt-1 md:mt-0">{a.bring}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16 bg-gradient-to-r from-safari-500 to-earth-500 rounded-2xl p-8 text-white">
        <h2 className="text-2xl mb-3 font-semibold">Questions before you travel?</h2>
        <p className="text-lg mb-6">Message the NowNow team on WhatsApp and we'll help.</p>
        <a
          href="https://wa.me/264814525199?text=Hi! I have a question about the trip rules"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-white text-safari-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  </div>
);

export default Guidelines;
