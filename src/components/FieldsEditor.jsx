import React, { useRef } from 'react';
import { Type, Palette, Sparkles, Upload, Image as ImageIcon, ChevronDown, Heading, Hash, MapPin, RotateCcw } from 'lucide-react';
import { BUILTIN_FONTS } from '../utils/constants';

export default function FieldsEditor({
  cardData = {},
  onCardDataChange,
  customFonts = [],
  imageUrl = '',
  onImageChange,
  activeThemeObj
}) {
  const allFonts = [...BUILTIN_FONTS, ...customFonts];
  const fileInputRef = useRef(null);

  const theme = activeThemeObj || {
    bgDark: '#0f172a',
    bgSurface: '#1e293b',
    bgCard: '#1e293b',
    border: 'rgba(255,255,255,0.2)',
    borderSubtle: 'rgba(255,255,255,0.08)',
    accent: '#ffffff',
    accentGlow: 'rgba(255,255,255,0.3)',
    accentText: '#ffffff',
    badgeBg: 'rgba(255,255,255,0.1)',
    textPrimary: '#ffffff',
    textMuted: '#94a3b8'
  };

  const update = (key, value) => {
    onCardDataChange(prev => ({ ...prev, [key]: value }));
  };

  const renderTextShadowControl = (prefix, label) => {
    const enabled = Boolean(cardData[`${prefix}ShadowEnabled`]);
    const color = cardData[`${prefix}ShadowColor`] || '#000000';
    const opacity = cardData[`${prefix}ShadowOpacity`] ?? 70;
    const blur = cardData[`${prefix}ShadowBlur`] ?? 12;
    const thickness = cardData[`${prefix}ShadowThickness`] ?? 2;
    const offsetY = cardData[`${prefix}ShadowOffsetY`] ?? 3;

    return (
      <div
        className="rounded-xl border p-2.5 space-y-2.5 mt-2"
        style={{
          backgroundColor: `${theme.bgDark}80`,
          borderColor: theme.borderSubtle
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-white">{label}</span>
          <button
            type="button"
            onClick={() => update(`${prefix}ShadowEnabled`, !enabled)}
            className="px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold transition-all border cursor-pointer"
            style={{
              backgroundColor: enabled ? theme.accent : theme.bgDark,
              borderColor: enabled ? theme.accent : theme.borderSubtle,
              color: enabled ? '#000' : theme.textMuted
            }}
          >
            {enabled ? 'مفعل ✓' : 'غير مفعل'}
          </button>
        </div>

        {enabled && (
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-semibold" style={{ color: theme.textMuted }}>لون الظل</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => update(`${prefix}ShadowColor`, e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-[10px] font-mono text-white/80">{color.toUpperCase()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between items-center mb-1 text-[10px] font-semibold" style={{ color: theme.textMuted }}>
                  <span>الشفافية</span>
                  <span className="px-1.5 py-0.2 rounded font-mono text-[9.5px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                    {opacity}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={opacity}
                  onChange={(e) => update(`${prefix}ShadowOpacity`, Number(e.target.value))}
                  className="luxury-slider"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 text-[10px] font-semibold" style={{ color: theme.textMuted }}>
                  <span>الانتشار</span>
                  <span className="px-1.5 py-0.2 rounded font-mono text-[9.5px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                    {blur}px
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="60"
                  value={blur}
                  onChange={(e) => update(`${prefix}ShadowBlur`, Number(e.target.value))}
                  className="luxury-slider"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 text-[10px] font-semibold" style={{ color: theme.textMuted }}>
                  <span>السماكة والحدة</span>
                  <span className="px-1.5 py-0.2 rounded font-mono text-[9.5px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                    {thickness}x
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={thickness}
                  onChange={(e) => update(`${prefix}ShadowThickness`, Number(e.target.value))}
                  className="luxury-slider"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 text-[10px] font-semibold" style={{ color: theme.textMuted }}>
                  <span>الإزاحة الرأسية</span>
                  <span className="px-1.5 py-0.2 rounded font-mono text-[9.5px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                    {offsetY}px
                  </span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  value={offsetY}
                  onChange={(e) => update(`${prefix}ShadowOffsetY`, Number(e.target.value))}
                  className="luxury-slider"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (onImageChange) onImageChange(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Quick Image Uploader */}
      <div
        className="p-3.5 sm:p-4 rounded-2xl border flex items-center justify-between gap-3 shadow-md transition-colors duration-200"
        style={{
          backgroundColor: theme.bgSurface,
          borderColor: theme.borderSubtle
        }}
      >
        <div className="flex items-center gap-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-inner border"
            style={{
              backgroundColor: theme.bgDark,
              borderColor: theme.borderSubtle,
              color: theme.accent
            }}
          >
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="flex flex-col justify-center">
            <div className="font-extrabold text-xs leading-normal mb-1.5" style={{ color: theme.textPrimary }}>صورة العقار الأساسية</div>
            <div className="text-[10.5px] leading-relaxed" style={{ color: theme.textMuted }}>انقر لتغيير أو رفع صورة جديدة بجودة عالية</div>
          </div>
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-black text-xs shadow-md transition-all active:scale-95 cursor-pointer shrink-0"
          style={{
            backgroundColor: theme.accent,
            color: theme.bgDark,
            boxShadow: `0 0 12px ${theme.accentGlow}`
          }}
        >
          <Upload className="w-3.5 h-3.5" />
          <span>رفع صورة</span>
        </button>
      </div>

      {/* Main Title Section */}
      <div
        className="p-4 sm:p-5 rounded-2xl border space-y-3.5 shadow-sm transition-colors duration-200"
        style={{
          backgroundColor: theme.bgSurface,
          borderColor: theme.borderSubtle
        }}
      >
        <div
          className="flex items-center justify-between pb-2.5 border-b"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-black shadow-inner border"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.accent
              }}
            >
              <Type className="w-4 h-4" />
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="font-black text-xs leading-normal mb-1.5" style={{ color: theme.textPrimary }}>العنوان الرئيسي</h4>
              <p className="text-[10.5px] leading-relaxed" style={{ color: theme.textMuted }}>النص البارز في أعلى الغلاف</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className="text-[9px] font-extrabold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: theme.badgeBg,
                color: theme.accentText,
                borderColor: theme.border
              }}
            >
              TITLE
            </span>
            <button
              onClick={() => {
                update('title', 'شقة للبيع');
                update('titleFont', 'Lalezar');
                update('titleSize', 38);
                update('titleOpacity', 100);
                update('titleColor', '#ffffff');
                update('titleShimmer', false);
              }}
              className="w-7 h-7 rounded-xl border flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.textMuted
              }}
              title="إعادة ضبط هذا القسم"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <input
            type="text"
            value={cardData.title || ''}
            onChange={(e) => update('title', e.target.value)}
            placeholder="شقة للبيع، فيلا فاخرة..."
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none transition-colors"
            style={{
              backgroundColor: theme.bgDark,
              borderColor: theme.borderSubtle,
              color: '#ffffff'
            }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {/* Font Select */}
          <div>
            <span className="text-[10.5px] block mb-1.5 font-semibold" style={{ color: theme.textMuted }}>نوع الخط:</span>
            <div className="relative">
              <select
                value={cardData.titleFont || 'Lalezar'}
                onChange={(e) => update('titleFont', e.target.value)}
                className="w-full px-3 pl-8 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer transition-colors"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle,
                  color: '#ffffff'
                }}
              >
                {allFonts.map((f) => (
                  <option key={f.id} value={f.id} style={{ backgroundColor: theme.bgDark, color: '#ffffff' }}>{f.name}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: theme.textMuted }} />
            </div>
          </div>

          {/* Size Slider */}
          <div>
            <div className="flex justify-between items-center text-[10.5px] mb-1.5 font-semibold" style={{ color: theme.textMuted }}>
              <span>الحجم</span>
              <span
                className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border text-white"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle
                }}
              >
                {cardData.titleSize || 38}px
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="56"
              value={cardData.titleSize || 38}
              onChange={(e) => update('titleSize', Number(e.target.value))}
              className="luxury-slider mt-1"
            />
          </div>

          {/* Font Opacity Slider */}
          <div>
            <div className="flex justify-between items-center text-[10.5px] mb-1.5 font-semibold" style={{ color: theme.textMuted }}>
              <span>شفافية الخط</span>
              <span
                className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border text-white"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle
                }}
              >
                {cardData.titleOpacity ?? 100}%
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={cardData.titleOpacity ?? 100}
              onChange={(e) => update('titleOpacity', Number(e.target.value))}
              className="luxury-slider mt-1"
            />
          </div>

          {/* Color and Shimmer */}
          <div className="flex items-center gap-2 pt-4">
            <label
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-colors shadow-sm"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.textPrimary
              }}
            >
              <Palette className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>اللون</span>
              <input
                type="color"
                value={cardData.titleColor || '#ffffff'}
                onChange={(e) => update('titleColor', e.target.value)}
                className="w-4 h-4 rounded cursor-pointer bg-transparent border-0"
              />
            </label>

            <button
              type="button"
              onClick={() => update('titleShimmer', !cardData.titleShimmer)}
              className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer shadow-sm"
              style={
                cardData.titleShimmer
                  ? {
                      backgroundColor: theme.accent,
                      color: theme.bgDark,
                      borderColor: theme.accent,
                      boxShadow: `0 0 10px ${theme.accentGlow}`
                    }
                  : {
                      backgroundColor: theme.bgDark,
                      borderColor: theme.borderSubtle,
                      color: theme.textMuted
                    }
              }
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>لمعة</span>
            </button>
          </div>
        </div>
        {renderTextShadowControl('title', 'ظل العنوان الرئيسي')}
      </div>

      {/* Hero Number & Unit Section */}
      <div
        className="p-4 sm:p-5 rounded-2xl border space-y-3.5 shadow-sm transition-colors duration-200"
        style={{
          backgroundColor: theme.bgSurface,
          borderColor: theme.borderSubtle
        }}
      >
        <div
          className="flex items-center justify-between pb-2.5 border-b"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-black shadow-inner border"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.accent
              }}
            >
              <Hash className="w-4 h-4" />
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="font-black text-xs leading-normal mb-1.5" style={{ color: theme.textPrimary }}>الرقم البطل والوحدة</h4>
              <p className="text-[10.5px] leading-relaxed" style={{ color: theme.textMuted }}>المساحة أو السعر أو عدد الغرف</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className="text-[9px] font-extrabold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: theme.badgeBg,
                color: theme.accentText,
                borderColor: theme.border
              }}
            >
              METRICS
            </span>
            <button
              onClick={() => {
                update('showSubtitle', false);
                update('subtitle', 'المساحة');
                update('heroNumber', '185');
                update('heroUnit', 'م²');
                update('heroFont', 'Lalezar');
                update('heroNumberSize', 76);
                update('heroNumberOpacity', 100);
                update('heroNumberColor', '#ffffff');
                update('heroShimmer', false);
              }}
              className="w-7 h-7 rounded-xl border flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.textMuted
              }}
              title="إعادة ضبط هذا القسم"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Subtitle Checkbox */}
        <div
          className="flex flex-col gap-2 p-2.5 rounded-xl border"
          style={{
            backgroundColor: theme.bgDark,
            borderColor: theme.borderSubtle
          }}
        >
          <div className="flex items-center justify-between">
            <label className="text-[11px] flex items-center gap-2 cursor-pointer font-medium" style={{ color: theme.textPrimary }}>
              <input
                type="checkbox"
                checked={cardData.showSubtitle || false}
                onChange={(e) => update('showSubtitle', e.target.checked)}
                className="rounded cursor-pointer"
              />
              <span>كلمة تمهيدية (مثال: "المساحة")</span>
            </label>
            {cardData.showSubtitle && (
              <div className="flex items-center gap-2">
                {/* Normal vs Bold Toggle */}
                <div
                  className="flex items-center rounded-lg border p-0.5"
                  style={{ backgroundColor: theme.bgSurface, borderColor: theme.borderSubtle }}
                >
                  <button
                    type="button"
                    onClick={() => update('subtitleWeight', 'normal')}
                    className={`px-2 py-0.5 rounded text-[10px] font-normal transition-all cursor-pointer ${
                      cardData.subtitleWeight === 'normal' ? 'bg-white/20 text-white font-medium shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    عادي
                  </button>
                  <button
                    type="button"
                    onClick={() => update('subtitleWeight', 'bold')}
                    className={`px-2 py-0.5 rounded text-[10px] font-black transition-all cursor-pointer ${
                      (cardData.subtitleWeight ?? 'bold') === 'bold' ? 'bg-white/20 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Bold عريض
                  </button>
                </div>

                <input
                  type="text"
                  value={cardData.subtitle || ''}
                  onChange={(e) => update('subtitle', e.target.value)}
                  placeholder="المساحة..."
                  className="px-3 py-1 rounded-lg border text-xs text-white outline-none w-28 font-bold"
                  style={{
                    backgroundColor: theme.bgSurface,
                    borderColor: theme.borderSubtle
                  }}
                />
              </div>
            )}
          </div>

          {/* Subtitle Spacing Slider & Controls */}
          {cardData.showSubtitle && (
            <div className="pt-2 border-t flex flex-col gap-2.5" style={{ borderColor: theme.borderSubtle }}>
              {/* Subtitle Font, Size & Color row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <div>
                  <span className="text-[10px] block mb-1 font-semibold" style={{ color: theme.textMuted }}>خط التمهيدية:</span>
                  <div className="relative">
                    <select
                      value={cardData.subtitleFont || 'Alexandria'}
                      onChange={(e) => update('subtitleFont', e.target.value)}
                      className="w-full px-2.5 pl-7 py-1.5 rounded-lg border text-xs font-bold outline-none cursor-pointer"
                      style={{ backgroundColor: theme.bgSurface, borderColor: theme.borderSubtle, color: '#ffffff' }}
                    >
                      {allFonts.map((f) => (
                        <option key={f.id} value={f.id} style={{ backgroundColor: theme.bgDark, color: '#ffffff' }}>{f.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: theme.textMuted }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] mb-1 font-semibold" style={{ color: theme.textMuted }}>
                    <span>حجم التمهيدية</span>
                    <span className="px-1.5 py-0.2 rounded font-mono text-[9px] font-bold border text-white" style={{ backgroundColor: theme.bgSurface, borderColor: theme.borderSubtle }}>
                      {cardData.subtitleSize || 18}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="32"
                    value={cardData.subtitleSize || 18}
                    onChange={(e) => update('subtitleSize', Number(e.target.value))}
                    className="luxury-slider"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] mb-1 font-semibold" style={{ color: theme.textMuted }}>
                    <span>شفافية التمهيدية</span>
                    <span className="px-1.5 py-0.2 rounded font-mono text-[9px] font-bold border text-white" style={{ backgroundColor: theme.bgSurface, borderColor: theme.borderSubtle }}>
                      {cardData.subtitleOpacity ?? 90}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={cardData.subtitleOpacity ?? 90}
                    onChange={(e) => update('subtitleOpacity', Number(e.target.value))}
                    className="luxury-slider"
                  />
                </div>

                <div className="flex items-center gap-1.5 pt-3">
                  <label
                    className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg border text-[10.5px] font-semibold cursor-pointer transition-colors shadow-sm"
                    style={{ backgroundColor: theme.bgSurface, borderColor: theme.borderSubtle, color: theme.textPrimary }}
                  >
                    <Palette className="w-3 h-3" style={{ color: theme.accent }} />
                    <span>لون التمهيدية</span>
                    <input
                      type="color"
                      value={cardData.subtitleColor || '#ffd700'}
                      onChange={(e) => update('subtitleColor', e.target.value)}
                      className="w-3.5 h-3.5 rounded cursor-pointer bg-transparent border-0"
                    />
                  </label>
                  {cardData.subtitleColor && (
                    <button
                      type="button"
                      onClick={() => update('subtitleColor', '')}
                      className="px-2 py-1.5 rounded-lg border text-[10px] font-bold cursor-pointer"
                      style={{ backgroundColor: theme.bgSurface, borderColor: theme.borderSubtle, color: theme.textMuted }}
                      title="استعادة لون الثيم التلقائي"
                    >
                      تلقائي
                    </button>
                  )}
                </div>
              </div>

              {/* Subtitle Distance */}
              <div className="pt-1 flex flex-col gap-1">
                <div className="flex justify-between items-center text-[10.5px] font-semibold" style={{ color: theme.textMuted }}>
                  <span>المسافة بين الكلمة التمهيدية والرقم:</span>
                  <span className="px-1.5 py-0.2 rounded font-mono text-[9.5px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                    {cardData.subtitleSpacing ?? 4}px
                  </span>
                </div>
                <input
                  type="range"
                  min="-24"
                  max="80"
                  value={cardData.subtitleSpacing ?? 4}
                  onChange={(e) => update('subtitleSpacing', Number(e.target.value))}
                  className="luxury-slider"
                />
              </div>
              {renderTextShadowControl('subtitle', 'ظل الكلمة التمهيدية')}
            </div>
          )}
        </div>

        {/* Number and Unit Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10.5px] font-semibold" style={{ color: theme.textMuted }}>الرقم العملاق:</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    const converted = String(cardData.heroNumber || '').replace(/[٠-٩]/g, (d) => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]);
                    update('heroNumber', converted);
                  }}
                  className="px-1.5 py-0.5 rounded text-[9.5px] font-bold border cursor-pointer"
                  style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle, color: theme.textPrimary }}
                  title="تحويل الرقم إلى إنجليزي"
                >
                  123
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const converted = String(cardData.heroNumber || '').replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
                    update('heroNumber', converted);
                  }}
                  className="px-1.5 py-0.5 rounded text-[9.5px] font-bold border cursor-pointer"
                  style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle, color: theme.textPrimary }}
                  title="تحويل الرقم إلى عربي"
                >
                  ١٢٣
                </button>
              </div>
            </div>
            <input
              type="text"
              value={cardData.heroNumber || ''}
              onChange={(e) => update('heroNumber', e.target.value)}
              placeholder="185..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-black outline-none transition-colors"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: '#ffffff'
              }}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10.5px] font-semibold" style={{ color: theme.textMuted }}>الوحدة:</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => update('heroUnit', 'م²')}
                  className="px-1.5 py-0.5 rounded text-[9.5px] font-bold border cursor-pointer"
                  style={{
                    backgroundColor: cardData.heroUnit === 'م²' ? theme.accent : theme.bgDark,
                    borderColor: cardData.heroUnit === 'م²' ? theme.accent : theme.borderSubtle,
                    color: cardData.heroUnit === 'م²' ? '#000' : theme.textPrimary
                  }}
                >
                  م²
                </button>
                <button
                  type="button"
                  onClick={() => update('heroUnit', 'm²')}
                  className="px-1.5 py-0.5 rounded text-[9.5px] font-bold border cursor-pointer"
                  style={{
                    backgroundColor: cardData.heroUnit === 'm²' ? theme.accent : theme.bgDark,
                    borderColor: cardData.heroUnit === 'm²' ? theme.accent : theme.borderSubtle,
                    color: cardData.heroUnit === 'm²' ? '#000' : theme.textPrimary
                  }}
                >
                  m²
                </button>
              </div>
            </div>
            <input
              type="text"
              value={cardData.heroUnit || ''}
              onChange={(e) => update('heroUnit', e.target.value)}
              placeholder="م²..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none transition-colors"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: '#ffffff'
              }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {/* Font Select */}
          <div>
            <span className="text-[10.5px] block mb-1.5 font-semibold" style={{ color: theme.textMuted }}>نوع الخط:</span>
            <div className="relative">
              <select
                value={cardData.heroFont || 'Lalezar'}
                onChange={(e) => update('heroFont', e.target.value)}
                className="w-full px-3 pl-8 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer transition-colors"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle,
                  color: '#ffffff'
                }}
              >
                {allFonts.map((f) => (
                  <option key={f.id} value={f.id} style={{ backgroundColor: theme.bgDark, color: '#ffffff' }}>{f.name}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: theme.textMuted }} />
            </div>
          </div>

          {/* Size Slider */}
          <div>
            <div className="flex justify-between items-center text-[10.5px] mb-1.5 font-semibold" style={{ color: theme.textMuted }}>
              <span>الحجم</span>
              <span
                className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border text-white"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle
                }}
              >
                {cardData.heroNumberSize || 76}px
              </span>
            </div>
            <input
              type="range"
              min="40"
              max="105"
              value={cardData.heroNumberSize || 76}
              onChange={(e) => update('heroNumberSize', Number(e.target.value))}
              className="luxury-slider mt-1"
            />
          </div>

          {/* Font Opacity Slider */}
          <div>
            <div className="flex justify-between items-center text-[10.5px] mb-1.5 font-semibold" style={{ color: theme.textMuted }}>
              <span>شفافية الرقم</span>
              <span
                className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border text-white"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle
                }}
              >
                {cardData.heroNumberOpacity ?? 100}%
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={cardData.heroNumberOpacity ?? 100}
              onChange={(e) => update('heroNumberOpacity', Number(e.target.value))}
              className="luxury-slider mt-1"
            />
          </div>

          {/* Color & Shimmer */}
          <div className="flex items-center gap-2 pt-4">
            <label
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-colors shadow-sm"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.textPrimary
              }}
            >
              <Palette className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>اللون</span>
              <input
                type="color"
                value={cardData.heroNumberColor || '#ffffff'}
                onChange={(e) => update('heroNumberColor', e.target.value)}
                className="w-4 h-4 rounded cursor-pointer bg-transparent border-0"
              />
            </label>

            <button
              type="button"
              onClick={() => update('heroShimmer', !cardData.heroShimmer)}
              className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer shadow-sm"
              style={
                cardData.heroShimmer
                  ? {
                      backgroundColor: theme.accent,
                      color: theme.bgDark,
                      borderColor: theme.accent,
                      boxShadow: `0 0 10px ${theme.accentGlow}`
                    }
                  : {
                      backgroundColor: theme.bgDark,
                      borderColor: theme.borderSubtle,
                      color: theme.textMuted
                    }
              }
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>لمعة</span>
            </button>
          </div>
        </div>
        {renderTextShadowControl('heroNumber', 'ظل الرقم العملاق')}
        {renderTextShadowControl('heroUnit', 'ظل الوحدة')}
      </div>

      {/* Bottom Pill Section */}
      <div
        className="p-4 sm:p-5 rounded-2xl border space-y-3.5 shadow-sm transition-colors duration-200"
        style={{
          backgroundColor: theme.bgSurface,
          borderColor: theme.borderSubtle
        }}
      >
        <div
          className="flex items-center justify-between pb-2.5 border-b"
          style={{ borderColor: theme.borderSubtle }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-black shadow-inner border"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.accent
              }}
            >
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="font-black text-xs leading-normal mb-1.5" style={{ color: theme.textPrimary }}>القسم السفلي (الموقع والكبسولة)</h4>
              <p className="text-[10.5px] leading-relaxed" style={{ color: theme.textMuted }}>اسم الحي أو الميزة التنافسية للعقار</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className="text-[9px] font-extrabold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: theme.badgeBg,
                color: theme.accentText,
                borderColor: theme.border
              }}
            >
              LOCATION
            </span>
            <button
              onClick={() => {
                update('bottomText', 'حي النرجس');
                update('bottomFont', 'Alexandria');
                update('bottomSize', 18);
                update('bottomTextOpacity', 100);
                update('bottomPillStyle', 'pill');
              }}
              className="w-7 h-7 rounded-xl border flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.textMuted
              }}
              title="إعادة ضبط هذا القسم"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <input
            type="text"
            value={cardData.bottomText || ''}
            onChange={(e) => update('bottomText', e.target.value)}
            placeholder="حي النرجس، تشطيب الترا سوبر لوكس..."
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold outline-none transition-colors"
            style={{
              backgroundColor: theme.bgDark,
              borderColor: theme.borderSubtle,
              color: '#ffffff'
            }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {/* Style Select */}
          <div>
            <span className="text-[10.5px] block mb-1.5 font-semibold" style={{ color: theme.textMuted }}>الستايل:</span>
            <div className="relative">
              <select
                value={cardData.bottomPillStyle || 'pill'}
                onChange={(e) => update('bottomPillStyle', e.target.value)}
                className="w-full px-3 pl-8 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer transition-colors"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle,
                  color: '#ffffff'
                }}
              >
                <option value="pill" style={{ backgroundColor: theme.bgDark, color: '#ffffff' }}>كبسولة زجاجية (Pill)</option>
                <option value="text" style={{ backgroundColor: theme.bgDark, color: '#ffffff' }}>نص معلق (Text)</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: theme.textMuted }} />
            </div>
          </div>

          {/* Size Slider */}
          <div>
            <div className="flex justify-between items-center text-[10.5px] mb-1.5 font-semibold" style={{ color: theme.textMuted }}>
              <span>الحجم</span>
              <span
                className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border text-white"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle
                }}
              >
                {cardData.bottomSize || 18}px
              </span>
            </div>
            <input
              type="range"
              min="14"
              max="30"
              value={cardData.bottomSize || 18}
              onChange={(e) => update('bottomSize', Number(e.target.value))}
              className="luxury-slider mt-1"
            />
          </div>

          {/* Font Opacity Slider */}
          <div>
            <div className="flex justify-between items-center text-[10.5px] mb-1.5 font-semibold" style={{ color: theme.textMuted }}>
              <span>شفافية النص</span>
              <span
                className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border text-white"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle
                }}
              >
                {cardData.bottomTextOpacity ?? 100}%
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={cardData.bottomTextOpacity ?? 100}
              onChange={(e) => update('bottomTextOpacity', Number(e.target.value))}
              className="luxury-slider mt-1"
            />
          </div>

          {/* Font Select */}
          <div>
            <span className="text-[10.5px] block mb-1.5 font-semibold" style={{ color: theme.textMuted }}>نوع الخط:</span>
            <div className="relative">
              <select
                value={cardData.bottomFont || 'Alexandria'}
                onChange={(e) => update('bottomFont', e.target.value)}
                className="w-full px-3 pl-8 py-2 rounded-xl border text-xs font-bold outline-none cursor-pointer transition-colors"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle,
                  color: '#ffffff'
                }}
              >
                {allFonts.map((f) => (
                  <option key={f.id} value={f.id} style={{ backgroundColor: theme.bgDark, color: '#ffffff' }}>{f.name}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: theme.textMuted }} />
            </div>
          </div>
        </div>

        {/* Color Palette row for Bottom Text & Capsule */}
        <div className="pt-2 border-t flex items-center gap-3 flex-wrap" style={{ borderColor: theme.borderSubtle }}>
          {/* Text Color Picker */}
          <div className="flex items-center gap-1.5">
            <label
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-colors shadow-sm"
              style={{
                backgroundColor: theme.bgDark,
                borderColor: theme.borderSubtle,
                color: theme.textPrimary
              }}
            >
              <Palette className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>لون الكلام</span>
              <input
                type="color"
                value={cardData.bottomTextColor || '#ffffff'}
                onChange={(e) => update('bottomTextColor', e.target.value)}
                className="w-4 h-4 rounded cursor-pointer bg-transparent border-0"
              />
            </label>
            {cardData.bottomTextColor && cardData.bottomTextColor !== '#ffffff' && (
              <button
                type="button"
                onClick={() => update('bottomTextColor', '#ffffff')}
                className="px-2 py-1 rounded-lg border text-[10px] font-bold cursor-pointer"
                style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle, color: theme.textMuted }}
                title="استعادة اللون الافتراضي (أبيض)"
              >
                افتراضي
              </button>
            )}
          </div>

          {/* Capsule Background Color Picker (Only when style is 'pill') */}
          {cardData.bottomPillStyle !== 'text' && (
            <div className="flex items-center gap-1.5">
              <label
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-colors shadow-sm"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle,
                  color: theme.textPrimary
                }}
              >
                <Palette className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                <span>لون الكبسولة</span>
                <input
                  type="color"
                  value={cardData.bottomPillBgColor || '#d4af37'}
                  onChange={(e) => update('bottomPillBgColor', e.target.value)}
                  className="w-4 h-4 rounded cursor-pointer bg-transparent border-0"
                />
              </label>
              {cardData.bottomPillBgColor && (
                <button
                  type="button"
                  onClick={() => update('bottomPillBgColor', '')}
                  className="px-2 py-1 rounded-lg border text-[10px] font-bold cursor-pointer"
                  style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle, color: theme.textMuted }}
                  title="استعادة لون الثيم الزجاجي التلقائي"
                >
                  تلقائي
                </button>
              )}
            </div>
          )}

          {/* Capsule Border Color Picker (Only when style is 'pill') */}
          {cardData.bottomPillStyle !== 'text' && (
            <div className="flex items-center gap-1.5">
              <label
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer transition-colors shadow-sm"
                style={{
                  backgroundColor: theme.bgDark,
                  borderColor: theme.borderSubtle,
                  color: theme.textPrimary
                }}
              >
                <Palette className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                <span>إطار الكبسولة</span>
                <input
                  type="color"
                  value={cardData.bottomPillBorderColor || '#d4af37'}
                  onChange={(e) => update('bottomPillBorderColor', e.target.value)}
                  className="w-4 h-4 rounded cursor-pointer bg-transparent border-0"
                />
              </label>
              {cardData.bottomPillBorderColor && (
                <button
                  type="button"
                  onClick={() => update('bottomPillBorderColor', '')}
                  className="px-2 py-1 rounded-lg border text-[10px] font-bold cursor-pointer"
                  style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle, color: theme.textMuted }}
                  title="استعادة إطار الثيم التلقائي"
                >
                  تلقائي
                </button>
              )}
            </div>
          )}
        </div>
        {renderTextShadowControl('bottom', 'ظل النص السفلي')}
      </div>

      {/* Global Line Height & Section Spacing for All Text Boxes */}
      <div
        className="rounded-xl border p-3 space-y-3"
        style={{
          backgroundColor: `${theme.bgDark}80`,
          borderColor: theme.borderSubtle
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11.5px] font-bold text-white">تباعد الأسطر لجميع البوكسات</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between items-center mb-1 text-[11px] font-semibold" style={{ color: theme.textMuted }}>
              <span>تباعد الأسطر داخل البوكس</span>
              <span className="px-1.5 py-0.5 rounded font-mono text-[10px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                {cardData.textLineHeight ?? 1.25}
              </span>
            </div>
            <input
              type="range"
              min="0.7"
              max="2.5"
              step="0.05"
              value={cardData.textLineHeight ?? 1.25}
              onChange={(e) => update('textLineHeight', Number(e.target.value))}
              className="luxury-slider"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1 text-[11px] font-semibold" style={{ color: theme.textMuted }}>
              <span>المسافة بين البوكسات</span>
              <span className="px-1.5 py-0.5 rounded font-mono text-[10px] font-bold border text-white" style={{ backgroundColor: theme.bgDark, borderColor: theme.borderSubtle }}>
                {cardData.sectionSpacing ?? 10}px
              </span>
            </div>
            <input
              type="range"
              min="-24"
              max="80"
              value={cardData.sectionSpacing ?? 10}
              onChange={(e) => update('sectionSpacing', Number(e.target.value))}
              className="luxury-slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
