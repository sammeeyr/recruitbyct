/**
 * Comprehensive Nigerian Locations Directory
 * Covers all 36 State Capitals + FCT Abuja, major commercial hubs, and remote options.
 */

export interface NigerianLocationItem {
  name: string;
  state: string;
  category: 'commercial_hub' | 'state_capital' | 'major_city' | 'remote';
  region: 'North Central' | 'North East' | 'North West' | 'South East' | 'South South' | 'South West' | 'Nationwide';
}

export const POPULAR_NIGERIAN_HUBS: string[] = [
  'Abuja (FCT)',
  'Lagos (Ikeja / Mainland)',
  'Lagos (Island / Lekki / VI)',
  'Port Harcourt, Rivers',
  'Ibadan, Oyo',
  'Kano, Kano',
  'Benin City, Edo',
  'Enugu, Enugu',
  'Warri / Asaba, Delta',
  'Abeokuta / Ota, Ogun',
  'Onitsha / Awka, Anambra',
  'Kaduna, Kaduna',
  'Jos, Plateau',
  'Calabar, Cross River',
  'Uyo, Akwa Ibom',
  'Owerri, Imo',
  'Ilorin, Kwara',
  'Remote (Nigeria)',
  'Remote (Worldwide)'
];

export const NIGERIAN_STATE_CAPITALS: { state: string; capital: string; region: string }[] = [
  { state: 'Abia', capital: 'Umuahia', region: 'South East' },
  { state: 'Adamawa', capital: 'Yola', region: 'North East' },
  { state: 'Akwa Ibom', capital: 'Uyo', region: 'South South' },
  { state: 'Anambra', capital: 'Awka', region: 'South East' },
  { state: 'Bauchi', capital: 'Bauchi', region: 'North East' },
  { state: 'Bayelsa', capital: 'Yenagoa', region: 'South South' },
  { state: 'Benue', capital: 'Makurdi', region: 'North Central' },
  { state: 'Borno', capital: 'Maiduguri', region: 'North East' },
  { state: 'Cross River', capital: 'Calabar', region: 'South South' },
  { state: 'Delta', capital: 'Asaba', region: 'South South' },
  { state: 'Ebonyi', capital: 'Abakaliki', region: 'South East' },
  { state: 'Edo', capital: 'Benin City', region: 'South South' },
  { state: 'Ekiti', capital: 'Ado-Ekiti', region: 'South West' },
  { state: 'Enugu', capital: 'Enugu', region: 'South East' },
  { state: 'Federal Capital Territory', capital: 'Abuja', region: 'North Central' },
  { state: 'Gombe', capital: 'Gombe', region: 'North East' },
  { state: 'Imo', capital: 'Owerri', region: 'South East' },
  { state: 'Jigawa', capital: 'Dutse', region: 'North West' },
  { state: 'Kaduna', capital: 'Kaduna', region: 'North West' },
  { state: 'Kano', capital: 'Kano', region: 'North West' },
  { state: 'Katsina', capital: 'Katsina', region: 'North West' },
  { state: 'Kebbi', capital: 'Birnin Kebbi', region: 'North West' },
  { state: 'Kogi', capital: 'Lokoja', region: 'North Central' },
  { state: 'Kwara', capital: 'Ilorin', region: 'North Central' },
  { state: 'Lagos', capital: 'Ikeja', region: 'South West' },
  { state: 'Nasarawa', capital: 'Lafia', region: 'North Central' },
  { state: 'Niger', capital: 'Minna', region: 'North Central' },
  { state: 'Ogun', capital: 'Abeokuta', region: 'South West' },
  { state: 'Ondo', capital: 'Akure', region: 'South West' },
  { state: 'Osun', capital: 'Osogbo', region: 'South West' },
  { state: 'Oyo', capital: 'Ibadan', region: 'South West' },
  { state: 'Plateau', capital: 'Jos', region: 'North Central' },
  { state: 'Rivers', capital: 'Port Harcourt', region: 'South South' },
  { state: 'Sokoto', capital: 'Sokoto', region: 'North West' },
  { state: 'Taraba', capital: 'Jalingo', region: 'North East' },
  { state: 'Yobe', capital: 'Damaturu', region: 'North East' },
  { state: 'Zamfara', capital: 'Gusau', region: 'North West' }
];

export const ALL_NIGERIAN_CITIES: NigerianLocationItem[] = [
  // FCT
  { name: 'Abuja', state: 'Federal Capital Territory', category: 'state_capital', region: 'North Central' },
  { name: 'Garki, Abuja', state: 'Federal Capital Territory', category: 'commercial_hub', region: 'North Central' },
  { name: 'Wuse, Abuja', state: 'Federal Capital Territory', category: 'commercial_hub', region: 'North Central' },
  { name: 'Maitama, Abuja', state: 'Federal Capital Territory', category: 'commercial_hub', region: 'North Central' },
  { name: 'Gwarinpa, Abuja', state: 'Federal Capital Territory', category: 'commercial_hub', region: 'North Central' },

  // Lagos
  { name: 'Lagos', state: 'Lagos', category: 'commercial_hub', region: 'South West' },
  { name: 'Ikeja', state: 'Lagos', category: 'state_capital', region: 'South West' },
  { name: 'Victoria Island, Lagos', state: 'Lagos', category: 'commercial_hub', region: 'South West' },
  { name: 'Lekki, Lagos', state: 'Lagos', category: 'commercial_hub', region: 'South West' },
  { name: 'Yaba, Lagos', state: 'Lagos', category: 'commercial_hub', region: 'South West' },
  { name: 'Surulere, Lagos', state: 'Lagos', category: 'major_city', region: 'South West' },
  { name: 'Ikorodu, Lagos', state: 'Lagos', category: 'major_city', region: 'South West' },
  { name: 'Badagry, Lagos', state: 'Lagos', category: 'major_city', region: 'South West' },
  { name: 'Epe, Lagos', state: 'Lagos', category: 'major_city', region: 'South West' },

  // Abia
  { name: 'Umuahia', state: 'Abia', category: 'state_capital', region: 'South East' },
  { name: 'Aba', state: 'Abia', category: 'commercial_hub', region: 'South East' },

  // Adamawa
  { name: 'Yola', state: 'Adamawa', category: 'state_capital', region: 'North East' },
  { name: 'Mubi', state: 'Adamawa', category: 'major_city', region: 'North East' },

  // Akwa Ibom
  { name: 'Uyo', state: 'Akwa Ibom', category: 'state_capital', region: 'South South' },
  { name: 'Eket', state: 'Akwa Ibom', category: 'commercial_hub', region: 'South South' },
  { name: 'Ikot Ekpene', state: 'Akwa Ibom', category: 'major_city', region: 'South South' },

  // Anambra
  { name: 'Awka', state: 'Anambra', category: 'state_capital', region: 'South East' },
  { name: 'Onitsha', state: 'Anambra', category: 'commercial_hub', region: 'South East' },
  { name: 'Nnewi', state: 'Anambra', category: 'commercial_hub', region: 'South East' },

  // Bauchi
  { name: 'Bauchi', state: 'Bauchi', category: 'state_capital', region: 'North East' },
  { name: 'Azare', state: 'Bauchi', category: 'major_city', region: 'North East' },

  // Bayelsa
  { name: 'Yenagoa', state: 'Bayelsa', category: 'state_capital', region: 'South South' },
  { name: 'Brass', state: 'Bayelsa', category: 'major_city', region: 'South South' },

  // Benue
  { name: 'Makurdi', state: 'Benue', category: 'state_capital', region: 'North Central' },
  { name: 'Gboko', state: 'Benue', category: 'major_city', region: 'North Central' },
  { name: 'Otukpo', state: 'Benue', category: 'major_city', region: 'North Central' },

  // Borno
  { name: 'Maiduguri', state: 'Borno', category: 'state_capital', region: 'North East' },
  { name: 'Biu', state: 'Borno', category: 'major_city', region: 'North East' },

  // Cross River
  { name: 'Calabar', state: 'Cross River', category: 'state_capital', region: 'South South' },
  { name: 'Ikom', state: 'Cross River', category: 'major_city', region: 'South South' },
  { name: 'Ogoja', state: 'Cross River', category: 'major_city', region: 'South South' },

  // Delta
  { name: 'Asaba', state: 'Delta', category: 'state_capital', region: 'South South' },
  { name: 'Warri', state: 'Delta', category: 'commercial_hub', region: 'South South' },
  { name: 'Sapele', state: 'Delta', category: 'major_city', region: 'South South' },
  { name: 'Ughelli', state: 'Delta', category: 'major_city', region: 'South South' },

  // Ebonyi
  { name: 'Abakaliki', state: 'Ebonyi', category: 'state_capital', region: 'South East' },
  { name: 'Afikpo', state: 'Ebonyi', category: 'major_city', region: 'South East' },

  // Edo
  { name: 'Benin City', state: 'Edo', category: 'state_capital', region: 'South South' },
  { name: 'Auchi', state: 'Edo', category: 'major_city', region: 'South South' },
  { name: 'Ekpoma', state: 'Edo', category: 'major_city', region: 'South South' },

  // Ekiti
  { name: 'Ado-Ekiti', state: 'Ekiti', category: 'state_capital', region: 'South West' },
  { name: 'Ikere-Ekiti', state: 'Ekiti', category: 'major_city', region: 'South West' },

  // Enugu
  { name: 'Enugu', state: 'Enugu', category: 'state_capital', region: 'South East' },
  { name: 'Nsukka', state: 'Enugu', category: 'major_city', region: 'South East' },

  // Gombe
  { name: 'Gombe', state: 'Gombe', category: 'state_capital', region: 'North East' },
  { name: 'Kaltungo', state: 'Gombe', category: 'major_city', region: 'North East' },

  // Imo
  { name: 'Owerri', state: 'Imo', category: 'state_capital', region: 'South East' },
  { name: 'Orlu', state: 'Imo', category: 'major_city', region: 'South East' },
  { name: 'Okigwe', state: 'Imo', category: 'major_city', region: 'South East' },

  // Jigawa
  { name: 'Dutse', state: 'Jigawa', category: 'state_capital', region: 'North West' },
  { name: 'Hadejia', state: 'Jigawa', category: 'major_city', region: 'North West' },

  // Kaduna
  { name: 'Kaduna', state: 'Kaduna', category: 'state_capital', region: 'North West' },
  { name: 'Zaria', state: 'Kaduna', category: 'commercial_hub', region: 'North West' },
  { name: 'Kafanchan', state: 'Kaduna', category: 'major_city', region: 'North West' },

  // Kano
  { name: 'Kano', state: 'Kano', category: 'state_capital', region: 'North West' },
  { name: 'Wudil', state: 'Kano', category: 'major_city', region: 'North West' },

  // Katsina
  { name: 'Katsina', state: 'Katsina', category: 'state_capital', region: 'North West' },
  { name: 'Daura', state: 'Katsina', category: 'major_city', region: 'North West' },
  { name: 'Funtua', state: 'Katsina', category: 'major_city', region: 'North West' },

  // Kebbi
  { name: 'Birnin Kebbi', state: 'Kebbi', category: 'state_capital', region: 'North West' },
  { name: 'Zuru', state: 'Kebbi', category: 'major_city', region: 'North West' },
  { name: 'Yauri', state: 'Kebbi', category: 'major_city', region: 'North West' },

  // Kogi
  { name: 'Lokoja', state: 'Kogi', category: 'state_capital', region: 'North Central' },
  { name: 'Okene', state: 'Kogi', category: 'major_city', region: 'North Central' },
  { name: 'Kabba', state: 'Kogi', category: 'major_city', region: 'North Central' },

  // Kwara
  { name: 'Ilorin', state: 'Kwara', category: 'state_capital', region: 'North Central' },
  { name: 'Offa', state: 'Kwara', category: 'major_city', region: 'North Central' },

  // Nasarawa
  { name: 'Lafia', state: 'Nasarawa', category: 'state_capital', region: 'North Central' },
  { name: 'Keffi', state: 'Nasarawa', category: 'major_city', region: 'North Central' },
  { name: 'Karu', state: 'Nasarawa', category: 'commercial_hub', region: 'North Central' },
  { name: 'Akwanga', state: 'Nasarawa', category: 'major_city', region: 'North Central' },

  // Niger
  { name: 'Minna', state: 'Niger', category: 'state_capital', region: 'North Central' },
  { name: 'Suleja', state: 'Niger', category: 'commercial_hub', region: 'North Central' },
  { name: 'Bida', state: 'Niger', category: 'major_city', region: 'North Central' },
  { name: 'Kontagora', state: 'Niger', category: 'major_city', region: 'North Central' },

  // Ogun
  { name: 'Abeokuta', state: 'Ogun', category: 'state_capital', region: 'South West' },
  { name: 'Ota', state: 'Ogun', category: 'commercial_hub', region: 'South West' },
  { name: 'Sagamu', state: 'Ogun', category: 'major_city', region: 'South West' },
  { name: 'Ijebu-Ode', state: 'Ogun', category: 'major_city', region: 'South West' },

  // Ondo
  { name: 'Akure', state: 'Ondo', category: 'state_capital', region: 'South West' },
  { name: 'Ondo Town', state: 'Ondo', category: 'major_city', region: 'South West' },
  { name: 'Owo', state: 'Ondo', category: 'major_city', region: 'South West' },

  // Osun
  { name: 'Osogbo', state: 'Osun', category: 'state_capital', region: 'South West' },
  { name: 'Ile-Ife', state: 'Osun', category: 'major_city', region: 'South West' },
  { name: 'Ilesa', state: 'Osun', category: 'major_city', region: 'South West' },
  { name: 'Ede', state: 'Osun', category: 'major_city', region: 'South West' },

  // Oyo
  { name: 'Ibadan', state: 'Oyo', category: 'state_capital', region: 'South West' },
  { name: 'Ogbomoso', state: 'Oyo', category: 'major_city', region: 'South West' },
  { name: 'Oyo Town', state: 'Oyo', category: 'major_city', region: 'South West' },
  { name: 'Iseyin', state: 'Oyo', category: 'major_city', region: 'South West' },

  // Plateau
  { name: 'Jos', state: 'Plateau', category: 'state_capital', region: 'North Central' },
  { name: 'Bukuru', state: 'Plateau', category: 'major_city', region: 'North Central' },
  { name: 'Pankshin', state: 'Plateau', category: 'major_city', region: 'North Central' },

  // Rivers
  { name: 'Port Harcourt', state: 'Rivers', category: 'state_capital', region: 'South South' },
  { name: 'Bonny', state: 'Rivers', category: 'commercial_hub', region: 'South South' },
  { name: 'Obio-Akpor', state: 'Rivers', category: 'commercial_hub', region: 'South South' },

  // Sokoto
  { name: 'Sokoto', state: 'Sokoto', category: 'state_capital', region: 'North West' },
  { name: 'Tambuwal', state: 'Sokoto', category: 'major_city', region: 'North West' },

  // Taraba
  { name: 'Jalingo', state: 'Taraba', category: 'state_capital', region: 'North East' },
  { name: 'Wukari', state: 'Taraba', category: 'major_city', region: 'North East' },

  // Yobe
  { name: 'Damaturu', state: 'Yobe', category: 'state_capital', region: 'North East' },
  { name: 'Potiskum', state: 'Yobe', category: 'major_city', region: 'North East' },
  { name: 'Gashua', state: 'Yobe', category: 'major_city', region: 'North East' },

  // Zamfara
  { name: 'Gusau', state: 'Zamfara', category: 'state_capital', region: 'North West' },
  { name: 'Kaura Namoda', state: 'Zamfara', category: 'major_city', region: 'North West' },

  // Remote & Distributed Work
  { name: 'Remote (Nigeria)', state: 'Nationwide', category: 'remote', region: 'Nationwide' },
  { name: 'Remote (Worldwide)', state: 'Global', category: 'remote', region: 'Nationwide' },
  { name: 'Hybrid (Lagos)', state: 'Lagos', category: 'remote', region: 'South West' },
  { name: 'Hybrid (Abuja)', state: 'Federal Capital Territory', category: 'remote', region: 'North Central' },
  { name: 'Hybrid (Port Harcourt)', state: 'Rivers', category: 'remote', region: 'South South' }
];

/**
 * Returns formatted location options grouped into clean categories for select dropdowns.
 */
export function getStructuredLocationOptions(existingJobLocations: string[] = []) {
  const capitals = NIGERIAN_STATE_CAPITALS.map(c => `${c.capital} (${c.state})`).sort();
  
  const majorHubs = [
    'Abuja (FCT)',
    'Lagos (Ikeja / Mainland)',
    'Lagos (Island / Lekki / VI)',
    'Port Harcourt, Rivers',
    'Ibadan, Oyo',
    'Kano, Kano',
    'Benin City, Edo',
    'Enugu, Enugu',
    'Warri / Asaba, Delta',
    'Abeokuta / Ota, Ogun',
    'Onitsha / Awka, Anambra',
    'Kaduna / Zaria, Kaduna',
    'Jos, Plateau',
    'Calabar, Cross River',
    'Uyo, Akwa Ibom',
    'Owerri, Imo',
    'Ilorin, Kwara',
    'Aba, Abia'
  ];

  const remoteOptions = [
    'Remote (Nigeria)',
    'Remote (Worldwide)',
    'Hybrid (Lagos)',
    'Hybrid (Abuja)',
    'Hybrid (Port Harcourt)'
  ];

  // Additional cities and any custom locations found in live job postings
  const customLiveLocations = existingJobLocations.filter(
    loc => !majorHubs.includes(loc) && !capitals.includes(loc) && !remoteOptions.includes(loc) && loc.trim() !== ''
  );

  return {
    majorHubs,
    capitals,
    remoteOptions,
    customLiveLocations
  };
}

/**
 * Fuzzy location matcher: checks if candidate filter matches job location
 * e.g. "Abuja (FCT)" matches "Abuja", "Lagos (Ikeja / Mainland)" matches "Lagos" or "Ikeja".
 */
export function matchesLocationFilter(jobLocation: string, filterLocation: string): boolean {
  if (!filterLocation) return true;
  if (!jobLocation) return false;

  const jobClean = jobLocation.toLowerCase().trim();
  const filterClean = filterLocation.toLowerCase().trim();

  // 1. Direct or partial equality
  if (jobClean === filterClean) return true;
  if (jobClean.includes(filterClean) || filterClean.includes(jobClean)) return true;

  // 2. Tokenized match (e.g. "Ikeja" in "Lagos (Ikeja / Mainland)")
  const filterTokens = filterClean.replace(/[^a-z0-9]/g, ' ').split(/\s+/).filter(t => t.length > 2);
  const jobTokens = jobClean.replace(/[^a-z0-9]/g, ' ').split(/\s+/).filter(t => t.length > 2);

  // If any meaningful token (city name or state name) intersects
  const hasCommonToken = filterTokens.some(token => jobTokens.includes(token));
  if (hasCommonToken) return true;

  return false;
}
