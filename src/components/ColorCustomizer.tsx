import React from 'react';
import { Sliders, Link, Unlink, RotateCcw, Sparkles, Circle, Type, Eye } from 'lucide-react';
import { LogoCustomization } from '../types';
import { PAWDIO_BRAND_TOKENS } from '../data/pawdioVectors';

interface ColorCustomizerProps {
  customization: LogoCustomization;
  onChange: (updated: Partial<LogoCustomization>) => void;
  onReset: () => void;
}

const BRAND_SWATCHES = [
  { name: 'Calm Gold', hex: PAWDIO_BRAND_TOKENS.calmGold },
  { name: 'Pawdio Beige', hex: PAWDIO_BRAND_TOKENS.pawdioBeige },
  { name: 'Soft Ivory', hex: PAWDIO_BRAND_TOKENS.softIvory },
  { name: 'Warm Gray', hex: PAWDIO_BRAND_TOKENS.warmGray },
  { name: 'Dark Gold', hex: PAWDIO_BRAND_TOKENS.darkCalmGold },
  { name: 'Charcoal Dark', hex: PAWDIO_BRAND_TOKENS.charcoalDark },
  { name: 'Pure White', hex: PAWDIO_BRAND_TOKENS.pureWhite },
];

export const ColorCustomizer: React.FC<ColorCustomizerProps> = ({
  customization,
  onChange,
  onReset,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-[#D6C3A5]/40">
        <h3 className="font-brand text-sm font-semibold text-[#6F665B] flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-[#CDAE75]" />
          Vector Element Styler
        </h3>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[11px] text-[#6F665B]/70 hover:text-[#CDAE75] transition"
          title="Reset to preset defaults"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* 1. Layout Variant Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[#6F665B] flex items-center justify-between">
          <span>Logo Layout Format</span>
          <span className="text-[10px] text-[#CDAE75] font-normal">Vector Composition</span>
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => onChange({ layoutVariant: 'stacked-badge', showBadge: true })}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition ${
              customization.layoutVariant === 'stacked-badge' && customization.showBadge
                ? 'bg-[#CDAE75]/15 border-[#CDAE75] text-[#4A433B]'
                : 'bg-white border-[#D6C3A5]/40 text-[#6F665B] hover:border-[#CDAE75]/60'
            }`}
          >
            Circular Emblem
          </button>
          <button
            onClick={() => onChange({ layoutVariant: 'transparent-emblem', showBadge: false })}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition ${
              !customization.showBadge && customization.layoutVariant !== 'icon-only' && customization.layoutVariant !== 'wordmark-only'
                ? 'bg-[#CDAE75]/15 border-[#CDAE75] text-[#4A433B]'
                : 'bg-white border-[#D6C3A5]/40 text-[#6F665B] hover:border-[#CDAE75]/60'
            }`}
          >
            Transparent Mark
          </button>
          <button
            onClick={() => onChange({ layoutVariant: 'icon-only' })}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition ${
              customization.layoutVariant === 'icon-only'
                ? 'bg-[#CDAE75]/15 border-[#CDAE75] text-[#4A433B]'
                : 'bg-white border-[#D6C3A5]/40 text-[#6F665B] hover:border-[#CDAE75]/60'
            }`}
          >
            Icon Only (Mark)
          </button>
          <button
            onClick={() => onChange({ layoutVariant: 'wordmark-only' })}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-left transition ${
              customization.layoutVariant === 'wordmark-only'
                ? 'bg-[#CDAE75]/15 border-[#CDAE75] text-[#4A433B]'
                : 'bg-white border-[#D6C3A5]/40 text-[#6F665B] hover:border-[#CDAE75]/60'
            }`}
          >
            Wordmark Only
          </button>
        </div>
      </div>

      {/* 2. Headphones & Paw Color Controls */}
      <div className="p-3 rounded-xl bg-white border border-[#D6C3A5]/40 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CDAE75]"></span>
            <span className="text-xs font-semibold text-[#6F665B]">Headphones (Arc &amp; Cups)</span>
          </div>
          <button
            onClick={() =>
              onChange({
                headphonesPawSeparateColor: !customization.headphonesPawSeparateColor,
                pawColor: customization.headphonesColor,
              })
            }
            className="inline-flex items-center gap-1 text-[11px] text-[#6F665B]/80 hover:text-[#CDAE75] transition"
            title={customization.headphonesPawSeparateColor ? 'Unlink paw color' : 'Link paw color to headphones'}
          >
            {customization.headphonesPawSeparateColor ? (
              <>
                <Unlink className="w-3 h-3 text-[#CDAE75]" />
                <span className="text-[10px]">Independent Paw</span>
              </>
            ) : (
              <>
                <Link className="w-3 h-3 text-[#CDAE75]" />
                <span className="text-[10px]">Paw Linked</span>
              </>
            )}
          </button>
        </div>

        {/* Headphones Color Picker & Swatches */}
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={customization.headphonesColor}
            onChange={(e) => {
              const val = e.target.value;
              onChange({
                headphonesColor: val,
                ...(!customization.headphonesPawSeparateColor ? { pawColor: val } : {}),
              });
            }}
            className="w-8 h-8 rounded-lg border border-black/15 cursor-pointer p-0.5 bg-transparent"
          />
          <input
            type="text"
            value={customization.headphonesColor}
            onChange={(e) => {
              const val = e.target.value;
              onChange({
                headphonesColor: val,
                ...(!customization.headphonesPawSeparateColor ? { pawColor: val } : {}),
              });
            }}
            className="w-24 text-xs font-mono px-2 py-1.5 rounded-lg border border-[#D6C3A5]/60 bg-[#FAF8F5] text-[#4A433B]"
          />
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 ml-auto">
            {BRAND_SWATCHES.slice(0, 5).map((s) => (
              <button
                key={s.name}
                onClick={() => {
                  onChange({
                    headphonesColor: s.hex,
                    ...(!customization.headphonesPawSeparateColor ? { pawColor: s.hex } : {}),
                  });
                }}
                className="w-5 h-5 rounded-full border border-black/15 transition-transform hover:scale-110"
                style={{ backgroundColor: s.hex }}
                title={`${s.name} (${s.hex})`}
              />
            ))}
          </div>
        </div>

        {/* Independent Paw Color (if separate is active) */}
        {customization.headphonesPawSeparateColor && (
          <div className="pt-2 border-t border-[#D6C3A5]/30 space-y-2">
            <span className="text-xs font-medium text-[#6F665B] block">Paw Print Color</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={customization.pawColor}
                onChange={(e) => onChange({ pawColor: e.target.value })}
                className="w-8 h-8 rounded-lg border border-black/15 cursor-pointer p-0.5 bg-transparent"
              />
              <input
                type="text"
                value={customization.pawColor}
                onChange={(e) => onChange({ pawColor: e.target.value })}
                className="w-24 text-xs font-mono px-2 py-1.5 rounded-lg border border-[#D6C3A5]/60 bg-[#FAF8F5] text-[#4A433B]"
              />
              <div className="flex items-center gap-1 ml-auto">
                {BRAND_SWATCHES.slice(0, 5).map((s) => (
                  <button
                    key={s.name}
                    onClick={() => onChange({ pawColor: s.hex })}
                    className="w-5 h-5 rounded-full border border-black/15 transition-transform hover:scale-110"
                    style={{ backgroundColor: s.hex }}
                    title={`${s.name} (${s.hex})`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Metallic Gradient Option */}
        <div className="pt-2 border-t border-[#D6C3A5]/30 flex items-center justify-between">
          <label className="text-xs text-[#6F665B] flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={customization.useGradient}
              onChange={(e) => onChange({ useGradient: e.target.checked })}
              className="rounded text-[#CDAE75] focus:ring-[#CDAE75]"
            />
            <span className="font-medium">Metallic Acoustic Gradient</span>
          </label>
          {customization.useGradient && (
            <div className="flex items-center gap-1.5">
              <input
                type="color"
                value={customization.gradientStart}
                onChange={(e) => onChange({ gradientStart: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer border border-black/10"
                title="Gradient Start"
              />
              <span className="text-[10px] text-[#6F665B]">to</span>
              <input
                type="color"
                value={customization.gradientEnd}
                onChange={(e) => onChange({ gradientEnd: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer border border-black/10"
                title="Gradient End"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3. Wordmark Typography Color */}
      {customization.layoutVariant !== 'icon-only' && (
        <div className="p-3 rounded-xl bg-white border border-[#D6C3A5]/40 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6F665B] flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-[#6F665B]" />
              Wordmark Color ("pawdio")
            </span>
            <span className="text-[10px] text-[#6F665B]/60 font-mono">Warm Gray</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="color"
              value={customization.wordmarkColor}
              onChange={(e) => onChange({ wordmarkColor: e.target.value })}
              className="w-8 h-8 rounded-lg border border-black/15 cursor-pointer p-0.5 bg-transparent"
            />
            <input
              type="text"
              value={customization.wordmarkColor}
              onChange={(e) => onChange({ wordmarkColor: e.target.value })}
              className="w-24 text-xs font-mono px-2 py-1.5 rounded-lg border border-[#D6C3A5]/60 bg-[#FAF8F5] text-[#4A433B]"
            />
            <div className="flex items-center gap-1 ml-auto">
              {BRAND_SWATCHES.map((s) => (
                <button
                  key={s.name}
                  onClick={() => onChange({ wordmarkColor: s.hex })}
                  className="w-5 h-5 rounded-full border border-black/15 transition-transform hover:scale-110"
                  style={{ backgroundColor: s.hex }}
                  title={`${s.name} (${s.hex})`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Official Tagline Toggle */}
      {customization.layoutVariant !== 'icon-only' && (
        <div className="p-3 rounded-xl bg-white border border-[#D6C3A5]/40 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-[#6F665B] flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={customization.showTagline}
                onChange={(e) => onChange({ showTagline: e.target.checked })}
                className="rounded text-[#CDAE75] focus:ring-[#CDAE75]"
              />
              <span>Include Tagline ("designed for calm.")</span>
            </label>
          </div>
          {customization.showTagline && (
            <div className="flex items-center gap-2 pt-1">
              <input
                type="color"
                value={customization.taglineColor}
                onChange={(e) => onChange({ taglineColor: e.target.value })}
                className="w-7 h-7 rounded-lg border border-black/15 cursor-pointer p-0.5 bg-transparent"
              />
              <span className="text-xs font-mono text-[#6F665B]">{customization.taglineColor}</span>
              <div className="flex items-center gap-1 ml-auto">
                <button
                  onClick={() => onChange({ taglineColor: PAWDIO_BRAND_TOKENS.calmGold })}
                  className="text-[10px] px-2 py-0.5 rounded bg-[#CDAE75]/15 text-[#6F665B] border border-[#CDAE75]/30 hover:bg-[#CDAE75]/25"
                >
                  Calm Gold
                </button>
                <button
                  onClick={() => onChange({ taglineColor: PAWDIO_BRAND_TOKENS.warmGray })}
                  className="text-[10px] px-2 py-0.5 rounded bg-[#6F665B]/15 text-[#6F665B] border border-[#6F665B]/30 hover:bg-[#6F665B]/25"
                >
                  Warm Gray
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. Circular Badge Background & Ring Styling */}
      {customization.showBadge && (
        <div className="p-3 rounded-xl bg-white border border-[#D6C3A5]/40 space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6F665B] flex items-center gap-1.5">
              <Circle className="w-3.5 h-3.5 text-[#CDAE75]" />
              Circular Badge &amp; Accent Ring
            </span>
          </div>

          {/* Badge Fill Color */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#6F665B]">Badge Fill:</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={customization.badgeBg === 'transparent' ? '#FFFFFF' : customization.badgeBg}
                onChange={(e) => onChange({ badgeBg: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer border border-black/10"
              />
              <span className="text-xs font-mono text-[#6F665B]">{customization.badgeBg}</span>
              <button
                onClick={() => onChange({ badgeBg: PAWDIO_BRAND_TOKENS.softIvory })}
                className="w-4 h-4 rounded-full border border-black/15 bg-[#F6F3EE]"
                title="Soft Ivory"
              />
              <button
                onClick={() => onChange({ badgeBg: '#FFFFFF' })}
                className="w-4 h-4 rounded-full border border-black/15 bg-white"
                title="Pure White"
              />
              <button
                onClick={() => onChange({ badgeBg: '#2A2724' })}
                className="w-4 h-4 rounded-full border border-black/15 bg-[#2A2724]"
                title="Zen Slate Dark"
              />
            </div>
          </div>

          {/* Ring Border Color & Thickness */}
          <div className="space-y-1.5 pt-1 border-t border-[#D6C3A5]/30">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6F665B]">Accent Ring Stroke:</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customization.badgeRing}
                  onChange={(e) => onChange({ badgeRing: e.target.value })}
                  className="w-6 h-6 rounded cursor-pointer border border-black/10"
                />
                <span className="text-xs font-mono text-[#6F665B]">{customization.badgeRing}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-[11px] text-[#6F665B]/80 min-w-16">Ring Width:</span>
              <input
                type="range"
                min="0"
                max="24"
                step="2"
                value={customization.badgeRingWidth}
                onChange={(e) => onChange({ badgeRingWidth: parseInt(e.target.value) })}
                className="flex-1 accent-[#CDAE75]"
              />
              <span className="text-[11px] font-mono text-[#6F665B] w-8 text-right">
                {customization.badgeRingWidth}px
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
