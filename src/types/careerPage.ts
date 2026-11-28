export type CareerPageTheme =
  | 'theme-1' // Western Seaside / Hospitality & Nature
  | 'modern-tech' // SQSOFT / Modern Tech & SaaS
  | 'corporate' // Executive & Professional Services
  | 'creative-gradient' // High-Growth Startup
  | 'clean-minimal'; // Minimalist Monochrome

export interface CareerPageValue {
  id: string;
  title: string;
  desc: string;
  icon?: string;
}

export interface CareerPageBranding {
  id: string;
  theme: CareerPageTheme;
  companyName: string;
  tagline: string;
  logoUrl?: string;
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroBgUrl: string;
  heroOverlayOpacity: number;
  ctaButtonText: string;
  websiteUrl: string;
  cultureTitle: string;
  cultureDescription: string;
  values: CareerPageValue[];
  perks: string[];
  socialLinks: {
    email?: string;
    twitter?: string;
    facebook?: string;
    youtube?: string;
    instagram?: string;
    linkedin?: string;
    line?: string;
    whatsapp?: string;
  };
  customDomain?: string;
  customDomainStatus: 'connected' | 'pending_verification' | 'unconfigured';
  cnameTarget: string;
  sslStatus: 'active' | 'provisioning' | 'pending';
}

export const DEFAULT_CAREER_BRANDING: CareerPageBranding = {
  id: 'default',
  theme: 'theme-1',
  companyName: 'Western Seaside Resorts',
  tagline: "We're looking for great people to join our growing team",
  logoUrl: '',
  primaryColor: '#0284C7', // Ocean blue from the uploaded image
  accentColor: '#10B981',
  fontFamily: 'Barlow, sans-serif',
  heroHeadline: 'Western Seaside Resorts',
  heroSubtitle: "We're looking for great people to join our growing team",
  heroBgUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80',
  heroOverlayOpacity: 0.45,
  ctaButtonText: 'View Openings',
  websiteUrl: 'https://westernseaside.com',
  cultureTitle: 'Why Work With Us',
  cultureDescription:
    'We believe in empowering ambitious minds, fostering genuine work-life balance, and creating a supportive culture where everyone thrives.',
  values: [
    {
      id: 'val_1',
      title: 'Human-First Culture',
      desc: 'We treat team members as people first, prioritizing mental wellness, psychological safety, and growth.',
      icon: 'Heart'
    },
    {
      id: 'val_2',
      title: 'Flexible & Remote-Friendly',
      desc: 'Work from where you produce your best work, with remote allowances and flexible hours.',
      icon: 'Globe'
    },
    {
      id: 'val_3',
      title: 'Market-Leading Compensation',
      desc: 'Competitive salary benchmarks, performance profit-sharing, and prompt annual compensation reviews.',
      icon: 'DollarSign'
    },
    {
      id: 'val_4',
      title: 'Continuous Mastery',
      desc: 'Dedicated annual stipend for books, online bootcamps, and international certifications.',
      icon: 'Award'
    }
  ],
  perks: [
    'Comprehensive Health & Dental Coverage',
    'Paid Annual Vacation & Mental Health Days',
    'Home Office Setup & Technology Allowance',
    'Learning & Development Annual Budget',
    'Gym, Sports & Wellness Subsidy',
    'Performance-Based Year-End Bonuses'
  ],
  socialLinks: {
    email: 'careers@westernseaside.com',
    twitter: 'https://x.com/westernseaside',
    facebook: 'https://facebook.com/westernseaside',
    youtube: 'https://youtube.com/@westernseaside',
    instagram: 'https://instagram.com/westernseaside',
    linkedin: 'https://linkedin.com/company/westernseaside',
    line: 'https://line.me/R/ti/p/@westernseaside',
    whatsapp: 'https://wa.me/2348030000001'
  },
  customDomain: 'careers.westernseaside.com',
  customDomainStatus: 'connected',
  cnameTarget: 'cname.recruitbyct.com',
  sslStatus: 'active'
};
