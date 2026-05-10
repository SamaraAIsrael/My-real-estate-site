import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Home, KeyRound, MapPin, Phone, Mail, Star, ArrowRight, CheckCircle2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const navItems = ["Home", "Search", "About", "Services", "Communities", "Contact"]; 

const communities = [
  "Atlanta",
  "Decatur",
  "Stone Mountain",
  "Stockbridge",
  "McDonough",
  "Conyers",
];


const services = [
  {
    icon: Home,
    title: "Listing Strategy",
    copy:
      "Preparation guidance, pricing insight, presentation planning, and market positioning designed to help sellers compete with confidence.",
  },
  {
    icon: Search,
    title: "Buyer Representation",
    copy:
      "Focused property searches, tour coordination, offer strategy, and contract support for buyers who want clarity and strong advocacy.",
  },
  {
    icon: KeyRound,
    title: "Relocation & Investment Support",
    copy:
      "Local market guidance, neighborhood insight, and practical support for clients evaluating Georgia homes from near or far.",
  },
];

export default function RealEstateLuxuryWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-stone-950/90 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="group">
            <div className="text-xs uppercase tracking-[0.45em] text-amber-200">Boardwalk Realty</div>
            <div className="font-serif text-2xl tracking-wide">Samara Israel</div>
          </a>

          <nav className="hidden items-center gap-7 text-sm uppercase tracking-[0.22em] lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-amber-200">
                {item}
              </a>
            ))}
          </nav>

          <Button className="hidden rounded-full bg-amber-200 px-6 text-stone-950 hover:bg-amber-100 lg:inline-flex">
            Schedule a Consultation
          </Button>

          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-stone-950 px-5 py-5 lg:hidden">
            <div className="grid gap-4 text-sm uppercase tracking-[0.22em]">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="home">
        <section className="relative flex min-h-screen items-center overflow-hidden bg-stone-950 pt-24 text-white">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=80"
              alt="Luxury home exterior"
              className="h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/65 to-stone-950/20" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="mb-5 text-xs uppercase tracking-[0.55em] text-amber-200">Georgia Real Estate</p>
              <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
                Find the home that fits your life, your goals, and your next chapter.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200">
                Elevated guidance for buyers and sellers across Metro Atlanta, combining local market knowledge, professional poise, and attentive communication from first conversation to closing.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="rounded-full bg-amber-200 px-8 text-stone-950 hover:bg-amber-100">
                  Start Your Home Search <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-white/40 bg-white/5 px-8 text-white hover:bg-white/15">
                  Request Home Value
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur"
            >
              <div className="rounded-[1.5rem] bg-white p-5 text-stone-950">
                <p className="text-xs uppercase tracking-[0.35em] text-stone-500">Property Search</p>
                <h2 className="mt-2 font-serif text-3xl">Find your perfect property</h2>
                <div className="mt-6 grid gap-3">
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="City, neighborhood, or ZIP" />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <select className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300">
                      <option>Price Range</option>
                      <option>$250K - $400K</option>
                      <option>$400K - $650K</option>
                      <option>$650K+</option>
                    </select>
                    <select className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300">
                      <option>Beds</option>
                      <option>2+</option>
                      <option>3+</option>
                      <option>4+</option>
                    </select>
                  </div>
                  <Button className="mt-2 rounded-full bg-stone-950 py-6 text-white hover:bg-stone-800">
                    Search Homes
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-white py-20" id="search">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-amber-700">Defined by Service & Expertise</p>
                <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">A real estate experience built around clarity, preparation, and results.</h2>
              </div>
              <p className="text-lg leading-8 text-stone-600">
                Whether preparing to sell, relocating, investing, or searching for your next home, Samara provides steady guidance, clear communication, and practical market insight throughout the process. The goal is simple: help clients make confident decisions and move forward with less stress.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-stone-100 py-20" id="about">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80"
                alt="Elegant home interior"
                className="h-[560px] w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-amber-700">Meet Samara</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Georgia real estate guidance backed by experience and care.</h2>
              <p className="mt-6 text-lg leading-8 text-stone-700">
                Having lived in Georgia since early childhood, Samara brings deep familiarity with the area and a practical understanding of what matters to homeowners, buyers, and families. After a career in multi-family and single-family property management, she transitioned into residential real estate sales in 2005.
              </p>
              <p className="mt-4 text-lg leading-8 text-stone-700">
                Her approach blends market knowledge, professional poise, emotional intelligence, and consistent communication. She embraces technology as a tool to help clients assess the market in real time while still providing the personal guidance that makes the experience feel supported.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {["Residential Sales Since 2005", "Listing Preparation Strategy", "Buyer & Seller Representation", "Metro Atlanta Market Insight"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <CheckCircle2 className="h-5 w-5 text-amber-700" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20" id="services">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs uppercase tracking-[0.45em] text-amber-700">Services</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">Buy, sell, or move with a stronger strategy.</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {services.map(({ icon: Icon, title, copy }) => (
                <Card key={title} className="rounded-[2rem] border-stone-200 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-stone-950 text-amber-200">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-2xl">{title}</h3>
                    <p className="mt-4 leading-7 text-stone-600">{copy}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-stone-950 py-20 text-white" id="communities">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-amber-200">Communities</p>
                <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Explore Metro Atlanta and surrounding areas.</h2>
                <p className="mt-6 leading-8 text-stone-300">
                  From established neighborhoods to growing suburban markets, receive guidance tailored to your lifestyle, budget, commute, and long-term goals.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {communities.map((community) => (
                  <a key={community} href="#contact" className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                    <MapPin className="mb-5 h-6 w-6 text-amber-200" />
                    <div className="font-serif text-2xl">{community}</div>
                    <div className="mt-3 flex items-center text-sm uppercase tracking-[0.2em] text-stone-300 group-hover:text-amber-200">
                      View Area <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20" id="contact">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-amber-700">Home Value</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Want to know what your home could sell for?</h2>
              <p className="mt-6 text-lg leading-8 text-stone-600">
                Request a no-obligation home value review and receive practical insight into your current market position, pricing considerations, and preparation opportunities.
              </p>
              <div className="mt-8 space-y-4 text-stone-700">
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-amber-700" /> 404.000.0000</div>
                <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-amber-700" /> samara@example.com</div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-amber-700" /> Metro Atlanta, Georgia</div>
              </div>
            </div>

            <Card className="rounded-[2rem] border-stone-200 shadow-xl">
              <CardContent className="p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="First Name*" />
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="Last Name*" />
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300 sm:col-span-2" placeholder="Property Address*" />
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="City*" />
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="Zip Code*" />
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="Email*" />
                  <input className="rounded-full border border-stone-200 px-5 py-4 outline-none focus:border-amber-300" placeholder="Phone" />
                </div>
                <label className="mt-5 flex gap-3 text-sm leading-6 text-stone-600">
                  <input type="checkbox" className="mt-1" />
                  I agree to be contacted by Samara Israel via call, email, and text. To opt out, reply STOP at any time.
                </label>
                <Button className="mt-6 w-full rounded-full bg-stone-950 py-6 text-white hover:bg-stone-800">
                  Request My Home Value
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="bg-amber-100 py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:px-8">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm">
              <h3 className="font-serif text-3xl">Looking to buy?</h3>
              <p className="mt-3 text-stone-600">Get a focused search strategy and guidance before you tour.</p>
              <Button variant="link" className="mt-4 px-0 text-stone-950">Start Buying Plan <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
            <div className="rounded-[2rem] bg-stone-950 p-8 text-white shadow-sm">
              <h3 className="font-serif text-3xl">Time to sell?</h3>
              <p className="mt-3 text-stone-300">Prepare, price, and position your home for the market.</p>
              <Button variant="link" className="mt-4 px-0 text-amber-200">Start Selling Plan <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3 lg:px-8">
          <div>
            <div className="text-xs uppercase tracking-[0.45em] text-amber-200">Boardwalk Realty</div>
            <div className="mt-2 font-serif text-2xl">Samara Israel</div>
            <p className="mt-4 max-w-sm leading-7 text-stone-300">
              Real estate guidance for buyers and sellers throughout Metro Atlanta and surrounding Georgia communities.
            </p>
          </div>
          <div>
            <h4 className="font-semibold uppercase tracking-[0.2em] text-stone-300">Navigation</h4>
            <div className="mt-4 grid gap-2 text-stone-400">
              {navItems.slice(0, 6).map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-amber-200">{item}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold uppercase tracking-[0.2em] text-stone-300">Compliance</h4>
            <p className="mt-4 leading-7 text-stone-400">
              Equal Housing Opportunity. Information deemed reliable but not guaranteed. Buyers and sellers should independently verify property details and consult appropriate professionals.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-5 pt-6 text-sm text-stone-500 lg:px-8">
          © 2026 Samara Israel. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
