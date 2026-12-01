import React from 'react';
import { Sparkles, Check, Moon, Sun, Layers, Droplets } from 'lucide-react';
import { BrandColorPreset, LogoCustomization } from '../types';
import { BRAND_PRESETS } from '../data/pawdioVectors';

interface PresetSelectorProps {
  currentPresetId: string;
  onSelectPreset: (preset: BrandColorPreset) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  currentPresetId,
  onSelectPreset,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-brand text-sm font-semibold text-[#6F665B] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#CDAE75]" />
          Brand Color Palettes
        </h3>
        <span className="text-[11px] text-[#6F665B]/70 font-medium">
          {BRAND_PRESETS.length} curated combinations
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
        {BRAND_PRESETS.map((preset) => {
          const isSelected = currentPresetId === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-3 rounded-xl border transition-all relative flex items-start gap-3 cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#CDAE75] shadow-xs ring-1 ring-[#CDAE75]/30'
                  : 'bg-white/80 border-[#D6C3A5]/50 hover:bg-white hover:border-[#CDAE75]/60'
              }`}
            >
              {/* Palette Color Swatch Preview */}
              <div
                className="w-12 h-12 rounded-lg shrink-0 border border-black/10 flex items-center justify-center relative overflow-hidden shadow-2xs"
                style={{
                  backgroundColor:
                    preset.canvasBg === 'transparent'
                      ? '#E5E7EB'
                      : preset.canvasBg,
                }}
              >
                {/* Mini emblem circle */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center border"
                  style={{
                    backgroundColor:
                      preset.badgeBg === 'transparent'
                        ? 'transparent'
                        : preset.badgeBg,
                    borderColor:
                      preset.badgeRing === 'transparent'
                        ? 'transparent'
                        : preset.badgeRing,
                  }}
                >
                  {/* Miniature dots representing headphones and paw */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-4 h-2.5 rounded-t-full border-t-2 border-x-2"
                      style={{ borderColor: preset.headphonesColor }}
                    />
                    <div
                      className="w-2 h-1.5 rounded-full mt-0.5"
                      style={{ backgroundColor: preset.pawColor }}
                    />
                  </div>
                </div>
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-brand text-xs font-semibold text-[#6F665B] truncate">
                    {preset.name}
                  </h4>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-[#CDAE75] text-white flex items-center justify-center shrink-0 ml-1">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#6F665B]/75 line-clamp-2 mt-0.5 leading-snug">
                  {preset.description}
                </p>

                {/* Color dots bar */}
                <div className="flex items-center gap-1.5 mt-2">
                  <span
                    className="w-3 h-3 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: preset.headphonesColor }}
                    title={`Headphones: ${preset.headphonesColor}`}
                  />
                  <span
                    className="w-3 h-3 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: preset.pawColor }}
                    title={`Paw: ${preset.pawColor}`}
                  />
                  <span
                    className="w-3 h-3 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: preset.wordmarkColor }}
                    title={`Wordmark: ${preset.wordmarkColor}`}
                  />
                  <span
                    className="w-3 h-3 rounded-full border border-black/10 shadow-2xs"
                    style={{ backgroundColor: preset.badgeBg === 'transparent' ? '#FFFFFF' : preset.badgeBg }}
                    title={`Badge: ${preset.badgeBg}`}
                  />
                  {preset.useGradient && (
                    <span className="text-[10px] text-[#CDAE75] font-medium ml-1">
                      Metallic gradient
                    </span>
                  )}
                  {preset.isDark && (
                    <span className="text-[10px] text-[#6F665B]/80 font-medium ml-1 flex items-center gap-0.5">
                      <Moon className="w-2.5 h-2.5" /> Dark
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
