import React, { useState } from 'react';
import { Header } from './components/Header';
import { LogoPreviewCanvas } from './components/LogoPreviewCanvas';
import { PresetSelector } from './components/PresetSelector';
import { ColorCustomizer } from './components/ColorCustomizer';
import { BrandGuideDrawer } from './components/BrandGuideDrawer';
import { ExportModal } from './components/ExportModal';
import { BrandColorPreset, LogoCustomization } from './types';
import { BRAND_PRESETS, generateSvgMarkup, PAWDIO_BRAND_TOKENS } from './data/pawdioVectors';
import { Sparkles, Heart, Shield, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('signature-calm');
  const [customization, setCustomization] = useState<LogoCustomization>({
    presetId: 'signature-calm',
    badgeBg: '#F6F3EE',
    badgeRing: '#D6C3A5',
    badgeRingWidth: 10,
    headphonesColor: '#CDAE75',
    pawColor: '#CDAE75',
    wordmarkColor: '#6F665B',
    taglineColor: '#CDAE75',
    canvasBg: '#FFFFFF',
    showBadge: true,
    showTagline: true,
    useGradient: false,
    gradientStart: '#E5CF9F',
    gradientEnd: '#B89658',
    gradientAngle: 45,
    headphonesPawSeparateColor: false,
    layoutVariant: 'stacked-badge',
  });

  const [activeTab, setActiveTab] = useState<'presets' | 'customize'>('presets');
  const [isBrandGuideOpen, setIsBrandGuideOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  const handleSelectPreset = (preset: BrandColorPreset) => {
    setSelectedPresetId(preset.id);
    setCustomization((prev) => ({
      ...prev,
      presetId: preset.id,
      badgeBg: preset.badgeBg,
      badgeRing: preset.badgeRing,
      badgeRingWidth: preset.badgeRingWidth,
      headphonesColor: preset.headphonesColor,
      pawColor: preset.pawColor,
      wordmarkColor: preset.wordmarkColor,
      taglineColor: preset.taglineColor,
      canvasBg: preset.canvasBg,
      showBadge: preset.badgeBg !== 'transparent',
      useGradient: !!preset.useGradient,
      gradientStart: preset.gradientStart || '#E5CF9F',
      gradientEnd: preset.gradientEnd || '#B89658',
      headphonesPawSeparateColor: preset.headphonesColor !== preset.pawColor,
    }));
  };

  const handleUpdateCustomization = (updated: Partial<LogoCustomization>) => {
    setCustomization((prev) => ({ ...prev, ...updated }));
  };

  const handleResetPreset = () => {
    const preset = BRAND_PRESETS.find((p) => p.id === selectedPresetId) || BRAND_PRESETS[0];
    handleSelectPreset(preset);
  };

  const handleCopySvg = () => {
    const markup = generateSvgMarkup(customization);
    navigator.clipboard.writeText(markup);
  };

  const handleDownloadSvg = () => {
    const markup = generateSvgMarkup(customization);
    const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pawdio-logo-${customization.layoutVariant}-${customization.presetId}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EE] text-[#6F665B]">
      {/* Top Navbar */}
      <Header
        onOpenBrandGuide={() => setIsBrandGuideOpen(true)}
        onQuickDownload={handleDownloadSvg}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6">
        {/* Intro Banner */}
        <div className="bg-white rounded-2xl p-5 border border-[#D6C3A5]/50 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#CDAE75] animate-pulse"></span>
              <h1 className="font-brand font-semibold text-base sm:text-lg text-[#4A433B]">
                Pawdio Corporation Vector Logo Colorization
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#6F665B]/85 max-w-2xl leading-relaxed">
              Your uploaded <code className="text-[#CDAE75] font-mono font-medium">logo1.svg</code> has been vectorized and calibrated to match the official <strong className="text-[#4A433B]">pawdiocorp.com</strong> branding palette: Calm Gold, Pawdio Beige, Soft Ivory, and Warm Gray.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsBrandGuideOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6F665B] bg-[#FAF8F5] border border-[#D6C3A5]/60 hover:border-[#CDAE75] transition"
            >
              <Shield className="w-3.5 h-3.5 text-[#CDAE75]" />
              <span>Palette Specs</span>
            </button>
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-[#CDAE75] hover:bg-[#B89658] transition shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Export Asset Suite</span>
            </button>
          </div>
        </div>

        {/* Workspace Layout: Left Canvas (60-65%), Right Controls (35-40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Canvas Preview (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <LogoPreviewCanvas
              customization={customization}
              onCopySvg={handleCopySvg}
              onDownloadSvg={handleDownloadSvg}
              onOpenExportModal={() => setIsExportModalOpen(true)}
            />

            {/* Quick Feature Badges below canvas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/80 border border-[#D6C3A5]/40 flex items-start gap-2.5 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#CDAE75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-[#4A433B]">100% Vector Math</h4>
                  <p className="text-[11px] text-[#6F665B]/75 mt-0.5">
                    Infinitely scalable bezier curves with zero blur at any resolution.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/80 border border-[#D6C3A5]/40 flex items-start gap-2.5 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#CDAE75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-[#4A433B]">Official Brand Hex</h4>
                  <p className="text-[11px] text-[#6F665B]/75 mt-0.5">
                    Calm Gold (#CDAE75) and Warm Gray (#6F665B) from pawdiocorp.com.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/80 border border-[#D6C3A5]/40 flex items-start gap-2.5 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#CDAE75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-[#4A433B]">Clean Semantic IDs</h4>
                  <p className="text-[11px] text-[#6F665B]/75 mt-0.5">
                    Targetable SVG groups for web CSS, animations, and dark mode.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Controls Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#D6C3A5]/50 shadow-sm p-4 sm:p-5 flex flex-col space-y-4">
            {/* Panel Tabs */}
            <div className="flex border-b border-[#D6C3A5]/40 pb-2 gap-2">
              <button
                onClick={() => setActiveTab('presets')}
                className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'presets'
                    ? 'bg-[#CDAE75]/15 text-[#4A433B] border border-[#CDAE75]/30'
                    : 'text-[#6F665B] hover:text-[#4A433B]'
                }`}
              >
                Brand Palettes ({BRAND_PRESETS.length})
              </button>
              <button
                onClick={() => setActiveTab('customize')}
                className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'customize'
                    ? 'bg-[#CDAE75]/15 text-[#4A433B] border border-[#CDAE75]/30'
                    : 'text-[#6F665B] hover:text-[#4A433B]'
                }`}
              >
                Custom Vector Styler
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'presets' && (
              <PresetSelector
                currentPresetId={selectedPresetId}
                onSelectPreset={handleSelectPreset}
              />
            )}

            {activeTab === 'customize' && (
              <ColorCustomizer
                customization={customization}
                onChange={handleUpdateCustomization}
                onReset={handleResetPreset}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D6C3A5]/40 bg-[#FAF8F5] mt-12 py-6 text-xs text-[#6F665B]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <span className="font-brand font-semibold text-[#4A433B]">Pawdio Corporation</span>
            <span>•</span>
            <span>Intelligent Pet Wellness &amp; Zen Den Soundproof Technology</span>
          </div>

          <div className="flex items-center space-x-1.5 text-[11px] text-[#CDAE75]">
            <Heart className="w-3.5 h-3.5 fill-[#CDAE75]/30" />
            <span>5% of every Zen Den sale is donated to the ASPCA</span>
          </div>
        </div>
      </footer>

      {/* Brand Identity Drawer Modal */}
      <BrandGuideDrawer
        isOpen={isBrandGuideOpen}
        onClose={() => setIsBrandGuideOpen(false)}
      />

      {/* Export Suite Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        customization={customization}
      />
    </div>
  );
}
