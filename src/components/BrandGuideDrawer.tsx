import React from 'react';
import { X, Check, Copy, ExternalLink, Sparkles } from 'lucide-react';
import { PAWDIO_BRAND_TOKENS } from '../data/pawdioVectors';

interface BrandGuideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandGuideDrawer: React.FC<BrandGuideDrawerProps> = ({ isOpen, onClose }) => {
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const tokens = [
    {
      name: 'Calm Gold',
      variable: '--calm-gold',
      hex: PAWDIO_BRAND_TOKENS.calmGold,
      rgb: 'rgb(205, 174, 117)',
      usage: 'Headphones, active accents, taglines, primary buttons, and calm highlight states.',
      contrast: 'Warm acoustic luxury',
    },
    {
      name: 'Pawdio Beige',
      variable: '--pawdio-beige',
      hex: PAWDIO_BRAND_TOKENS.pawdioBeige,
      rgb: 'rgb(214, 195, 165)',
      usage: 'Badge rings, secondary accents, scrollbar thumbs, subtle dividers.',
      contrast: 'Soft neutral acoustic framing',
    },
    {
      name: 'Soft Ivory',
      variable: '--soft-ivory',
      hex: PAWDIO_BRAND_TOKENS.softIvory,
      rgb: 'rgb(246, 243, 238)',
      usage: 'Light mode page background, badge fills, serene negative space.',
      contrast: 'Organic off-white canvas',
    },
    {
      name: 'Warm Gray',
      variable: '--warm-gray',
      hex: PAWDIO_BRAND_TOKENS.warmGray,
      rgb: 'rgb(111, 102, 91)',
      usage: 'Wordmark typography, body copy, icons, secondary button borders.',
      contrast: 'Earthy, high-legibility dark neutral',
    },
    {
      name: 'Dark Calm Gold',
      variable: '--calm-gold (dark)',
      hex: PAWDIO_BRAND_TOKENS.darkCalmGold,
      rgb: 'rgb(230, 200, 137)',
      usage: 'Glow states and vector elements on dark mode Zen Den backgrounds.',
      contrast: 'Luminous gold for dark canvas',
    },
    {
      name: 'Zen Slate Charcoal',
      variable: '--pure-white (dark)',
      hex: PAWDIO_BRAND_TOKENS.charcoalDark,
      rgb: 'rgb(26, 26, 26)',
      usage: 'Zen Den dark mode background canvas, soundproof enclosure depth.',
      contrast: 'Acoustic dark mode foundation',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end transition-opacity">
      <div className="w-full max-w-lg bg-[#FAF8F5] shadow-2xl h-full flex flex-col border-l border-[#D6C3A5]/50 animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#D6C3A5]/40 flex items-center justify-between bg-[#F6F3EE]">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-brand text-lg font-semibold text-[#6F665B]">Pawdio Brand Identity</h2>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#CDAE75]/20 text-[#6F665B]">
                pawdiocorp.com
              </span>
            </div>
            <p className="text-xs text-[#6F665B]/70 mt-0.5">
              Extracted directly from production CSS &amp; vector guidelines
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#6F665B]/70 hover:text-[#6F665B] hover:bg-[#D6C3A5]/20 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-[#6F665B]">
          {/* Mission Quote */}
          <div className="p-4 rounded-xl bg-white border border-[#D6C3A5]/40 shadow-xs">
            <p className="text-xs italic text-[#6F665B]/85 leading-relaxed">
              "Bringing calmness, comfort, and connection between pets and people through innovative sound and design."
            </p>
            <p className="text-[11px] font-medium text-[#CDAE75] mt-2">
              — Pawdio Corporation (Zen Den Soundproof Kennels)
            </p>
          </div>

          {/* Color Palette Tokens */}
          <div>
            <h3 className="font-brand text-sm font-semibold text-[#6F665B] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#CDAE75]" />
              Official Color Tokens
            </h3>

            <div className="space-y-3">
              {tokens.map((token) => (
                <div
                  key={token.hex}
                  className="p-3.5 rounded-xl bg-white border border-[#D6C3A5]/40 shadow-2xs flex items-center gap-3.5 hover:border-[#CDAE75] transition"
                >
                  <div
                    className="w-12 h-12 rounded-lg shadow-inner border border-black/10 shrink-0"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-brand text-sm font-medium text-[#6F665B]">{token.name}</h4>
                      <button
                        onClick={() => copyToClipboard(token.hex)}
                        className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-[#F6F3EE] text-[#6F665B] hover:bg-[#CDAE75]/20 hover:text-[#4A433B] transition"
                        title="Copy Hex Code"
                      >
                        {copiedHex === token.hex ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <span>{token.hex}</span>
                            <Copy className="w-2.5 h-2.5 opacity-60" />
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-[#6F665B]/70 mt-1 leading-snug">{token.usage}</p>
                    <p className="text-[10px] font-mono text-[#CDAE75] mt-0.5">{token.variable}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="p-4 rounded-xl bg-white border border-[#D6C3A5]/40 shadow-xs space-y-3">
            <h3 className="font-brand text-sm font-semibold text-[#6F665B]">Typography Standards</h3>
            <div className="space-y-2 text-xs">
              <div>
                <span className="font-semibold text-[#4A433B]">Display &amp; Headings:</span>{' '}
                <span className="font-brand text-[#CDAE75] font-medium">Poppins</span> (Geometric, friendly, modern)
              </div>
              <div>
                <span className="font-semibold text-[#4A433B]">Body &amp; Specs:</span>{' '}
                <span className="text-[#6F665B]">Inter</span> (Clean, high readability, optical baseline)
              </div>
              <div>
                <span className="font-semibold text-[#4A433B]">Wordmark Lockup:</span>{' '}
                <span>Lowercase bold geometric "pawdio" in Warm Gray with subtle tracking</span>
              </div>
              <div>
                <span className="font-semibold text-[#4A433B]">Official Tagline:</span>{' '}
                <span className="italic text-[#CDAE75]">"designed for calm."</span> (Medium weight, 2px letter-spacing)
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#D6C3A5]/40 bg-[#F6F3EE] flex items-center justify-between">
          <a
            href="https://pawdiocorp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#6F665B] hover:text-[#CDAE75] transition"
          >
            <span>Visit pawdiocorp.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-medium bg-[#6F665B] text-white hover:bg-[#4A433B] transition"
          >
            Close Spec
          </button>
        </div>
      </div>
    </div>
  );
};
