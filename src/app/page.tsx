"use client";

import React from 'react';
import Image from 'next/image';

// --- Types & Constants ---
interface NavItem {
  name: string;
  href: string;
}

interface Skill {
  name: string;
  color: string;
}

interface Service {
  title: string;
  desc: string;
  accent: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'home', href: 'home' },
  { name: 'about', href: 'about' },
  { name: 'skills', href: 'skills' },
  { name: 'experience', href: 'experience' },
  { name: 'services', href: 'services' },
  { name: 'contact', href: 'contact' },
];

const SKILLS: Skill[] = [
  { name: 'PyTorch', color: 'from-orange-500 to-red-500' },
  { name: 'Next.js', color: 'from-blue-400 to-emerald-400' },
  { name: 'TensorFlow', color: 'from-yellow-400 to-orange-600' },
  { name: 'TypeScript', color: 'from-blue-600 to-cyan-400' },
  { name: 'LangChain', color: 'from-green-400 to-cyan-500' },
  { name: 'OpenAI API', color: 'from-purple-500 to-blue-500' },
  { name: 'Tailwind', color: 'from-cyan-400 to-blue-500' },
  { name: 'Python', color: 'from-blue-500 to-yellow-500' },
];

const SERVICES: Service[] = [
  { title: "LLM Fine-tuning", desc: "Optimizing pre-trained models for domain-specific tasks.", accent: "bg-fuchsia-500" },
  { title: "AI Web Solutions", desc: "Integrating AI backends with high-performance frontends.", accent: "bg-cyan-500" },
  { title: "Data Engineering", desc: "Building robust pipelines for model training.", accent: "bg-violet-500" }
];

export default function Portfolio() {
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 selection:bg-fuchsia-500/30 font-sans scroll-smooth overflow-x-hidden">
      
      {/* Dynamic Background Blurs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter">
            <span className="bg-linear-to-r from-violet-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              SAJID.AI
            </span>
          </div>
          <ul className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="capitalize text-gray-400 hover:text-white transition-colors text-xs font-bold tracking-[0.2em]"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32">
        
        {/* Hero Section */}
        <section id="home" className="py-20 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">Available for Innovation</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter">
              The Art of <br /> 
              <span className="bg-linear-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                Intelligence.
              </span>
            </h1>

            <p className="text-gray-400 max-w-lg text-lg leading-relaxed border-l-2 border-white/5 pl-6">
              I&apos;m Sajid, a developer merging neural architecture with high-end web design to create 
              the next generation of digital experiences.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="relative group px-8 py-4 rounded-full font-bold overflow-hidden transition-all"
              >
                <span className="absolute inset-0 bg-linear-to-r from-violet-600 to-fuchsia-600 group-hover:scale-105 transition-transform" />
                <span className="relative text-white">Start a Project</span>
              </button>
              <button className="px-8 py-4 rounded-full font-bold border border-white/10 hover:bg-white/5 transition-all">
                Download CV
              </button>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-tr from-violet-600 via-cyan-400 to-fuchsia-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden bg-[#111] border border-white/10">
              <Image 
                src="/sajid.jpeg" 
                alt="Sajid" 
                fill 
                priority
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section id="skills" className="py-24">
          <h3 className="text-sm font-black tracking-[0.3em] uppercase text-gray-500 mb-12 italic">// Tech Stack</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="group relative p-px rounded-xl overflow-hidden transition-all">
                <div className={`absolute inset-0 bg-linear-to-r ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative bg-[#0a0a0a] p-6 rounded-xl h-full border border-white/5">
                  <h4 className="font-bold text-lg group-hover:text-white transition-colors">{skill.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services / Expertise */}
        <section id="services" className="py-24">
          <div className="grid md:grid-cols-3 gap-12">
            {SERVICES.map((service, i) => (
              <div key={i} className="space-y-6">
                <div className={`h-1 w-12 ${service.accent}`} />
                <h4 className="text-2xl font-bold">{service.title}</h4>
                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-32 relative overflow-hidden rounded-4xl bg-linear-to-b from-white/5 to-transparent border border-white/5 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-fuchsia-500 to-transparent" />
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Let&apos;s build something <br/> <span className="italic text-gray-400 underline decoration-violet-500/50">extraordinary.</span></h2>
            <a href="mailto:hello@sajid.ai" className="text-xl md:text-2xl font-mono text-cyan-400 hover:text-fuchsia-400 transition-colors">
              hello@sajid.ai
            </a>
        </section>

      </main>

      <footer className="py-12 mt-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-[10px] font-bold tracking-widest uppercase">
          <p>© {new Date().getFullYear()} SAJID — ALL RIGHTS RESERVED</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Github</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}