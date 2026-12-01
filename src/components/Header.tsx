import React from 'react';
import { Palette, Sparkles, ExternalLink, ShieldCheck, Download } from 'lucide-react';

interface HeaderProps {
  onOpenBrandGuide: () => void;
  onQuickDownload: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBrandGuide, onQuickDownload }) => {
  return (
    <header className="border-b border-[#D6C3A5]/40 bg-[#F6F3EE]/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Left: Brand & Title */}
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-full bg-[#CDAE75]/15 border border-[#CDAE75]/40 flex items-center justify-center text-[#CDAE75] shadow-xs">
            <Palette className="w-5 h-5 text-[#CDAE75]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-brand font-semibold text-lg tracking-tight text-[#6F665B]">
                Pawdio<span className="text-[#CDAE75]">.</span>
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-[#CDAE75]/15 text-[#6F665B] border border-[#CDAE75]/30">
                Vector Brand Studio
              </span>
            </div>
            <p className="text-xs text-[#6F665B]/75 flex items-center gap-1.5 font-medium -mt-0.5">
              <span>Colorized from pawdiocorp.com</span>
              <span className="w-1 h-1 rounded-full bg-[#CDAE75]"></span>
              <span className="text-[#CDAE75] font-normal">designed for calm.</span>
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={onOpenBrandGuide}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6F665B] bg-[#FFFFFF] border border-[#D6C3A5]/60 hover:border-[#CDAE75] hover:text-[#4A433B] transition shadow-2xs"
            title="Inspect official brand tokens from pawdiocorp.com"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#CDAE75]" />
            <span className="hidden sm:inline">Brand Identity Spec</span>
            <span className="sm:hidden">Spec</span>
          </button>

          <a
            href="https://pawdiocorp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6F665B]/80 hover:text-[#6F665B] transition"
          >
            <span className="hidden md:inline">pawdiocorp.com</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </a>

          <button
            onClick={onQuickDownload}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-[#CDAE75] hover:bg-[#B89658] transition shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export SVG</span>
          </button>
        </div>
      </div>
    </header>
  );
};
