'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  X,
  Camera,
  Image as ImageIcon,
  Check,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';

export const VendorImageManagerModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { currentVendor, updateVendorProfileImages, t } = useApp();

  const [coverUrl, setCoverUrl] = useState(currentVendor?.coverImage || '');
  const [avatarUrl, setAvatarUrl] = useState(currentVendor?.avatar || '');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  if (!isOpen || !currentVendor) return null;

  const presetCovers = [
    {
      title: 'Grand Royal Mandap & Crystals',
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&auto=format&fit=crop&q=80',
    },
    {
      title: 'German Hanger Banquet Pavilion',
      url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&auto=format&fit=crop&q=80',
    },
    {
      title: 'Exotic Floral Arch & Warm Lighting',
      url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&auto=format&fit=crop&q=80',
    },
    {
      title: 'Golden Fairy Light Canopy Tent',
      url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1200&auto=format&fit=crop&q=80',
    },
    {
      title: 'Truss Stage & Beam Spotlights',
      url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&auto=format&fit=crop&q=80',
    },
  ];

  const presetAvatars = [
    {
      title: 'Luxury Gold Monogram',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    },
    {
      title: 'Artisan Tent Craftsman',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    },
    {
      title: 'Event Design Studio',
      url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateVendorProfileImages({
      coverImage: coverUrl || currentVendor.coverImage,
      avatar: avatarUrl || currentVendor.avatar,
      newGalleryPhoto: newGalleryUrl || undefined,
    });
    setNewGalleryUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#9E9E9E] hover:text-white hover:bg-[#121212] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">
              {t('image_mgr_title')}
            </h3>
            <p className="text-xs text-[#9E9E9E]">
              {t('image_mgr_sub')}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Section 1: Cover Banner Image */}
          <div className="space-y-3 p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E]">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                {t('image_mgr_cover')}
              </label>
              <span className="text-[10px] text-[#9E9E9E]">High resolution (1200 x 400 recommended)</span>
            </div>

            {/* Preview */}
            <div className="relative h-28 w-full rounded-xl overflow-hidden border border-[#2E2E2E] bg-[#1E1E1E]">
              <img
                src={coverUrl || currentVendor.coverImage}
                alt="Banner Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[9px] font-bold text-[#00E5FF] uppercase">
                Active Cover Banner
              </div>
            </div>

            {/* URL Input */}
            <div>
              <input
                type="url"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="Paste custom image URL (e.g. https://...)"
                className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>

            {/* Presets */}
            <div>
              <div className="text-[10px] text-[#9E9E9E] font-semibold mb-1.5 uppercase">
                Or choose from HD Wedding Decor Presets:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {presetCovers.map((preset) => (
                  <button
                    key={preset.title}
                    type="button"
                    onClick={() => setCoverUrl(preset.url)}
                    className={`relative h-14 rounded-lg overflow-hidden border text-left p-1 text-[10px] font-semibold flex items-end transition ${
                      coverUrl === preset.url
                        ? 'border-[#00E5FF] ring-2 ring-[#00E5FF]/40'
                        : 'border-[#2E2E2E] hover:border-[#00E5FF]/50'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60" />
                    <span className="relative z-10 text-white font-medium truncate w-full">
                      {preset.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Avatar / Shop Logo */}
          <div className="space-y-3 p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E]">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                {t('image_mgr_avatar')}
              </label>
              <span className="text-[10px] text-[#9E9E9E]">Square (300 x 300)</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-[#00E5FF] bg-[#1E1E1E] shrink-0">
                <img
                  src={avatarUrl || currentVendor.avatar}
                  alt="Avatar Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow space-y-2">
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="Paste Avatar/Logo URL"
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
                <div className="flex items-center gap-2">
                  {presetAvatars.map((p) => (
                    <button
                      key={p.title}
                      type="button"
                      onClick={() => setAvatarUrl(p.url)}
                      className="px-2 py-1 rounded bg-[#1E1E1E] hover:bg-[#252525] border border-[#2E2E2E] text-[10px] text-[#E0E0E0] font-medium truncate"
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Add New Portfolio Work Photo */}
          <div className="space-y-3 p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E]">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#7C4DFF]">
                {t('image_mgr_gallery')}
              </label>
              <span className="text-[10px] text-[#9E9E9E]">
                Currently: {currentVendor.galleryPhotos.length} Photos
              </span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="url"
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                placeholder="Paste event setup photo URL to add to your portfolio"
                className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
              <button
                type="button"
                onClick={() => {
                  if (newGalleryUrl) {
                    updateVendorProfileImages({ newGalleryPhoto: newGalleryUrl });
                    setNewGalleryUrl('');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#6200EA] hover:bg-[#7C4DFF] text-white font-bold text-xs shrink-0 shadow-indigo-sm"
              >
                Add Photo
              </button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-1">
              {currentVendor.galleryPhotos.map((url, i) => (
                <div
                  key={i}
                  className="relative h-14 rounded-lg overflow-hidden border border-[#2E2E2E]"
                >
                  <img src={url} alt={`Work ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#2E2E2E]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#121212] hover:bg-[#252525] text-[#E0E0E0] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs shadow-indigo-sm transition transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Check className="w-4 h-4 text-[#00E5FF]" />
              <span>{t('image_mgr_save')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
