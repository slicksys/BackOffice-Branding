import React, { useState } from 'react';
import { X, Download, Copy, Check, FileCode, Image, Archive, Sparkles } from 'lucide-react';
import { LogoCustomization } from '../types';
import { generateSvgMarkup } from '../data/pawdioVectors';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  customization: LogoCustomization;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  customization,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'svg' | 'png' | 'code' | 'kit'>('svg');
  const [pngResolution, setPngResolution] = useState<number>(1024);
  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);

  if (!isOpen) return null;

  const svgMarkup = generateSvgMarkup(customization);

  const handleDownloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pawdio-logo-${customization.layoutVariant}-${customization.presetId}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(svgMarkup);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPng = async (res: number) => {
    setIsExportingPng(true);
    try {
      const img = new window.Image();
      const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = res;
        canvas.height = res;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, res, res);
          const pngUrl = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = pngUrl;
          a.download = `pawdio-logo-${res}x${res}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
        URL.revokeObjectURL(url);
        setIsExportingPng(false);
      };
      img.src = url;
    } catch (err) {
      console.error('PNG export failed', err);
      setIsExportingPng(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#D6C3A5]/60 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-[#D6C3A5]/40 bg-[#FAF8F5] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#CDAE75]/20 flex items-center justify-center text-[#CDAE75]">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-brand text-base font-semibold text-[#6F665B]">
                Export Pawdio Logo Suite
              </h2>
              <p className="text-xs text-[#6F665B]/70">
                Vector SVG &amp; High-Definition Raster Outputs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6F665B]/70 hover:text-[#6F665B] hover:bg-[#D6C3A5]/20 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#D6C3A5]/40 bg-[#F6F3EE] px-5 gap-2">
          <button
            onClick={() => setActiveTab('svg')}
            className={`py-2.5 px-3 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'svg'
                ? 'border-[#CDAE75] text-[#4A433B]'
                : 'border-transparent text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            <FileCode className="w-3.5 h-3.5 text-[#CDAE75]" />
            <span>Vector SVG</span>
          </button>
          <button
            onClick={() => setActiveTab('png')}
            className={`py-2.5 px-3 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'png'
                ? 'border-[#CDAE75] text-[#4A433B]'
                : 'border-transparent text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            <Image className="w-3.5 h-3.5 text-[#CDAE75]" />
            <span>High-Res PNG</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`py-2.5 px-3 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'code'
                ? 'border-[#CDAE75] text-[#4A433B]'
                : 'border-transparent text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            <Copy className="w-3.5 h-3.5 text-[#CDAE75]" />
            <span>SVG Code</span>
          </button>
          <button
            onClick={() => setActiveTab('kit')}
            className={`py-2.5 px-3 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'kit'
                ? 'border-[#CDAE75] text-[#4A433B]'
                : 'border-transparent text-[#6F665B] hover:text-[#4A433B]'
            }`}
          >
            <Archive className="w-3.5 h-3.5 text-[#CDAE75]" />
            <span>Brand Kit Pack</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6">
          {activeTab === 'svg' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#D6C3A5]/40 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white border border-[#D6C3A5]/50 flex items-center justify-center shrink-0">
                  <FileCode className="w-6 h-6 text-[#CDAE75]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#6F665B]">Production-Ready Vector SVG</h3>
                  <p className="text-xs text-[#6F665B]/75 mt-0.5 leading-relaxed">
                    Infinitely scalable vector file containing clean semantic path IDs (<code className="text-[#CDAE75]">#headphones</code>, <code className="text-[#CDAE75]">#paw-print</code>, <code className="text-[#CDAE75]">#wordmark</code>), responsive viewBox 0 0 1280 1280, and exact hex colors from pawdiocorp.com.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#D6C3A5]/40 text-[#6F665B]">
                      Scale: 100% Vector Lossless
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#D6C3A5]/40 text-[#6F665B]">
                      Standard: SVG 1.1 + XML
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-[#6F665B] bg-[#FAF8F5] border border-[#D6C3A5]/60 hover:border-[#CDAE75] transition"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy SVG Markup</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleDownloadSvg}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-medium text-white bg-[#CDAE75] hover:bg-[#B89658] transition shadow-xs cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download .SVG File</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'png' && (
            <div className="space-y-4">
              <p className="text-xs text-[#6F665B]/80 leading-relaxed">
                Export transparent or badge-backed PNGs at ultra high-definition resolutions for pitch decks, social media banners, marketing collateral, or mobile apps:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: '4K Ultra (2048px)', size: 2048, desc: 'Print & Billboards' },
                  { label: 'HD Master (1024px)', size: 1024, desc: 'Web & Presentations' },
                  { label: 'App / UI (512px)', size: 512, desc: 'Icons & Profiles' },
                  { label: 'Micro (128px)', size: 128, desc: 'Favicon & Thumbnails' },
                ].map((item) => (
                  <button
                    key={item.size}
                    onClick={() => {
                      setPngResolution(item.size);
                      handleDownloadPng(item.size);
                    }}
                    disabled={isExportingPng}
                    className="p-3 rounded-xl border border-[#D6C3A5]/50 bg-[#FAF8F5] hover:bg-white hover:border-[#CDAE75] text-left transition shadow-2xs group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#6F665B] block group-hover:text-[#CDAE75]">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-[#6F665B]/65 block mt-0.5">
                        {item.desc}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-[#CDAE75] font-medium">
                      <span>Download</span>
                      <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#6F665B]">
                <span>Standalone SVG Markup:</span>
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 text-[11px] text-[#CDAE75] hover:underline"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              <pre className="p-3.5 rounded-xl bg-[#1A1A1A] text-[#D6C3A5] font-mono text-[11px] h-60 overflow-y-auto leading-relaxed border border-black/20 select-all">
                {svgMarkup}
              </pre>
            </div>
          )}

          {activeTab === 'kit' && (
            <div className="space-y-3">
              <p className="text-xs text-[#6F665B]/80 leading-relaxed">
                Download the official Pawdio Corporation static assets pre-rendered and bundled directly in your project:
              </p>

              <div className="space-y-2">
                {[
                  {
                    name: 'pawdio-signature.svg',
                    title: 'Pawdio Signature Emblem',
                    desc: 'Calm Gold on Soft Ivory with Pawdio Beige Ring & Tagline',
                    url: '/pawdio-signature.svg',
                  },
                  {
                    name: 'pawdio-transparent.svg',
                    title: 'Pawdio Transparent Web Mark',
                    desc: 'Zero-background vector ready for web navbar and headers',
                    url: '/pawdio-transparent.svg',
                  },
                  {
                    name: 'pawdio-dark.svg',
                    title: 'Zen Den Night Edition',
                    desc: 'Charcoal background with glowing Calm Gold and Soft Ivory text',
                    url: '/pawdio-dark.svg',
                  },
                  {
                    name: 'pawdio-icon.svg',
                    title: 'Headphones & Paw Icon Mark',
                    desc: 'Wordmark-free emblem for app icons, avatars, and favicons',
                    url: '/pawdio-icon.svg',
                  },
                ].map((asset) => (
                  <div
                    key={asset.name}
                    className="p-3 rounded-xl bg-[#FAF8F5] border border-[#D6C3A5]/50 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-semibold text-[#6F665B]">{asset.title}</h4>
                      <p className="text-[11px] text-[#6F665B]/70">{asset.desc}</p>
                      <span className="text-[10px] font-mono text-[#CDAE75]">{asset.name}</span>
                    </div>

                    <a
                      href={asset.url}
                      download={asset.name}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-[#6F665B] hover:bg-[#4A433B] transition"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#D6C3A5]/40 bg-[#FAF8F5] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-medium text-[#6F665B] hover:bg-[#D6C3A5]/20 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
