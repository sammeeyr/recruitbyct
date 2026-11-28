import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StaffShell } from './StaffShell';
import {
  CareerPageBranding,
  CareerPageTheme,
  CareerPageValue,
  DEFAULT_CAREER_BRANDING
} from '../../types/careerPage';
import {
  Palette,
  Globe,
  Sliders,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Copy,
  Check,
  Eye,
  Smartphone,
  Monitor,
  Sparkles,
  ShieldCheck,
  Code,
  Share2,
  Mail,
  Plus,
  Trash2,
  Image,
  Type,
  Layout,
  Heart,
  Briefcase
} from 'lucide-react';

const PRESET_COLORS = [
  { name: 'Ocean Blue', hex: '#0284C7' },
  { name: 'Tech Indigo', hex: '#4F46E5' },
  { name: 'Cube Tech Crimson', hex: '#E63946' },
  { name: 'Forest Emerald', hex: '#10B981' },
  { name: 'Sunset Amber', hex: '#F59E0B' },
  { name: 'Cyber Violet', hex: '#8B5CF6' },
  { name: 'Dark Slate', hex: '#0F172A' }
];

const PRESET_BG_IMAGES = [
  { name: 'Seaside & Palms (Hospitality)', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80' },
  { name: 'Tech Team Office (Modern Tech)', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80' },
  { name: 'Creative Studio (Startup)', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80' },
  { name: 'Corporate Skyrise (Executive)', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80' }
];

export const CareerPageBuilderView: React.FC = () => {
  const { careerBranding, updateCareerBranding, resetCareerBranding, navigate, jobs, showToast } = useApp();

  // Local draft state for real-time live preview
  const [draft, setDraft] = useState<CareerPageBranding>(careerBranding);
  const [activeAccordion, setActiveAccordion] = useState<string>('colors');
  const [embedTab, setEmbedTab] = useState<'wordpress' | 'wix' | 'squarespace' | 'webflow'>('wordpress');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const toggleAccordion = (id: string) => {
    setActiveAccordion(prev => (prev === id ? '' : id));
  };

  const handleFieldChange = <K extends keyof CareerPageBranding>(key: K, value: CareerPageBranding[K]) => {
    setDraft(prev => ({ ...prev, [key]: value }));
  };

  const handleSocialChange = (network: keyof CareerPageBranding['socialLinks'], value: string) => {
    setDraft(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [network]: value
      }
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateCareerBranding(draft);
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(label);
    showToast(`Copied ${label} snippet to clipboard.`);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const publishedJobs = jobs.filter(j => j.listing.published && j.state !== 'draft');
  const previewJobs = publishedJobs.length > 0 ? publishedJobs.slice(0, 3) : [
    { id: 'sample1', title: 'Senior Product Designer', location: 'Paris, France · Remote', type: 'Full-time', salary: [450000, 650000] },
    { id: 'sample2', title: 'Customer Experience Lead', location: 'Abuja, Nigeria', type: 'Full-time', salary: [350000, 500000] },
    { id: 'sample3', title: 'Full-Stack Software Engineer', location: 'Remote · Global', type: 'Full-time', salary: [800000, 1200000] }
  ];

  // Embed codes for WordPress, Wix, Squarespace, Webflow
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://recruitbyct.com';
  const embedUrl = `${origin}/careers?theme=${draft.theme}&primary=${encodeURIComponent(draft.primaryColor)}`;

  const wpSnippet = `<!-- Recruitbyct WordPress Embed -->
[recruitbyct_careers company="${draft.companyName.toLowerCase().replace(/[^a-z0-9]/g, '-')}" theme="${draft.theme}"]
<iframe src="${embedUrl}" width="100%" height="850" frameborder="0" style="border:none; border-radius:12px; overflow:hidden;" loading="lazy"></iframe>`;

  const wixSnippet = `<!-- Recruitbyct Wix HTML Component Embed -->
<iframe src="${embedUrl}" width="100%" height="900" frameborder="0" scrolling="auto" style="border:0; width:100%; height:900px;" allowfullscreen></iframe>`;

  const sqSnippet = `<!-- Recruitbyct Squarespace Code Block Embed -->
<div class="recruitbyct-embed-wrapper" style="width:100%; min-height:850px;">
  <iframe src="${embedUrl}" width="100%" height="850" frameborder="0" style="border:none; width:100%;"></iframe>
</div>`;

  const webflowSnippet = `<!-- Recruitbyct Webflow / HTML5 Embed -->
<iframe id="recruitbyct-frame" src="${embedUrl}" style="width:100%; min-height:850px; border:none;" onload="this.style.height=this.contentWindow.document.body.scrollHeight+'px';"></iframe>
<script src="${origin}/embed.js" async></script>`;

  return (
    <StaffShell
      title="Branded Career Page Studio"
      sub="Customize your company culture, theme, and colors. Connect a custom domain or embed on WordPress, Wix, & Squarespace with zero coding."
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => navigate('careers')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <Eye size={14} />
            <span>View Live Career Page</span>
          </button>
          <button
            type="button"
            className="btn sm"
            onClick={handleSave}
            disabled={isSaving}
            style={{
              background: draft.primaryColor,
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Check size={14} />
            <span>{isSaving ? 'Publishing...' : 'Save & Publish Page'}</span>
          </button>
        </div>
      }
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '360px 1fr',
          gap: '24px',
          alignItems: 'start'
        }}
        className="career-studio-container"
      >
        {/* ======================================================== */}
        {/* LEFT CUSTOMIZATION SIDEBAR                               */}
        {/* ======================================================== */}
        <div
          style={{
            background: 'var(--surface)',
            borderRadius: '14px',
            border: '1px solid var(--line)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {/* 1. Theme Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', color: 'var(--muted)' }}>
              Select a theme
            </label>
            <select
              value={draft.theme}
              onChange={e => handleFieldChange('theme', e.target.value as CareerPageTheme)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--bg)',
                color: 'var(--ink)',
                fontSize: '14px',
                fontWeight: 600
              }}
            >
              <option value="theme-1">Theme 1 (Western Seaside / Hospitality & Nature)</option>
              <option value="modern-tech">Theme 2 (SQSOFT / Modern Tech & SaaS)</option>
              <option value="corporate">Theme 3 (Executive Corporate & Consulting)</option>
              <option value="creative-gradient">Theme 4 (Vibrant High-Growth Startup)</option>
              <option value="clean-minimal">Theme 5 (Minimalist Monochrome)</option>
            </select>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--line)', margin: '4px 0' }} />

          <div>
            <h4 style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 12px', color: 'var(--ink)' }}>
              Customize your career page
            </h4>

            {/* Accordion 1: Primary Brand Color & Palette (with visual Color Wheel) */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => toggleAccordion('colors')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Palette size={16} style={{ color: draft.primaryColor }} />
                  <span>Select primary color</span>
                  <span
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '3px',
                      background: draft.primaryColor,
                      display: 'inline-block',
                      marginLeft: '4px'
                    }}
                  />
                </div>
                {activeAccordion === 'colors' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {activeAccordion === 'colors' && (
                <div style={{ padding: '14px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
                  <p className="xs muted" style={{ margin: '0 0 10px' }}>
                    Choose your company brand color for buttons, badges, and interactive accents.
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <input
                      type="color"
                      value={draft.primaryColor}
                      onChange={e => handleFieldChange('primaryColor', e.target.value)}
                      style={{
                        width: '40px',
                        height: '40px',
                        padding: 0,
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        background: 'none'
                      }}
                    />
                    <input
                      type="text"
                      value={draft.primaryColor}
                      onChange={e => handleFieldChange('primaryColor', e.target.value)}
                      style={{
                        flex: 1,
                        padding: '8px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--line)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                        fontSize: '13px',
                        fontWeight: 700,
                        fontFamily: 'monospace'
                      }}
                    />
                  </div>

                  {/* Preset Swatches */}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {PRESET_COLORS.map(c => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => handleFieldChange('primaryColor', c.hex)}
                        title={c.name}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: c.hex,
                          border: draft.primaryColor === c.hex ? '2px solid #fff' : '1px solid rgba(0,0,0,0.2)',
                          boxShadow: draft.primaryColor === c.hex ? `0 0 0 2px ${c.hex}` : 'none',
                          cursor: 'pointer'
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 2: Edit Header Content */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => toggleAccordion('header')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Type size={16} style={{ color: 'var(--muted)' }} />
                  <span>Edit header content</span>
                </div>
                {activeAccordion === 'header' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {activeAccordion === 'header' && (
                <div style={{ padding: '14px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Company Brand Name</label>
                    <input
                      type="text"
                      value={draft.companyName}
                      onChange={e => handleFieldChange('companyName', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Hero Headline</label>
                    <input
                      type="text"
                      value={draft.heroHeadline}
                      onChange={e => handleFieldChange('heroHeadline', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Hero Subtitle</label>
                    <textarea
                      rows={2}
                      value={draft.heroSubtitle}
                      onChange={e => handleFieldChange('heroSubtitle', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>CTA Button Label</label>
                    <input
                      type="text"
                      value={draft.ctaButtonText}
                      onChange={e => handleFieldChange('ctaButtonText', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Company Website URL</label>
                    <input
                      type="url"
                      value={draft.websiteUrl}
                      onChange={e => handleFieldChange('websiteUrl', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Hero Background Image Preset</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {PRESET_BG_IMAGES.map(img => (
                        <button
                          key={img.url}
                          type="button"
                          onClick={() => handleFieldChange('heroBgUrl', img.url)}
                          style={{
                            textAlign: 'left',
                            fontSize: '11px',
                            padding: '6px 8px',
                            borderRadius: '6px',
                            border: '1px solid',
                            borderColor: draft.heroBgUrl === img.url ? draft.primaryColor : 'var(--line)',
                            background: draft.heroBgUrl === img.url ? 'rgba(2, 132, 199, 0.1)' : 'transparent',
                            color: draft.heroBgUrl === img.url ? draft.primaryColor : 'var(--ink)',
                            cursor: 'pointer'
                          }}
                        >
                          {img.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 3: Edit Company Culture & Values */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => toggleAccordion('culture')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Heart size={16} style={{ color: 'var(--red)' }} />
                  <span>Edit company culture & values</span>
                </div>
                {activeAccordion === 'culture' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {activeAccordion === 'culture' && (
                <div style={{ padding: '14px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Culture Heading</label>
                    <input
                      type="text"
                      value={draft.cultureTitle}
                      onChange={e => handleFieldChange('cultureTitle', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Culture & Values Pitch</label>
                    <textarea
                      rows={3}
                      value={draft.cultureDescription}
                      onChange={e => handleFieldChange('cultureDescription', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px' }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 4: Connect Custom Domain (No Development Required) */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => toggleAccordion('domain')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Globe size={16} style={{ color: '#10B981' }} />
                  <span>Connect custom domain</span>
                </div>
                {activeAccordion === 'domain' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {activeAccordion === 'domain' && (
                <div style={{ padding: '14px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ padding: '10px 12px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981', fontWeight: 700, fontSize: '12px' }}>
                      <ShieldCheck size={14} />
                      <span>Zero Technical Resources Required</span>
                    </div>
                    <p className="xs muted" style={{ margin: '4px 0 0', lineHeight: 1.3 }}>
                      Point your custom subdomain to Recruitbyct. Automated SSL and CDN caching provisioned instantly.
                    </p>
                  </div>

                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '4px' }}>Custom Domain</label>
                    <input
                      type="text"
                      placeholder="e.g. careers.yourcompany.com"
                      value={draft.customDomain || ''}
                      onChange={e => handleFieldChange('customDomain', e.target.value)}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '13px', fontWeight: 600 }}
                    />
                  </div>

                  <div style={{ padding: '8px 10px', background: 'var(--bg)', borderRadius: '6px', border: '1px solid var(--line)', fontSize: '11px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span className="muted">DNS Type:</span>
                      <b>CNAME</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span className="muted">Host:</span>
                      <b>careers</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="muted">Target:</span>
                      <b style={{ color: '#10B981' }}>cname.recruitbyct.com</b>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 5: 1-Click Embeds (WordPress, Wix, Squarespace) */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => toggleAccordion('embed')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Code size={16} style={{ color: '#A855F7' }} />
                  <span>WordPress, Wix & Squarespace setup</span>
                </div>
                {activeAccordion === 'embed' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {activeAccordion === 'embed' && (
                <div style={{ padding: '14px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <p className="xs muted" style={{ margin: 0 }}>
                    Copy-paste responsive integration snippet into your website builder:
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px' }}>
                    {(['wordpress', 'wix', 'squarespace', 'webflow'] as const).map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setEmbedTab(tab)}
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '6px 2px',
                          textTransform: 'capitalize',
                          borderRadius: '4px',
                          border: 'none',
                          background: embedTab === tab ? '#A855F7' : 'var(--bg)',
                          color: embedTab === tab ? '#fff' : 'var(--muted)',
                          cursor: 'pointer'
                        }}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div style={{ position: 'relative' }}>
                    <textarea
                      readOnly
                      rows={4}
                      value={
                        embedTab === 'wordpress'
                          ? wpSnippet
                          : embedTab === 'wix'
                          ? wixSnippet
                          : embedTab === 'squarespace'
                          ? sqSnippet
                          : webflowSnippet
                      }
                      style={{
                        width: '100%',
                        padding: '8px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--line)',
                        background: 'var(--bg)',
                        color: 'var(--ink)',
                        fontSize: '11px',
                        fontFamily: 'monospace'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const snippet =
                          embedTab === 'wordpress'
                            ? wpSnippet
                            : embedTab === 'wix'
                            ? wixSnippet
                            : embedTab === 'squarespace'
                            ? sqSnippet
                            : webflowSnippet;
                        copyToClipboard(snippet, embedTab);
                      }}
                      style={{
                        position: 'absolute',
                        right: '8px',
                        bottom: '12px',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        background: '#A855F7',
                        color: '#fff',
                        border: 'none',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {copiedCode === embedTab ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedCode === embedTab ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 6: Social Links */}
            <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden' }}>
              <button
                type="button"
                onClick={() => toggleAccordion('social')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: 'var(--bg)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Share2 size={16} style={{ color: 'var(--muted)' }} />
                  <span>Edit header & footer social links</span>
                </div>
                {activeAccordion === 'social' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {activeAccordion === 'social' && (
                <div style={{ padding: '14px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '2px' }}>Email</label>
                    <input
                      type="email"
                      value={draft.socialLinks.email || ''}
                      onChange={e => handleSocialChange('email', e.target.value)}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '12px' }}
                    />
                  </div>
                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '2px' }}>LinkedIn URL</label>
                    <input
                      type="url"
                      value={draft.socialLinks.linkedin || ''}
                      onChange={e => handleSocialChange('linkedin', e.target.value)}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '12px' }}
                    />
                  </div>
                  <div>
                    <label className="xs muted" style={{ display: 'block', marginBottom: '2px' }}>Twitter / X URL</label>
                    <input
                      type="url"
                      value={draft.socialLinks.twitter || ''}
                      onChange={e => handleSocialChange('twitter', e.target.value)}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--ink)', fontSize: '12px' }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CENTER & RIGHT DUAL RESPONSIVE PREVIEWS                  */}
        {/* ======================================================== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Header Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Monitor size={18} style={{ color: 'var(--muted)' }} />
              <b style={{ fontSize: '14px' }}>Live Desktop & Mobile Dual Preview</b>
            </div>
            <span className="xs muted">
              Changes update immediately in preview below
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 310px',
              gap: '20px',
              alignItems: 'start'
            }}
            className="career-preview-dual-grid"
          >
            {/* 1. Desktop Browser Frame Mockup */}
            <div
              style={{
                background: '#18181B',
                borderRadius: '12px',
                border: '1px solid #27272A',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.4)'
              }}
            >
              {/* Browser Top Window Chrome */}
              <div
                style={{
                  padding: '10px 14px',
                  background: '#09090B',
                  borderBottom: '1px solid #27272A',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
                </div>
                <div
                  style={{
                    flex: 1,
                    background: '#18181B',
                    borderRadius: '6px',
                    padding: '4px 10px',
                    fontSize: '11px',
                    color: '#A1A1AA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span style={{ color: '#10B981' }}>🔒</span>
                  <span>https://{draft.customDomain || 'careers.yourcompany.com'}</span>
                </div>
              </div>

              {/* Rendered Branded Career Site (Desktop) */}
              <div style={{ background: '#fff', color: '#111827', minHeight: '520px', display: 'flex', flexDirection: 'column' }}>
                {/* Desktop Branded Topbar */}
                <div
                  style={{
                    padding: '14px 24px',
                    borderBottom: '1px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#fff'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: draft.primaryColor,
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '16px'
                      }}
                    >
                      {draft.companyName.charAt(0)}
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '16px', color: '#111827' }}>
                      {draft.companyName}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <a
                      href={draft.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        padding: '6px 14px',
                        borderRadius: '6px',
                        border: '1px solid #D1D5DB',
                        color: '#374151',
                        fontSize: '12px',
                        fontWeight: 600,
                        textDecoration: 'none'
                      }}
                    >
                      Company Website
                    </a>

                    {/* Social Icons row (matches reference image) */}
                    <div style={{ display: 'flex', gap: '8px', color: '#6B7280', fontSize: '13px' }}>
                      <span title="Email">✉</span>
                      <span title="Twitter">𝕏</span>
                      <span title="Facebook">f</span>
                      <span title="YouTube">▶</span>
                      <span title="Instagram">📷</span>
                      <span title="LinkedIn">in</span>
                    </div>
                  </div>
                </div>

                {/* Hero Banner with Scenic Background (Matches Western Seaside image) */}
                <div
                  style={{
                    position: 'relative',
                    backgroundImage: `url(${draft.heroBgUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    padding: '70px 24px',
                    textAlign: 'center',
                    color: '#fff'
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `rgba(0, 0, 0, ${draft.heroOverlayOpacity})`
                    }}
                  />

                  <div style={{ position: 'relative', zIndex: 1, maxWidth: '580px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '32px', fontWeight: 800, margin: '0 0 10px', color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                      {draft.heroHeadline}
                    </h1>
                    <p style={{ fontSize: '15px', margin: '0 0 24px', opacity: 0.95, textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>
                      {draft.heroSubtitle}
                    </p>

                    <button
                      type="button"
                      style={{
                        padding: '12px 28px',
                        background: '#fff',
                        color: draft.primaryColor,
                        fontWeight: 800,
                        fontSize: '14px',
                        borderRadius: '8px',
                        border: 'none',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                        cursor: 'pointer'
                      }}
                    >
                      {draft.ctaButtonText}
                    </button>
                  </div>
                </div>

                {/* Sample Openings Section */}
                <div style={{ padding: '28px 24px', background: '#F9FAFB', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 2px', color: '#111827' }}>
                        Current Opportunities
                      </h3>
                      <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>
                        {previewJobs.length} open positions ready for direct application
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {previewJobs.map((j: any) => (
                      <div
                        key={j.id}
                        style={{
                          padding: '14px 16px',
                          background: '#fff',
                          borderRadius: '8px',
                          border: '1px solid #E5E7EB',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <div>
                          <b style={{ fontSize: '14px', color: '#111827', display: 'block' }}>{j.title}</b>
                          <span style={{ fontSize: '12px', color: '#6B7280' }}>
                            {j.location} · {j.type}
                          </span>
                        </div>
                        <button
                          type="button"
                          style={{
                            padding: '6px 14px',
                            borderRadius: '6px',
                            background: draft.primaryColor,
                            color: '#fff',
                            fontSize: '12px',
                            fontWeight: 700,
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          Apply Now
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Floating Mobile Device Frame Mockup (Matches SQSOFT mobile image) */}
            <div
              style={{
                width: '100%',
                maxWidth: '310px',
                background: '#09090B',
                borderRadius: '34px',
                border: '6px solid #27272A',
                overflow: 'hidden',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Phone Speaker Notch */}
              <div
                style={{
                  height: '24px',
                  background: '#09090B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <div style={{ width: '44px', height: '4px', borderRadius: '4px', background: '#3F3F46' }} />
              </div>

              {/* Mobile Content Screen */}
              <div style={{ background: '#fff', color: '#111827', minHeight: '490px', display: 'flex', flexDirection: 'column' }}>
                {/* Mobile Header Bar */}
                <div
                  style={{
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #E5E7EB'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '4px',
                        background: draft.primaryColor,
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 800
                      }}
                    >
                      {draft.companyName.charAt(0)}
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 800, color: '#111827' }}>
                      {draft.companyName.split(' ')[0]}
                    </span>
                  </div>

                  <span style={{ fontSize: '18px', color: '#4B5563', cursor: 'pointer' }}>≡</span>
                </div>

                {/* Mobile Hero View (Matches SQSOFT Mobile in Image) */}
                <div
                  style={{
                    position: 'relative',
                    backgroundImage: `url(${draft.heroBgUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    padding: '48px 14px',
                    textAlign: 'center',
                    color: '#fff'
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `rgba(0, 0, 0, ${draft.heroOverlayOpacity})`
                    }}
                  />

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
                      {draft.heroHeadline}
                    </h2>
                    <p style={{ fontSize: '12px', margin: '0 0 16px', opacity: 0.9 }}>
                      {draft.heroSubtitle}
                    </p>

                    <button
                      type="button"
                      style={{
                        padding: '8px 18px',
                        background: '#fff',
                        color: draft.primaryColor,
                        fontWeight: 800,
                        fontSize: '12px',
                        borderRadius: '6px',
                        border: 'none'
                      }}
                    >
                      {draft.ctaButtonText}
                    </button>
                  </div>
                </div>

                {/* Mobile Roles List */}
                <div style={{ padding: '14px', background: '#F9FAFB', flex: 1 }}>
                  <b style={{ fontSize: '12px', color: '#374151', display: 'block', marginBottom: '8px' }}>
                    Openings
                  </b>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {previewJobs.slice(0, 2).map((j: any) => (
                      <div
                        key={j.id}
                        style={{
                          padding: '10px 12px',
                          background: '#fff',
                          borderRadius: '6px',
                          border: '1px solid #E5E7EB'
                        }}
                      >
                        <b style={{ fontSize: '12px', display: 'block' }}>{j.title}</b>
                        <span style={{ fontSize: '10px', color: '#6B7280' }}>{j.location}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StaffShell>
  );
};
