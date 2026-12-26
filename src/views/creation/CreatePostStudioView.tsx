/**
 * @module views/creation/CreatePostStudioView.tsx
 * Content creation and live streaming view component (CreatePostStudioView).
 */
import { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Cropper, { type Area } from 'react-easy-crop';
import { Stage, Layer, Text as KonvaText } from 'react-konva';
import {
  X,
  Plus,
  Check,
  Search,
  ChevronDown,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  ImagePlus,
  Sparkles,
  Move,
  RotateCw,
  Sun,
  Contrast,
  Droplets,
  Smile,
  MapPin,
  UserPlus,
  CheckCircle2,
  SlidersHorizontal,
  Music,
} from 'lucide-react';
import toast from 'react-hot-toast';
import logoBlack from '../../assets/logo-black.svg';
import { FIGMA_ICONS, MEDIA } from '../../models/MediaModel';
import { uploadFileToS3 } from '../../services/s3UploadService';
import { useAppSelector } from '../../store/hooks';
import { useAuxSessionStore } from '../../store/zustandSessionStore';
import type { useCreationController } from '../../controllers/useCreationController';
import { BrandMark } from '../components/BrandMark';
import { FigmaIcon } from '../components/FigmaIcon';
import { ThemeToggle } from '../components/ThemeToggle';

const WAVE_BARS = [
  16, 28, 42, 22, 54, 38, 18, 48, 30, 58, 26, 40, 20, 44, 56, 32, 24, 52, 64, 46,
  34, 62, 48, 30, 68, 50, 26, 42, 58, 36, 24, 44, 30, 52, 38, 22, 48, 60, 34, 28,
  54, 42, 20, 36, 56, 46, 26, 40, 32, 58, 24, 46, 38, 50, 20, 36, 48, 28, 42, 30,
  52, 34, 22, 44, 28, 38, 18, 30, 22, 16,
];

interface StudioHeaderRightProps {
  isDark: boolean;
  onToggleTheme?: () => void;
  onOpenNotifications?: () => void;
}

function StudioHeaderRight({ isDark, onToggleTheme, onOpenNotifications }: StudioHeaderRightProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  return (
    <div className="flex items-center gap-3">
      {onToggleTheme && <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />}
      <button
        type="button"
        onClick={onOpenNotifications}
        aria-label="Notifications"
        className="relative inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-white cursor-pointer"
      >
        <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-[20px] w-[18px]" />
        <span className="absolute top-[9px] right-[10px] h-2 w-2 rounded-full bg-[#ff049f]" />
      </button>
      <img
        src={authUser?.avatar || logoBlack}
        alt={authUser?.name || authUser?.username || 'Profile'}
        className="h-[42px] w-[42px] rounded-full object-cover bg-[#f2eefd]"
      />
    </div>
  );
}

interface CreatePostStudioViewProps {
  creation: ReturnType<typeof useCreationController>;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onOpenNotifications?: () => void;
  onClose: () => void;
}

export function CreatePostStudioView({
  creation,
  isDark = false,
  onToggleTheme,
  onOpenNotifications,
  onClose,
}: CreatePostStudioViewProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const [fontWeight, setFontWeight] = useState('Regular');
  const [fontSize, setFontSize] = useState('42px');
  const [lineHeightLabel, setLineHeightLabel] = useState('Auto');
  const [trackingLabel, setTrackingLabel] = useState('0%');
  const [isBold, setIsBold] = useState(true);
  const [isItalic, setIsItalic] = useState(true);
  const [isUnderline, setIsUnderline] = useState(false);
  const [selectedMusic, setSelectedMusic] = useState('None');
  const [postFormat, setPostFormat] = useState<'post' | 'video' | 'short'>('post');
  const activeFilterEngine = useAuxSessionStore((s) => s.activeFilterEngine);
  const setActiveFilterEngine = useAuxSessionStore((s) => s.setActiveFilterEngine);
  const [textOpacity, setTextOpacity] = useState(88);
  const [textBlendMode, setTextBlendMode] = useState<'normal' | 'multiply' | 'screen' | 'overlay'>('normal');
  const [textEffect, setTextEffect] = useState('shadow');
  const [adjustBlur, setAdjustBlur] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [audioTrimStart, setAudioTrimStart] = useState(24);
  const [audioTrimEnd, setAudioTrimEnd] = useState(56);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [saturation, setSaturation] = useState(105);
  const [tagInput, setTagInput] = useState('');
  const [cropMode, setCropMode] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [_croppedArea, setCroppedArea] = useState<Area | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;
      const previewUrl = URL.createObjectURL(file);
      setIsUploading(true);
      setUploadProgress(5);
      try {
        const uploaded = await uploadFileToS3(file, (pct) => setUploadProgress(pct));
        creation.setSelectedMedia({
          id: uploaded.mediaId || `upload-${Date.now()}`,
          label: file.name,
          src: uploaded.publicUrl || previewUrl,
        });
        toast.success('Media uploaded');
        creation.setStep('editor');
      } catch {
        toast.error('Upload failed — using local preview');
        creation.setSelectedMedia({
          id: `upload-${Date.now()}`,
          label: file.name,
          src: previewUrl,
        });
        creation.setStep('editor');
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
      }
    },
    [creation]
  );

  const { getRootProps, getInputProps, isDragActive, open: openFilePicker } = useDropzone({
    onDrop,
    accept: { 'image/*': [], 'video/*': [] },
    multiple: false,
    noClick: true,
  });

  useEffect(() => {
    if (creation.step !== 'details') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') creation.setStep('editor');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [creation]);

  const titleMap: Record<string, string> = {
    post: 'Create a post',
    short: 'Create a short',
    story: 'Create a story',
    hashtag: 'Ghost note',
    'verified-voice': 'Verified voice',
  };

  /* ================= STEP 1: DROPZONE ================= */
  if (creation.step === 'dropzone') {
    return (
      <div className="min-h-screen bg-[#f6f6f7] text-black transition-colors dark:bg-[#0c0a1d] dark:text-white">
        <header className="flex items-center justify-between px-6 py-5">
          <button type="button" onClick={onClose} className="cursor-pointer">
            <BrandMark variant="header" isDark={isDark} />
          </button>
          <StudioHeaderRight
            isDark={isDark}
            onToggleTheme={onToggleTheme}
            onOpenNotifications={onOpenNotifications}
          />
        </header>

        <div className="flex min-h-[calc(100vh-110px)] items-center justify-center px-4 pb-12">
          <div
            {...getRootProps()}
            className={`flex h-[500px] sm:h-[563px] w-full max-w-[563px] flex-col items-center justify-center rounded-[32px] border border-dashed p-10 text-center shadow-xs transition dark:bg-[#1e1d30] ${
              isDragActive
                ? 'border-[#5f03ff] bg-[#f2eefd]'
                : 'border-[#c8c8cc] bg-white dark:border-white/15'
            }`}
          >
            <input {...getInputProps()} />
            <img src={FIGMA_ICONS.typePost} alt="" className="h-[58px] w-[58px] object-contain" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#5f03ff] dark:text-[#b794ff]">
              {titleMap[creation.postKind] || 'Create a post'}
            </p>
            <p className="mt-2 text-[16px] font-medium text-black dark:text-white">
              {isDragActive ? 'Drop your media here' : 'Drag (or) Select photos & videos here'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={isUploading}
                onClick={openFilePicker}
                className="inline-flex h-[46px] items-center gap-2.5 rounded-[12px] bg-black px-6 text-[14px] font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc] cursor-pointer"
              >
                <FigmaIcon src={FIGMA_ICONS.cursorSelect} mode="mask" className="h-4 w-4 text-white" />
                <span>
                  {isUploading ? `Uploading (${uploadProgress}%)...` : 'Select from computer'}
                </span>
              </button>
              {(creation.postKind === 'hashtag' || creation.postKind === 'verified-voice') && (
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => creation.setStep('details')}
                  className="inline-flex h-[46px] items-center rounded-[12px] border border-[#d0d5dd] px-5 text-[13.5px] font-semibold text-black transition hover:border-[#5f03ff] dark:border-white/20 dark:text-white cursor-pointer"
                >
                  {creation.postKind === 'hashtag' ? 'Write Ghost note' : 'Write Verified voice'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ================= STEP 2 + STEP 3 MODAL OVERLAY ================= */
  return (
    <div className="relative min-h-screen bg-[#f6f6f7] text-black transition-colors dark:bg-[#0c0a1d] dark:text-white">
      {/* Studio Top Bar matching create_post_2.png */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit studio"
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-black shadow-xs transition hover:scale-105 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={
              creation.postKind === 'post'
                ? FIGMA_ICONS.typePost
                : creation.postKind === 'story'
                  ? FIGMA_ICONS.typeStory
                  : creation.postKind === 'hashtag'
                    ? FIGMA_ICONS.typeGhost
                    : creation.postKind === 'verified-voice'
                      ? FIGMA_ICONS.typeVerified
                      : FIGMA_ICONS.typeShort
            }
            alt=""
            className="h-[22px] w-[22px] object-contain"
          />
          <h1 className="text-[17px] font-medium text-black dark:text-white">
            {titleMap[creation.postKind] || 'Create a short'}
          </h1>
        </div>

        <StudioHeaderRight
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          onOpenNotifications={onOpenNotifications}
        />
      </header>

      {/* Main 6-Panel Studio Grid matching create_post_2.png */}
      <div className="mx-auto grid max-w-[1700px] grid-cols-1 lg:grid-cols-[290px_1fr_320px] gap-4 px-5 pb-8">
        {/* LEFT COLUMN: Filters + Import Media */}
        <div className="space-y-4">
          {/* Filters Panel (12 filters Aura..Halo) */}
          <section className="rounded-[24px] bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)] dark:border dark:border-white/10 dark:bg-[#1e1d30]">
            <div className="mb-3 flex items-center gap-2">
              <FigmaIcon src={FIGMA_ICONS.studioFilters} mode="mask" className="h-4 w-4" />
              <h2 className="text-[13.5px] font-bold text-black dark:text-white">Filters</h2>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {creation.filters.map((f) => {
                const active = creation.activeFilter.id === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => creation.setActiveFilter(f)}
                    className="text-center cursor-pointer group"
                  >
                    <div
                      className={`h-[64px] overflow-hidden rounded-[12px] border-2 transition ${
                        active ? 'border-[#5f03ff]' : 'border-transparent group-hover:border-black/15'
                      }`}
                    >
                      <img
                        src={MEDIA.studio.filterThumb}
                        alt={f.name}
                        style={{ filter: f.css }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span
                      className={`mt-1 block text-[11px] ${
                        active
                          ? 'font-bold text-[#5f03ff] dark:text-[#b794ff]'
                          : 'font-medium text-[#555555] dark:text-slate-300'
                      }`}
                    >
                      {f.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Import Media Panel */}
          <section className="rounded-[24px] bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)] dark:border dark:border-white/10 dark:bg-[#1e1d30]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImagePlus className="h-4 w-4 text-black dark:text-white" />
                <h2 className="text-[13.5px] font-bold text-black dark:text-white">Import Media</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  const nextIdx =
                    (creation.gallery.findIndex((g) => g.id === creation.selectedMedia.id) + 1) %
                    creation.gallery.length;
                  creation.setSelectedMedia(creation.gallery[nextIdx]);
                }}
                aria-label="Add media"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#d0d5dd] text-black transition hover:border-[#5f03ff] hover:text-[#5f03ff] dark:border-white/20 dark:text-white cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {creation.gallery.map((g) => {
                const selected = creation.selectedMedia.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => creation.setSelectedMedia(g)}
                    className="group relative h-[84px] overflow-hidden rounded-[14px] cursor-pointer"
                  >
                    <img src={g.src} alt={g.label} className="h-full w-full object-cover" />
                    <span
                      className={`absolute top-2 right-2 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full border transition ${
                        selected
                          ? 'border-white bg-white/95 text-[#5f03ff]'
                          : 'border-white/80 bg-black/25'
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    <span className="absolute bottom-1.5 left-2 text-[11px] font-medium text-white drop-shadow">
                      {g.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* CENTER COLUMN: Checkerboard Preview Canvas + Audio Trimmer + Share Button */}
        <div className="flex flex-col gap-4">
          {/* Canvas Card */}
          <div className="relative flex flex-1 min-h-[420px] items-center justify-center overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.04)] dark:border dark:border-white/10 dark:bg-[#1e1d30]">
            {/* Subtle checkerboard dot/square canvas texture */}
            <div
              className="pointer-events-none absolute inset-4 rounded-[18px] opacity-40 dark:opacity-15"
              style={{
                backgroundImage:
                  'linear-gradient(45deg, #ededf0 25%, transparent 25%), linear-gradient(-45deg, #ededf0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ededf0 75%), linear-gradient(-45deg, transparent 75%, #ededf0 75%)',
                backgroundSize: '16px 16px',
                backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
              }}
            />

            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <div className="relative w-full max-w-[780px] overflow-hidden rounded-[24px] shadow-xl">
                {/\.(mp4|webm|mov)(\?|$)/i.test(creation.selectedMedia.src) ? (
                  <video
                    src={creation.selectedMedia.src}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      filter: `${creation.activeFilter.css === 'none' ? '' : creation.activeFilter.css} brightness(${creation.brightness}%) contrast(${creation.contrast}%) saturate(${saturation}%) blur(${adjustBlur}px)`,
                      transform: `scale(${zoom}) rotate(${rotationDeg}deg)`,
                    }}
                    className="max-h-[460px] w-full object-cover transition-transform duration-150"
                  />
                ) : cropMode ? (
                  <div className="relative h-[420px] w-full bg-black">
                    <Cropper
                      image={creation.selectedMedia.src}
                      crop={crop}
                      zoom={zoom}
                      aspect={16 / 9}
                      onCropChange={setCrop}
                      onZoomChange={setZoom}
                      onCropComplete={(_, areaPixels) => setCroppedArea(areaPixels)}
                    />
                  </div>
                ) : (
                  <img
                    src={creation.selectedMedia.src}
                    alt="Canvas Preview"
                    style={{
                      filter: `${creation.activeFilter.css === 'none' ? '' : creation.activeFilter.css} brightness(${creation.brightness}%) contrast(${creation.contrast}%) saturate(${saturation}%) blur(${adjustBlur}px)`,
                      transform: `scale(${zoom}) rotate(${rotationDeg}deg)`,
                    }}
                    className="max-h-[460px] w-full object-cover transition-transform duration-150"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setCropMode((c) => !c)}
                  className="absolute top-3 right-3 z-20 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs transition hover:bg-[#5f03ff] cursor-pointer"
                >
                  {cropMode ? 'Done Crop' : 'Crop'}
                </button>
                <div className="hidden" aria-hidden="true">
                  <Stage width={100} height={40}>
                    <Layer>
                      <KonvaText text={creation.overlayText} fill={creation.textColor} />
                    </Layer>
                  </Stage>
                </div>
                {creation.overlayText && (
                  <p
                    style={{
                      color: creation.textColor,
                      textAlign: creation.textAlign,
                      opacity: textOpacity / 100,
                      fontSize,
                      lineHeight: lineHeightLabel === 'Auto' ? 1.05 : 1.35,
                      letterSpacing: trackingLabel === '0%' ? '-0.02em' : '0.06em',
                      fontWeight: isBold ? 800 : fontWeight === 'Regular' ? 500 : 700,
                      mixBlendMode: textBlendMode,
                      WebkitTextStroke:
                        textEffect === 'outline' ? '1.5px rgba(0,0,0,0.75)' : undefined,
                      textShadow:
                        textEffect === 'neon'
                          ? '0 0 18px rgba(95,3,255,0.85), 0 4px 12px rgba(0,0,0,0.45)'
                          : '0 4px 12px rgba(0,0,0,0.45)',
                    }}
                    className={`pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 leading-none tracking-tight ${
                      isBold ? 'font-extrabold' : 'font-medium'
                    } ${isItalic ? 'italic' : ''} ${isUnderline ? 'underline' : ''}`}
                  >
                    {creation.overlayText}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Audio Card + Waveform + Share Button */}
          <section className="relative rounded-[24px] bg-white px-5 pt-4 pb-12 shadow-[0_1px_6px_rgba(0,0,0,0.04)] dark:border dark:border-white/10 dark:bg-[#1e1d30]">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FigmaIcon src={FIGMA_ICONS.studioAudio} mode="mask" className="h-4 w-4" />
                <h2 className="text-[13.5px] font-bold text-black dark:text-white">Audio</h2>
              </div>
              <span className="text-[12px] font-medium text-[#737373] dark:text-slate-400">
                Trending ↗
              </span>
              <Search className="h-4 w-4 text-black dark:text-slate-300" />
            </div>

            <div className="no-scrollbar flex gap-5 overflow-x-auto pb-3">
              {creation.tracks.map((t) => {
                const selected = creation.selectedAudio.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => creation.setSelectedAudio(t)}
                    className={`flex shrink-0 items-center gap-3 rounded-[12px] p-1.5 text-left transition cursor-pointer ${
                      selected ? 'bg-[#f2eefd] dark:bg-[#5f03ff]/20' : 'hover:bg-black/5'
                    }`}
                  >
                    <img
                      src={t.cover}
                      alt={t.title}
                      className="h-[46px] w-[46px] rounded-[10px] object-cover"
                    />
                    <div>
                      <p className="text-[13.5px] font-bold text-black dark:text-white">
                        {t.title}
                      </p>
                      <p className="text-[11px] text-[#737373] dark:text-slate-400">
                        {t.artist} | {t.bpm} | {t.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-black/15 dark:bg-white/20" />

            {/* Purple Audio Waveform with Trim Window */}
            <div className="space-y-2">
              <div className="relative flex h-[74px] items-center justify-center gap-[4px] overflow-hidden">
                {WAVE_BARS.map((h, i) => {
                  const pct = (i / WAVE_BARS.length) * 100;
                  const inTrim = pct >= audioTrimStart && pct <= audioTrimEnd;
                  return (
                    <span
                      key={i}
                      style={{ height: `${h}px` }}
                      className={`w-[3px] rounded-full transition-colors ${
                        inTrim ? 'bg-[#5f03ff]' : 'bg-[#d5bdfc] dark:bg-[#5f03ff]/35'
                      }`}
                    />
                  );
                })}
                {/* Active Scrubber Trim Frame */}
                <div
                  style={{ left: `${audioTrimStart}%`, right: `${100 - audioTrimEnd}%` }}
                  className="pointer-events-none absolute top-0 bottom-0 rounded-[12px] border-[1.5px] border-black dark:border-white"
                >
                  <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-5 w-2 rounded-full bg-[#181818] dark:bg-white" />
                  <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-5 w-2 rounded-full bg-[#181818] dark:bg-white" />
                </div>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[#737373]">
                <button
                  type="button"
                  onClick={() => setAudioPlaying((p) => !p)}
                  className="rounded-full bg-[#f2eefd] px-3 py-1 font-semibold text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#b794ff] cursor-pointer"
                >
                  {audioPlaying ? 'Pause preview' : 'Play preview'}
                </button>
                <input
                  type="range"
                  min={0}
                  max={Math.max(10, audioTrimEnd - 15)}
                  value={audioTrimStart}
                  onChange={(e) => setAudioTrimStart(Number(e.target.value))}
                  aria-label="Audio trim start"
                  className="flex-1 accent-[#5f03ff]"
                />
                <input
                  type="range"
                  min={Math.min(90, audioTrimStart + 15)}
                  max={100}
                  value={audioTrimEnd}
                  onChange={(e) => setAudioTrimEnd(Number(e.target.value))}
                  aria-label="Audio trim end"
                  className="flex-1 accent-[#5f03ff]"
                />
              </div>
            </div>

            {/* Bottom Centered Share Button matching create_post_2.png */}
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => creation.setStep('details')}
                className="inline-flex h-[46px] w-[154px] items-center justify-center gap-2 rounded-[12px] bg-[#5f03ff] text-[14px] font-semibold text-white shadow-md shadow-[#5f03ff]/25 transition hover:bg-[#4900cc] cursor-pointer"
              >
                <FigmaIcon src={FIGMA_ICONS.sendOutline} mode="mask" className="h-4 w-4 text-white" />
                <span>Share</span>
              </button>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Text Inspector + Image Edit */}
        <div className="space-y-4">
          {/* Text Controls Card */}
          <section className="rounded-[24px] bg-white p-4 space-y-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.04)] dark:border dark:border-white/10 dark:bg-[#1e1d30]">
            <div className="flex items-center gap-2">
              <FigmaIcon src={FIGMA_ICONS.studioText} mode="mask" className="h-4 w-4" />
              <h2 className="text-[13.5px] font-bold text-black dark:text-white">Text</h2>
            </div>

            <div className="flex items-center justify-between rounded-[10px] border border-[#e5e5ea] px-3 py-2 dark:border-white/15">
              <input
                type="text"
                value={creation.overlayText}
                onChange={(e) => creation.setOverlayText(e.target.value)}
                className="w-full bg-transparent text-[13px] text-black outline-none dark:text-white"
              />
              <ChevronDown className="h-4 w-4 text-[#737373]" />
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-[12.5px]">
              <button
                type="button"
                onClick={() => setFontWeight((w) => (w === 'Regular' ? 'Medium' : 'Regular'))}
                className="flex items-center justify-between rounded-[10px] border border-[#e5e5ea] px-3 py-2 text-[#555555] dark:border-white/15 dark:text-slate-300 cursor-pointer"
              >
                <span>{fontWeight}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setFontSize((s) => (s === '42px' ? '34px' : '42px'))}
                className="flex items-center justify-between rounded-[10px] border border-[#e5e5ea] px-3 py-2 text-[#555555] dark:border-white/15 dark:text-slate-300 cursor-pointer"
              >
                <span>↑ Size</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setLineHeightLabel((l) => (l === 'Auto' ? '1.2' : 'Auto'))}
                className="flex items-center justify-between rounded-[10px] border border-[#e5e5ea] px-3 py-2 text-[#555555] dark:border-white/15 dark:text-slate-300 cursor-pointer"
              >
                <span>≡ {lineHeightLabel}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTrackingLabel((t) => (t === '0%' ? '2%' : '0%'))}
                className="flex items-center justify-between rounded-[10px] border border-[#e5e5ea] px-3 py-2 text-[#555555] dark:border-white/15 dark:text-slate-300 cursor-pointer"
              >
                <span>[||] {trackingLabel}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-bold text-black dark:text-white">Alignment</p>
              <div className="flex items-center gap-2">
                <div className="flex flex-1 items-center justify-between rounded-[10px] border border-[#e5e5ea] px-2.5 py-1.5 dark:border-white/15">
                  {([
                    ['left', AlignLeft],
                    ['center', AlignCenter],
                    ['right', AlignRight],
                    ['justify', AlignJustify],
                  ] as const).map(([align, Icon]) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => creation.setTextAlign(align)}
                      className={`p-1 rounded cursor-pointer ${
                        creation.textAlign === align
                          ? 'text-[#5f03ff]'
                          : 'text-[#555555] dark:text-slate-300'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>

                <div className="flex flex-1 items-center justify-between rounded-[10px] border border-[#e5e5ea] px-2.5 py-1.5 text-[12px] font-bold dark:border-white/15">
                  <button
                    type="button"
                    onClick={() => setIsBold((b) => !b)}
                    className={`px-1 cursor-pointer ${isBold ? 'text-[#5f03ff]' : 'text-[#555555]'}`}
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsItalic((i) => !i)}
                    className={`px-1 italic cursor-pointer ${
                      isItalic ? 'text-[#5f03ff]' : 'text-[#555555]'
                    }`}
                  >
                    I
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsUnderline((u) => !u)}
                    className={`px-1 underline cursor-pointer ${
                      isUnderline ? 'text-[#5f03ff]' : 'text-[#555555]'
                    }`}
                  >
                    U
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsBold(false);
                      setIsItalic(false);
                      setIsUnderline(false);
                    }}
                    title="Reset text formatting"
                    aria-label="Reset text formatting"
                    className="px-1 text-[#555555] hover:text-[#5f03ff] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-bold text-black dark:text-white">Appearance</p>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="flex items-center gap-2 rounded-[10px] border border-[#e5e5ea] px-3 py-2 text-[12px] dark:border-white/15 cursor-pointer">
                  <input
                    type="color"
                    value={creation.textColor}
                    onChange={(e) => creation.setTextColor(e.target.value)}
                    className="h-4 w-4 shrink-0 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span className="text-[#555555] dark:text-slate-300">{creation.textColor}</span>
                </label>
                <select
                  value={textBlendMode}
                  onChange={(e) =>
                    setTextBlendMode(e.target.value as 'normal' | 'multiply' | 'screen' | 'overlay')
                  }
                  aria-label="Text blend mode"
                  className="rounded-[10px] border border-[#e5e5ea] bg-transparent px-3 py-2 text-[12px] text-[#555555] outline-none dark:border-white/15 dark:bg-[#1e1d30] dark:text-slate-300 cursor-pointer"
                >
                  <option value="normal">Normal</option>
                  <option value="multiply">Multiply</option>
                  <option value="screen">Screen</option>
                  <option value="overlay">Overlay</option>
                </select>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={textOpacity}
                onChange={(e) => setTextOpacity(Number(e.target.value))}
                className="mt-3 w-full accent-black dark:accent-[#5f03ff]"
              />
            </div>

            <div>
              <p className="mb-2 text-[12px] font-bold text-black dark:text-white">Effects</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'shadow', label: 'Drop Shadow' },
                  { id: 'outline', label: 'Outline' },
                  { id: 'neon', label: 'Neon Glow' },
                ].map((eff) => (
                  <button
                    key={eff.id}
                    type="button"
                    onClick={() => setTextEffect(eff.id)}
                    className={`rounded-[12px] border px-2 py-2.5 text-center text-[11.5px] font-medium whitespace-nowrap transition cursor-pointer ${
                      textEffect === eff.id
                        ? 'border-[#5f03ff] bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/20 dark:text-[#b794ff]'
                        : 'border-[#e5e5ea] text-black hover:border-[#5f03ff] dark:border-white/15 dark:text-white'
                    }`}
                  >
                    {eff.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Image Edit Sliders Card */}
          <section className="rounded-[24px] bg-white p-4 space-y-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.04)] dark:border dark:border-white/10 dark:bg-[#1e1d30]">
            <div className="flex items-center gap-2">
              <FigmaIcon src={FIGMA_ICONS.studioImageEdit} mode="mask" className="h-4 w-4" />
              <h2 className="text-[13.5px] font-bold text-black dark:text-white">Image Edit</h2>
            </div>

            {[
              {
                label: 'Adjust',
                icon: Sparkles,
                value: adjustBlur,
                min: 0,
                max: 8,
                set: setAdjustBlur,
              },
              {
                label: 'Crop',
                icon: Move,
                value: Math.round(zoom * 100),
                min: 100,
                max: 220,
                set: (v: number) => setZoom(v / 100),
              },
              {
                label: 'Rotate',
                icon: RotateCw,
                value: rotationDeg,
                min: -45,
                max: 45,
                set: setRotationDeg,
              },
              {
                label: 'Brightness',
                icon: Sun,
                value: creation.brightness,
                min: 60,
                max: 140,
                set: creation.setBrightness,
              },
              {
                label: 'Contrast',
                icon: Contrast,
                value: creation.contrast,
                min: 60,
                max: 140,
                set: creation.setContrast,
              },
              {
                label: 'Saturation',
                icon: Droplets,
                value: saturation,
                min: 50,
                max: 160,
                set: setSaturation,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <label key={item.label} className="grid grid-cols-[110px_1fr] items-center gap-3 text-[12px]">
                  <span className="flex items-center gap-2 font-medium text-[#333333] dark:text-slate-300">
                    <Icon className="h-4 w-4 text-[#333333] dark:text-slate-300" />
                    {item.label}
                  </span>
                  <input
                    type="range"
                    min={item.min || 0}
                    max={item.max || 100}
                    value={item.value}
                    onChange={(e) => item.set(Number(e.target.value))}
                    className="w-full accent-black dark:accent-[#5f03ff]"
                  />
                </label>
              );
            })}
          </section>
        </div>
      </div>

      {/* ================= STEP 3: SHARE / POST MODAL OVERLAY ================= */}
      {creation.step === 'details' && (
        <div
          onClick={() => creation.setStep('editor')}
          className="animate-[infliq-fade-in_0.16s_ease-out] fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-[infliq-pop-in_0.2s_ease-out] w-full max-w-[920px] max-h-[92vh] overflow-y-auto rounded-[32px] sm:rounded-[40px] bg-white p-6 sm:p-8 shadow-2xl dark:border dark:border-white/15 dark:bg-[#1e1d30]"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={authUser?.avatar || logoBlack}
                  alt={authUser?.name || authUser?.username || 'Profile'}
                  className="h-11 w-11 rounded-full object-cover bg-[#f2eefd]"
                />
                <span className="text-[16px] font-bold text-black dark:text-white">
                  {authUser?.name || authUser?.username || 'INFLIQ User'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => creation.setStep('editor')}
                aria-label="Close share sheet"
                className="rounded-lg p-1.5 text-[#555555] hover:bg-black/5 dark:text-slate-300 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <label className="block">
              <span className="text-[14px] font-medium text-black dark:text-white">Message</span>
              <div className="mt-2 rounded-[14px] border border-[#d0d5dd] bg-white p-4 dark:border-white/15 dark:bg-[#141226]">
                <textarea
                  rows={5}
                  maxLength={3000}
                  value={creation.caption}
                  onChange={(e) => creation.setCaption(e.target.value)}
                  placeholder="Type"
                  className="w-full resize-none bg-transparent text-[14px] text-black outline-none placeholder:text-[#8e8e93] dark:text-white"
                />
                <div className="mt-2 flex items-center justify-between text-[#8e8e93]">
                  <button
                    type="button"
                    onClick={() => creation.setCaption(`${creation.caption}${creation.caption ? ' ' : ''}✨`)}
                    aria-label="Insert sparkle emoji"
                    className="hover:text-[#5f03ff] cursor-pointer"
                  >
                    <Smile className="h-4 w-4" />
                  </button>
                  <span className="text-[12px]">{creation.caption.length}/3000</span>
                </div>
              </div>
            </label>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-black dark:text-white">Location</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof navigator !== 'undefined' && navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition(
                          (pos) =>
                            creation.setLocation(
                              `${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`
                            ),
                          () => creation.setLocation('San Francisco, CA')
                        );
                      } else {
                        creation.setLocation('San Francisco, CA');
                      }
                    }}
                    className="text-[11.5px] font-semibold text-[#5f03ff] hover:underline dark:text-[#b794ff] cursor-pointer"
                  >
                    Use GPS
                  </button>
                </div>
                <label className="mt-1.5 flex h-[46px] items-center justify-between rounded-[12px] border border-[#d0d5dd] px-3.5 text-[13.5px] dark:border-white/15">
                  <span className="flex flex-1 items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#737373]" />
                    <input
                      type="text"
                      value={creation.location}
                      onChange={(e) => creation.setLocation(e.target.value)}
                      placeholder="Add location"
                      className="w-full bg-transparent outline-none placeholder:text-[#737373]"
                    />
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#737373]" />
                </label>
              </div>

              <div>
                <span className="text-[14px] font-medium text-black dark:text-white">Tag</span>
                <label className="mt-1.5 flex h-[46px] items-center justify-between rounded-[12px] border border-[#d0d5dd] px-3.5 text-[13.5px] dark:border-white/15">
                  <span className="flex flex-1 items-center gap-2">
                    <UserPlus className="h-4 w-4 text-[#737373]" />
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="Add Participants"
                      className="w-full bg-transparent outline-none placeholder:text-[#737373]"
                    />
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#737373]" />
                </label>
              </div>

              <div>
                <span className="text-[14px] font-medium text-black dark:text-white">Music &amp; Audio</span>
                <label className="mt-1.5 flex h-[46px] items-center gap-2 rounded-[12px] border border-[#d0d5dd] px-3.5 text-[13.5px] dark:border-white/15">
                  <Music className="h-4 w-4 shrink-0 text-[#737373]" />
                  <select
                    value={selectedMusic}
                    onChange={(e) => setSelectedMusic(e.target.value)}
                    className="w-full bg-transparent outline-none dark:bg-[#1e1d30]"
                  >
                    <option value="None">No background audio</option>
                    <option value="Sunset Lo-Fi">Sunset Lo-Fi — Chill Beats</option>
                    <option value="Neon Pulse">Neon Pulse — Synthwave</option>
                    <option value="Acoustic Morning">Acoustic Morning — Indie</option>
                    <option value="Cyber Bass">Cyber Bass — Electronic</option>
                  </select>
                </label>
              </div>

              <div>
                <span className="text-[14px] font-medium text-black dark:text-white">
                  Format &amp; Filter Engine
                </span>
                <div className="mt-1.5 flex gap-2">
                  <select
                    value={postFormat}
                    onChange={(e) => setPostFormat(e.target.value as 'post' | 'video' | 'short')}
                    className="h-[46px] flex-1 rounded-[12px] border border-[#d0d5dd] bg-transparent px-3 text-[13px] outline-none dark:border-white/15 dark:bg-[#1e1d30]"
                  >
                    <option value="post">Feed Post (Image)</option>
                    <option value="video">Vision Video</option>
                    <option value="short">Reel / Short</option>
                  </select>
                  <select
                    value={activeFilterEngine}
                    onChange={(e) =>
                      setActiveFilterEngine(e.target.value as 'css' | 'fabric' | 'konva' | 'pixi')
                    }
                    className="h-[46px] flex-1 rounded-[12px] border border-[#d0d5dd] bg-transparent px-3 text-[13px] outline-none dark:border-white/15 dark:bg-[#1e1d30]"
                  >
                    <option value="css">CSS Filter</option>
                    <option value="fabric">Fabric.js</option>
                    <option value="konva">Konva</option>
                    <option value="pixi">PixiJS</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="my-6 border-t border-dashed border-[#d9d9d9] dark:border-white/15" />

            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                disabled={creation.isPublishing}
                onClick={async () => {
                  await creation.publishPost();
                  creation.setStep('dropzone');
                  onClose();
                }}
                className="inline-flex h-[48px] w-[156px] items-center justify-center gap-2 rounded-[12px] bg-[#5f03ff] text-[14.5px] font-semibold text-white shadow-md shadow-[#5f03ff]/25 transition hover:bg-[#4900cc] disabled:opacity-60 cursor-pointer"
              >
                <FigmaIcon src={FIGMA_ICONS.sendOutline} mode="mask" className="h-4 w-4 text-white" />
                <span>{creation.isPublishing ? 'Posting...' : 'Post'}</span>
              </button>

              {creation.publishedBanner && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Post shared to your INFLIQ feed!
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
