import React, { useState, useRef } from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Copy,
  Check,
  Download,
  Eye,
  Columns,
  Sparkles,
  Info,
} from 'lucide-react';
import { LogoCustomization } from '../types';
import { PAWDIO_VECTOR_PATHS } from '../data/pawdioVectors';

interface LogoPreviewCanvasProps {
  customization: LogoCustomization;
  onCopySvg: () => void;
  onDownloadSvg: () => void;
  onOpenExportModal: () => void;
}

export const LogoPreviewCanvas: React.FC<LogoPreviewCanvasProps> = ({
  customization,
  onCopySvg,
  onDownloadSvg,
  onOpenExportModal,
}) => {
  const [viewMode, setViewMode] = useState<'colorized' | 'side-by-side' | 'split-slider'>('colorized');
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [canvasBg, setCanvasBg] = useState<'soft-ivory' | 'white' | 'dark' | 'checker'>('soft-ivory');
  const [previewScale, setPreviewScale] = useState<number>(1);
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    onCopySvg();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const bgStyles: Record<string, string> = {
    'soft-ivory': 'bg-[#F6F3EE]',
    white: 'bg-white',
    dark: 'bg-[#1A1A1A]',
    checker:
      'bg-[linear-gradient(45deg,#e5e7eb_25%,transparent_25%),linear-gradient(-45deg,#e5e7eb_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e5e7eb_75%),linear-gradient(-45deg,transparent_75%,#e5e7eb_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0]',
  };

  const renderColorizedSvg = (size: number = 380, idPrefix: string = 'canvas') => {
    const isTransparent = customization.badgeBg === 'transparent' || !customization.showBadge;
    const gradientId = `${idPrefix}-gradient`;

    const fillHeadphones = customization.useGradient
      ? `url(#${gradientId})`
      : customization.headphonesColor;

    const fillPaw = customization.useGradient
      ? `url(#${gradientId})`
      : customization.headphonesPawSeparateColor
      ? customization.pawColor
      : customization.headphonesColor;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1280 1280"
        width={size}
        height={size}
        className="transition-all duration-300 select-none max-w-full h-auto drop-shadow-xs"
      >
        {customization.useGradient && (
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={customization.gradientStart} />
              <stop offset="100%" stopColor={customization.gradientEnd} />
            </linearGradient>
          </defs>
        )}

        {/* Circular Badge */}
        {!isTransparent && (
          <circle
            cx="640"
            cy="625"
            r="490"
            fill={customization.badgeBg}
            stroke={customization.badgeRingWidth > 0 ? customization.badgeRing : 'none'}
            strokeWidth={customization.badgeRingWidth}
            className="transition-colors duration-300"
            onMouseEnter={() => setHoveredElement('Circular Badge')}
            onMouseLeave={() => setHoveredElement(null)}
          />
        )}

        {/* Headphones Vector */}
        <path
          d={PAWDIO_VECTOR_PATHS.headphones}
          fill={fillHeadphones}
          className={`transition-colors duration-300 cursor-pointer ${
            hoveredElement === 'Headphones' ? 'opacity-90 stroke-2 stroke-[#4A433B]/40' : ''
          }`}
          onMouseEnter={() => setHoveredElement('Headphones')}
          onMouseLeave={() => setHoveredElement(null)}
        />

        {/* Paw Print Vector */}
        <path
          d={PAWDIO_VECTOR_PATHS.allPaw}
          fill={fillPaw}
          className={`transition-colors duration-300 cursor-pointer ${
            hoveredElement === 'Paw Print' ? 'opacity-90 stroke-2 stroke-[#4A433B]/40' : ''
          }`}
          onMouseEnter={() => setHoveredElement('Paw Print')}
          onMouseLeave={() => setHoveredElement(null)}
        />

        {/* Wordmark Typography Vector */}
        {customization.layoutVariant !== 'icon-only' && (
          <path
            d={PAWDIO_VECTOR_PATHS.wordmarkAll}
            fill={customization.wordmarkColor}
            fillRule="evenodd"
            className={`transition-colors duration-300 cursor-pointer ${
              hoveredElement === 'Wordmark' ? 'opacity-90 stroke-1 stroke-[#CDAE75]' : ''
            }`}
            onMouseEnter={() => setHoveredElement('Wordmark')}
            onMouseLeave={() => setHoveredElement(null)}
          />
        )}

        {/* Official Tagline */}
        {customization.showTagline && customization.layoutVariant !== 'icon-only' && (
          <text
            x="640"
            y="990"
            textAnchor="middle"
            fontFamily="'Poppins', sans-serif"
            fontSize="34"
            fontWeight="500"
            letterSpacing="2"
            fill={customization.taglineColor}
            className="transition-colors duration-300 select-none cursor-pointer"
            onMouseEnter={() => setHoveredElement('Tagline ("designed for calm.")')}
            onMouseLeave={() => setHoveredElement(null)}
          >
            designed for calm.
          </text>
        )}
      </svg>
    );
  };

  const renderOriginalSvg = (size: number = 380) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1280 1280"
        width={size}
        height={size}
        className="transition-all duration-300 select-none max-w-full h-auto"
      >
        <circle cx="640" cy="625" r="490" fill="#FFFFFF" />
        <path d={PAWDIO_VECTOR_PATHS.headphones} fill="#000000" />
        <path d={PAWDIO_VECTOR_PATHS.allPaw} fill="#000000" />
        <path d={PAWDIO_VECTOR_PATHS.wordmarkAll} fill="#000000" fillRule="evenodd" />
      </svg>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-[#D6C3A5]/50 overflow-hidden shadow-sm">
      {/* Top Canvas Controls Bar */}
      <div className="p-3 sm:px-4 border-b border-[#D6C3A5]/40 bg-[#FAF8F5] flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: View Mode Switches */}
        <div className="flex items-center space-x-1 bg-[#F6F3EE] p-0.5 rounded-lg border border-[#D6C3A5]/40">
          <button
            onClick={() => setViewMode('colorized')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
              viewMode === 'colorized'
                ? 'bg-white text-[#4A433B] shadow-2xs font-semibold'
                : 'text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            Colorized View
          </button>
          <button
            onClick={() => setViewMode('split-slider')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition flex items-center gap-1 ${
              viewMode === 'split-slider'
                ? 'bg-white text-[#4A433B] shadow-2xs font-semibold'
                : 'text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            <Columns className="w-3 h-3 text-[#CDAE75]" />
            <span>Split Compare</span>
          </button>
          <button
            onClick={() => setViewMode('side-by-side')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
              viewMode === 'side-by-side'
                ? 'bg-white text-[#4A433B] shadow-2xs font-semibold'
                : 'text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            Side-by-Side
          </button>
        </div>

        {/* Center: Canvas Background Toggles */}
        <div className="flex items-center space-x-1.5">
          <span className="text-[11px] text-[#6F665B]/70 hidden sm:inline">Canvas:</span>
          <button
            onClick={() => setCanvasBg('soft-ivory')}
            className={`w-6 h-6 rounded-md border text-[10px] flex items-center justify-center transition ${
              canvasBg === 'soft-ivory'
                ? 'border-[#CDAE75] ring-2 ring-[#CDAE75]/30'
                : 'border-[#D6C3A5]/60 hover:border-[#CDAE75]'
            } bg-[#F6F3EE]`}
            title="Soft Ivory Canvas (Default Pawdio)"
          />
          <button
            onClick={() => setCanvasBg('white')}
            className={`w-6 h-6 rounded-md border text-[10px] flex items-center justify-center transition ${
              canvasBg === 'white'
                ? 'border-[#CDAE75] ring-2 ring-[#CDAE75]/30'
                : 'border-[#D6C3A5]/60 hover:border-[#CDAE75]'
            } bg-white`}
            title="Pure White Canvas"
          />
          <button
            onClick={() => setCanvasBg('dark')}
            className={`w-6 h-6 rounded-md border text-[10px] flex items-center justify-center transition ${
              canvasBg === 'dark'
                ? 'border-[#CDAE75] ring-2 ring-[#CDAE75]/30'
                : 'border-[#D6C3A5]/60 hover:border-[#CDAE75]'
            } bg-[#1A1A1A]`}
            title="Zen Den Dark Canvas"
          />
          <button
            onClick={() => setCanvasBg('checker')}
            className={`w-6 h-6 rounded-md border text-[10px] flex items-center justify-center transition ${
              canvasBg === 'checker'
                ? 'border-[#CDAE75] ring-2 ring-[#CDAE75]/30'
                : 'border-[#D6C3A5]/60 hover:border-[#CDAE75]'
            } ${bgStyles.checker}`}
            title="Transparency Grid"
          />
        </div>

        {/* Right: Zoom & Export Actions */}
        <div className="flex items-center space-x-1.5">
          <div className="flex items-center space-x-1 border border-[#D6C3A5]/40 rounded-lg p-0.5 bg-[#F6F3EE]">
            <button
              onClick={() => setPreviewScale((s) => Math.max(0.6, s - 0.2))}
              className="p-1 rounded text-[#6F665B] hover:text-[#4A433B] hover:bg-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono text-[#6F665B] px-1">
              {Math.round(previewScale * 100)}%
            </span>
            <button
              onClick={() => setPreviewScale((s) => Math.min(1.6, s + 0.2))}
              className="p-1 rounded text-[#6F665B] hover:text-[#4A433B] hover:bg-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6F665B] bg-white border border-[#D6C3A5]/60 hover:border-[#CDAE75] transition shadow-2xs"
            title="Copy Raw SVG XML"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 opacity-70" />
                <span className="hidden sm:inline">Copy SVG</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenExportModal}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-[#6F665B] hover:bg-[#4A433B] transition shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Suite</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Stage */}
      <div
        ref={containerRef}
        className={`flex-1 relative flex items-center justify-center p-6 sm:p-10 transition-colors duration-300 min-h-[380px] lg:min-h-[460px] overflow-hidden ${
          bgStyles[canvasBg]
        }`}
      >
        {/* Dynamic Scale Wrapper */}
        <div
          className="transition-transform duration-200 flex items-center justify-center"
          style={{ transform: `scale(${previewScale})` }}
        >
          {viewMode === 'colorized' && renderColorizedSvg(380, 'main-view')}

          {viewMode === 'side-by-side' && (
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Original Upload */}
              <div className="flex flex-col items-center">
                <div className="p-4 rounded-2xl bg-black/10 border border-black/10 shadow-sm backdrop-blur-xs">
                  {renderOriginalSvg(260)}
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-semibold text-[#6F665B] block">
                    Original Upload (logo1.svg)
                  </span>
                  <span className="text-[11px] text-[#6F665B]/65 font-mono">
                    Monochrome Reference
                  </span>
                </div>
              </div>

              {/* Colorized Brand Logo */}
              <div className="flex flex-col items-center">
                <div className="p-4 rounded-2xl bg-white/70 border border-[#CDAE75]/40 shadow-sm backdrop-blur-xs">
                  {renderColorizedSvg(260, 'side-view')}
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-semibold text-[#CDAE75] block flex items-center justify-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Colorized Pawdio Brand
                  </span>
                  <span className="text-[11px] text-[#6F665B]/70">
                    pawdiocorp.com Palette
                  </span>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'split-slider' && (
            <div className="relative w-[380px] h-[380px] rounded-2xl overflow-hidden shadow-lg select-none border border-black/10">
              {/* Layer 1: Original Monochrome (Left/Underneath) */}
              <div className="absolute inset-0 bg-[#000000] flex items-center justify-center">
                {renderOriginalSvg(380)}
              </div>

              {/* Layer 2: Colorized Logo (Right/Over, clipped) */}
              <div
                className="absolute inset-0 overflow-hidden flex items-center justify-center"
                style={{
                  clipPath: `polygon(${splitPercent}% 0, 100% 0, 100% 100%, ${splitPercent}% 100%)`,
                }}
              >
                <div className="absolute inset-0 bg-[#F6F3EE] flex items-center justify-center">
                  {renderColorizedSvg(380, 'split-view')}
                </div>
              </div>

              {/* Draggable Divider Bar */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-[#CDAE75] shadow-[0_0_10px_rgba(205,174,117,0.8)] cursor-ew-resize flex items-center justify-center"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="w-6 h-6 rounded-full bg-[#CDAE75] text-white flex items-center justify-center shadow-md -ml-2.5 cursor-ew-resize">
                  <Columns className="w-3 h-3" />
                </div>
              </div>

              {/* Interactive Slider Input Overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-10"
                aria-label="Split view slider"
              />

              {/* Labels */}
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-medium pointer-events-none">
                Original (B&amp;W)
              </div>
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#CDAE75] text-white text-[10px] font-medium pointer-events-none">
                Colorized (Brand)
              </div>
            </div>
          )}
        </div>

        {/* Hover Inspector Tooltip */}
        {hoveredElement && (
          <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md text-white text-xs font-medium flex items-center gap-2 shadow-lg animate-in fade-in duration-150">
            <Info className="w-3.5 h-3.5 text-[#CDAE75]" />
            <span>Inspecting: <strong className="text-[#CDAE75]">{hoveredElement}</strong></span>
          </div>
        )}
      </div>

      {/* Bottom Info Bar / Quick Stats */}
      <div className="px-4 py-2.5 border-t border-[#D6C3A5]/40 bg-[#FAF8F5] flex flex-wrap items-center justify-between text-[11px] text-[#6F665B]/80 gap-2">
        <div className="flex items-center space-x-3">
          <span>Format: <strong className="text-[#4A433B] font-mono">SVG 1.1 Vector</strong></span>
          <span>•</span>
          <span>ViewBox: <strong className="text-[#4A433B] font-mono">0 0 1280 1280</strong></span>
          <span>•</span>
          <span>Palettes: <strong className="text-[#CDAE75]">Calm Gold &amp; Warm Gray</strong></span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-[#CDAE75] font-medium">Ready for Web, App &amp; Print</span>
        </div>
      </div>
    </div>
  );
};
