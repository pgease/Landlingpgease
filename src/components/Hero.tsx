import { useState } from 'react';
import { ArrowRight, Play, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroProps {
  onBookDemo: () => void;
}

export default function Hero({ onBookDemo }: HeroProps) {
  const [searchCity, setSearchCity] = useState('');

  return (
    <section className="relative pt-24 pb-16 md:pt-28 md:pb-20 hero-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left — Copy */}
          <div className="col-span-1 lg:col-span-7 max-w-[44rem] min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[#008080] text-xs font-semibold mb-5 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#008080] animate-pulse" />
              Just launched · Only for PGs &amp; Hostels
            </div>

            {/* Fallback headline: "India's dedicated PG & hostel management software" */}
            <h1 className="text-[1.85rem] sm:text-4xl lg:text-[2.3rem] xl:text-[2.55rem] font-extrabold text-slate-900 leading-[1.2] tracking-tight mb-5">
              India&apos;s first &amp; only <span className="gradient-text">dedicated</span>
              <br className="hidden sm:block" />{' '}
              PG &amp; Hostel Management Software
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-2.5 max-w-xl">
              Built dedicatedly for PG &amp; hostel owners — not for rentals, apartments, hotels or guest houses.
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#008080] mb-6">
              Run your PG business like a business, not a headache.
            </p>

            {/* Single Price Chip in Hero */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-xl bg-teal-50/90 border border-teal-200 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800">
                <span>
                  <span className="line-through text-slate-400 mr-1.5">₹49</span>
                  <span className="text-[#008080] font-extrabold">₹29</span> per bed/month
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-emerald-700 font-bold">Free for tenants</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href="#pricing"
                className="inline-flex justify-center items-center gap-2 bg-[#008080] text-white px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-[#006B6B] transition-all shadow-lg shadow-teal-700/20"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex justify-center items-center gap-2 bg-white text-slate-700 px-7 py-3.5 rounded-xl text-base font-semibold border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer"
              >
                <Play className="h-4 w-4 text-[#008080]" />
                Book FREE Demo
              </button>
            </div>

            {/* Tenant Quick PG Finder Box */}
            <div className="p-2.5 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center gap-2 max-w-xl">
              <div className="flex-1 w-full flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200">
                <MapPin className="w-4 h-4 text-[#008080] shrink-0" />
                <select
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  aria-label="Select city to find PGs"
                  className="bg-transparent text-xs font-semibold text-slate-700 outline-none w-full cursor-pointer"
                >
                  <option value="">Find PGs across all cities</option>
                  <option value="Noida">Noida</option>
                  <option value="Gurgaon">Gurugram</option>
                  <option value="Delhi">Delhi</option>
                </select>
              </div>

              <Link
                to={searchCity ? `/find-properties?city=${searchCity}` : '/find-properties'}
                className="w-full sm:w-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Find Properties</span>
              </Link>
            </div>
          </div>

          {/* Right — Ease Buddy Mascot */}
          <div className="col-span-1 lg:col-span-5 relative flex justify-center lg:justify-end min-w-0">
            <div className="relative flex flex-col items-center max-w-full">
              {/* Soft teal radial glow behind mascot */}
              <div
                aria-hidden="true"
                className="absolute inset-0 m-auto w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[radial-gradient(circle,rgba(0,128,128,0.18)_0%,rgba(20,184,166,0.08)_50%,transparent_72%)] blur-xl pointer-events-none"
              />

              {/* Speech bubble */}
              <div className="relative z-10 mb-2 rounded-2xl bg-white border border-teal-200 px-4 py-2 shadow-md text-xs sm:text-sm font-bold text-slate-800">
                Hi! I&apos;m Ease Buddy 👋
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-teal-200 rotate-45" />
              </div>

              <img
                src="/mascot/ease-buddy-hero.jpg"
                alt="Ease Buddy, the friendly PG Ease mascot for PG and hostel owners"
                className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-contain mix-blend-multiply select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
