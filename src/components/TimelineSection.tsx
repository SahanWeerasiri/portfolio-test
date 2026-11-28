"use client";

import React from "react";
import { sound } from "@/lib/sound";
import { Scroll, Award, Calendar, MapPin, Briefcase, GraduationCap } from "lucide-react";

interface CampaignRole {
  period: string;
  title: string;
  guild: string;
  location: string;
  type: "work" | "education";
  badge: string;
  achievements: string[];
}

const CAMPAIGN_LORE: CampaignRole[] = [
  {
    period: "2024 - Present",
    title: "Staff Full-Stack Architect",
    guild: "Mythic Systems Guild",
    location: "San Francisco, CA (Remote)",
    type: "work",
    badge: "ARCHMAGE",
    achievements: [
      "Led technical strategy for real-time edge processing serving 10M+ daily events with 99.99% availability.",
      "Spearheaded migration to Next.js App Router and Turbopack, cutting bundle size by 42% and build times by 65%.",
      "Mentored a squadron of 12 junior and mid-level software engineers through code reviews and architecture katas.",
    ],
  },
  {
    period: "2022 - 2024",
    title: "Senior Full-Stack Engineer",
    guild: "Nexus Scale Labs",
    location: "New York, NY",
    type: "work",
    badge: "VETERAN",
    achievements: [
      "Designed and deployed event-driven microservices processing over $40M in transaction volume.",
      "Engineered automated caching layer with Redis & SQLite saving $120,000 in monthly database compute credits.",
      "Architected developer design system components adopted across 14 enterprise micro-frontends.",
    ],
  },
  {
    period: "2020 - 2022",
    title: "Full-Stack Developer",
    guild: "Pixel Forge Interactive",
    location: "Austin, TX",
    type: "work",
    badge: "JOURNEYMAN",
    achievements: [
      "Shipped 8 production web applications using React, Node.js, and PostgreSQL for seed and Series A clients.",
      "Implemented automated CI/CD pipelines reducing deployment friction from 45 minutes to 4 minutes.",
      "Crafted custom Canvas interactive widgets and responsive UI components with sub-60fps rendering.",
    ],
  },
  {
    period: "2016 - 2020",
    title: "B.S. in Computer Science",
    guild: "University of Technology (CS Academy)",
    location: "Honor Graduate",
    type: "education",
    badge: "SCHOLAR",
    achievements: [
      "Concentrations: Distributed Systems, Compiler Design, and Artificial Intelligence.",
      "First Place Champion at the 2019 National Hackathon Tournament.",
      "President of the Competitive Coding & Game Dev Society.",
    ],
  },
];

export default function TimelineSection() {
  return (
    <section id="chronicles" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="text-xs font-mono text-purple-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <Scroll className="w-4 h-4" />
          <span>GUILD EXPEDITIONS & BATTLE LOGS</span>
        </div>
        <h2 className="text-3xl font-black font-mono tracking-tight text-white">
          CAMPAIGN <span className="text-purple-400">CHRONICLES</span>
        </h2>
        <p className="text-slate-400 text-sm mt-1 max-w-xl">
          Historical records of guild services, architectural victories, and high academy honors.
        </p>
      </div>

      <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-6 space-y-8 pl-6 sm:pl-8">
        {CAMPAIGN_LORE.map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline node icon */}
            <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-purple-400 flex items-center justify-center text-[10px] group-hover:scale-125 group-hover:border-amber-400 transition-all shadow-md">
              {item.type === "work" ? (
                <Briefcase className="w-3 h-3 text-purple-300" />
              ) : (
                <GraduationCap className="w-3 h-3 text-cyan-300" />
              )}
            </div>

            {/* Campaign Card */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900/90 hover:border-purple-500/40 p-5 transition-all duration-200 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-bold font-mono text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-amber-400/90 mb-3">
                <span className="font-bold">{item.guild}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {item.location}
                </span>
              </div>

              <ul className="space-y-1.5 text-xs text-slate-300">
                {item.achievements.map((ach, achIdx) => (
                  <li key={achIdx} className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold">›</span>
                    <span className="leading-relaxed">{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
