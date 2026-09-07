import React from 'react';
import { ExternalLink, MessageCircle, AtSign, Instagram, Github, Code, Sparkles, Gamepad2 } from 'lucide-react';

export const DeveloperBanner: React.FC = () => {
  return (
    <div id="developer-top-banner" className="bg-gradient-to-r from-emerald-950 via-[#0a141f] to-amber-950 border-b border-emerald-800/40 text-xs py-2 px-4 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-300 font-medium">
            Produced by <strong className="text-white font-semibold">Fahad Mohamed</strong> • <span className="text-emerald-400 font-semibold">Gamesiteonline</span>
          </span>
          <span className="hidden sm:inline-block text-slate-500">|</span>
          <span className="hidden sm:inline-block text-slate-400">
            Grand Theft Auto: San Andreas Interactive Compendium
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            id="banner-whatsapp-link"
            href="https://whatsapp.com/channel/0029VbChyDUI1rcht5jajL3q"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-emerald-400 transition flex items-center gap-1 font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden md:inline">WhatsApp Channel</span>
          </a>
          <a
            id="banner-github-link"
            href="https://github.com/gamesiteonline"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-white transition flex items-center gap-1 font-medium"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden md:inline">GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const DeveloperFooter: React.FC = () => {
  return (
    <footer id="developer-footer" className="bg-[#06080e] border-t border-emerald-900/50 pt-12 pb-16 px-4 text-slate-400 relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute inset-0 gta-scanlines opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          
          {/* Column 1: Project Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-900/50 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-gta-heading text-white tracking-wide">
                  Grand Theft Auto: San Andreas
                </h3>
                <p className="text-xs text-emerald-400 font-mono">
                  Master Mission & 3D Weapons Compendium
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              An exhaustive digital manual dedicated to explaining all 100+ storyline missions, 
              ballistic arms, and tactical strategies across Los Santos, San Fierro, and Las Venturas 
              with interactive 3D weapon inspections.
            </p>

            <div className="pt-2 text-xs text-slate-500">
              GTA San Andreas is a trademark of Rockstar Games / Take-Two Interactive. 
              This compendium is an educational interactive documentation and fan guide.
            </div>
          </div>

          {/* Column 2: Lead Developer */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5" />
              Developer & Production
            </h4>
            
            <div className="space-y-1.5">
              <p className="text-base font-bold text-white">
                Fahad Mohamed
              </p>
              <p className="text-xs text-amber-400 font-medium">
                Lead Architect & Interactive Designer
              </p>
              <div className="inline-block px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono mt-1">
                Company: <span className="text-emerald-400 font-semibold">Gamesiteonline</span>
              </div>
            </div>
          </div>

          {/* Column 3: Social & Community Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Official Social Channels
            </h4>

            <div className="flex flex-col gap-2">
              <a
                id="footer-whatsapp-link"
                href="https://whatsapp.com/channel/0029VbChyDUI1rcht5jajL3q"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-emerald-400 transition bg-slate-900/60 hover:bg-slate-900 p-2 rounded-lg border border-slate-800"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <div className="flex-1 truncate">
                  <div className="font-semibold text-white">WhatsApp Channel</div>
                  <div className="text-[10px] text-slate-500 truncate">Join community updates</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>

              <a
                id="footer-threads-link"
                href="https://www.threads.com/@ard.sing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-amber-400 transition bg-slate-900/60 hover:bg-slate-900 p-2 rounded-lg border border-slate-800"
              >
                <AtSign className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div className="flex-1 truncate">
                  <div className="font-semibold text-white">Threads</div>
                  <div className="text-[10px] text-slate-500 truncate">@ard.sing</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>

              <a
                id="footer-instagram-link"
                href="https://www.instagram.com/ard.sing?igsh=NnQ3ZWVmYXh4b2Zn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-pink-400 transition bg-slate-900/60 hover:bg-slate-900 p-2 rounded-lg border border-slate-800"
              >
                <Instagram className="w-4 h-4 text-pink-400 flex-shrink-0" />
                <div className="flex-1 truncate">
                  <div className="font-semibold text-white">Instagram</div>
                  <div className="text-[10px] text-slate-500 truncate">@ard.sing</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>

              <a
                id="footer-github-link"
                href="https://github.com/gamesiteonline"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-300 hover:text-white transition bg-slate-900/60 hover:bg-slate-900 p-2 rounded-lg border border-slate-800"
              >
                <Github className="w-4 h-4 text-slate-300 flex-shrink-0" />
                <div className="flex-1 truncate">
                  <div className="font-semibold text-white">GitHub</div>
                  <div className="text-[10px] text-slate-500 truncate">github.com/gamesiteonline</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-300">Gamesiteonline</strong>. Designed & Developed by <strong className="text-emerald-400">Fahad Mohamed</strong>.
          </div>
          <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px]">
            <span>SAN ANDREAS 1992</span>
            <span>•</span>
            <span>THREE.JS 3D WEAPONS</span>
            <span>•</span>
            <span>PRO WALKTHROUGHS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
