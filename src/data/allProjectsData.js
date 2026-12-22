import hubtownLogo from '../assets/our client/hubtown-logo.png';

const projectImageModules = import.meta.glob(
  '../assets/All Project Info/**/*.{webp,webP,jpg,jpeg,png,avif}',
  {
    eager: true,
    import: 'default',
  }
);

function getImage(relativePath) {
  const key = `../assets/All Project Info/${relativePath}`;
  return projectImageModules[key] || '';
}

export const additionalProjects = [
  // Transportation (Railway, Metro, Airport, Bus Stop / Depot)
  {
    id: 'adajan-surat-st-depot',
    headline: 'ADAJAN SURAT ST DEPOT',
    location: 'SURAT, GUJARAT',
    tagline:
      'Stainless steel fabrication and passenger infrastructure for Adajan Surat ST Depot with Hubtown Builder.',
    image: getImage('Adajan surat st depo with Hubtown builder.webp'),
    imageAlt: 'Adajan Surat ST Depot with Hubtown Builder',
    logo: hubtownLogo,
    logoAlt: 'Hubtown Builder',
    sector: 'Transportation',
  },
  {
    id: 'kalyan-station-west-bus-stop',
    headline: 'KALYAN STATION WEST BUS STOP',
    location: 'KALYAN WEST, MAHARASHTRA',
    tagline:
      'Stainless steel bus stop shelter and commuter seating at Kalyan Station West.',
    image: getImage('kalyan station west bustop.webp'),
    imageAlt: 'Kalyan Station West Bus Stop',
    sector: 'Transportation',
  },
  {
    id: 'hcc-cst-metro',
    headline: 'CST METRO STATION',
    location: 'CST, MUMBAI',
    tagline:
      'Precision stainless steel architectural work for CST Metro Station with HCC.',
    image: getImage('HCC/cst metro.jpg'),
    imageAlt: 'CST Metro Station, Mumbai',
    sector: 'Transportation',
  },
  {
    id: 'hcc-girgaon-metro',
    headline: 'GIRGAON METRO STATION',
    location: 'GIRGAON, MUMBAI',
    tagline:
      'Stainless steel railings and station infrastructure for Girgaon Metro Station with HCC.',
    image: getImage('HCC/Girgaon metro.webp'),
    imageAlt: 'Girgaon Metro Station, Mumbai',
    sector: 'Transportation',
  },
  {
    id: 'hcc-kalbadevi-metro',
    headline: 'KALBADEVI METRO STATION',
    location: 'KALBADEVI, MUMBAI',
    tagline:
      'Stainless steel fabrication and station metalwork for Kalbadevi Metro Station with HCC.',
    image: getImage('HCC/kalbadevi.webp'),
    imageAlt: 'Kalbadevi Metro Station, Mumbai',
    sector: 'Transportation',
  },
  {
    id: 'hcc-metro-line-1',
    headline: 'MUMBAI METRO LINE 1',
    location: 'MUMBAI, MAHARASHTRA',
    tagline:
      'Stainless steel infrastructure and station fabrication for Mumbai Metro Line 1.',
    image: getImage('HCC/metro line 1.jpg'),
    imageAlt: 'Mumbai Metro Line 1',
    sector: 'Transportation',
  },
  {
    id: 'jkumar-bandra-bkc-dharavi',
    headline: 'BANDRA COLONY – BKC – DHARAVI',
    location: 'MUMBAI, MAHARASHTRA',
    tagline:
      'Metro corridor stainless steel fabrication for Bandra Colony, BKC & Dharavi with J. Kumar.',
    image: getImage('J kumar works/bandra colony bkc dharavi.webp'),
    imageAlt: 'Bandra Colony BKC Dharavi Metro Project',
    sector: 'Transportation',
  },
  {
    id: 'jkumar-domestic-airport',
    headline: 'DOMESTIC AIRPORT, SANTACRUZ',
    location: 'SANTACRUZ, MUMBAI',
    tagline:
      'Precision stainless steel architectural work at Santacruz Domestic Airport with J. Kumar.',
    image: getImage('J kumar works/domestic airport santa cruz.webp'),
    imageAlt: 'Domestic Airport Santacruz, Mumbai',
    sector: 'Transportation',
  },
  {
    id: 'jkumar-sahar-airport',
    headline: 'SAHAR ROAD INTERNATIONAL AIRPORT',
    location: 'SAHAR, MUMBAI',
    tagline:
      'Stainless steel infrastructure and metalwork at Sahar Road International Airport with J. Kumar.',
    image: getImage('J kumar works/sahar road airport international.webp'),
    imageAlt: 'Sahar Road International Airport, Mumbai',
    sector: 'Transportation',
  },
  {
    id: 'skyway-badlapur',
    headline: 'BADLAPUR RAILWAY STATION SKYWAY',
    location: 'BADLAPUR, MAHARASHTRA',
    tagline:
      'Stainless steel skywalk railings and commuter safety structures at Badlapur Railway Station.',
    image: getImage('skyway/badlapur railway st.webp'),
    imageAlt: 'Badlapur Railway Station Skyway',
    sector: 'Transportation',
  },
  {
    id: 'skyway-kalyan',
    headline: 'KALYAN RAILWAY STATION SKYWAY',
    location: 'KALYAN, MAHARASHTRA',
    tagline:
      'Stainless steel skywalk fabrication and railings at Kalyan Railway Station.',
    image: getImage('skyway/kalyan railway st.webp'),
    imageAlt: 'Kalyan Railway Station Skyway',
    sector: 'Transportation',
  },
  {
    id: 'skyway-santacruz',
    headline: 'SANTACRUZ RAILWAY STATION SKYWAY',
    location: 'SANTACRUZ, MUMBAI',
    tagline:
      'Stainless steel skywalk railings and pedestrian infrastructure at Santacruz Railway Station.',
    image: getImage('skyway/santacruz railway st.webp'),
    imageAlt: 'Santacruz Railway Station Skyway',
    sector: 'Transportation',
  },
  {
    id: 'skyway-thane-kopri',
    headline: 'THANE KOPRI RAILWAY STATION SKYWAY',
    location: 'THANE, MAHARASHTRA',
    tagline:
      'Stainless steel skywalk fabrication and safety railings at Thane Kopri Railway Station.',
    image: getImage('skyway/Thane kopri railway station.webp'),
    imageAlt: 'Thane Kopri Railway Station Skyway',
    sector: 'Transportation',
  },

  // Hotel / Hospitality
  {
    id: 'hometown-hotel-ghatkopar',
    headline: 'HOMETOWN HOTEL',
    location: 'GHATKOPAR, MUMBAI',
    tagline:
      'Architectural stainless steel work and custom interiors for Hometown Hotel, Ghatkopar.',
    image: getImage('hotels/hometown hotel ghatkopar.webp'),
    imageAlt: 'Hometown Hotel, Ghatkopar, Mumbai',
    sector: 'Hotel',
  },
  {
    id: 'marriott-hotel-chennai',
    headline: 'MARRIOTT HOTEL',
    location: 'CHENNAI, TAMIL NADU',
    tagline:
      'Precision stainless steel fabrication and architectural detailing for Marriott Hotel, Chennai.',
    image: getImage('hotels/Marriott Hotel Chennai.webp'),
    imageAlt: 'Marriott Hotel, Chennai',
    sector: 'Hotel',
  },
  {
    id: 'novotel-hotel-hyderabad',
    headline: 'NOVOTEL HOTEL',
    location: 'HYDERABAD, TELANGANA',
    tagline:
      'Custom stainless steel metalwork and hospitality installations for Novotel Hotel, Hyderabad.',
    image: getImage('hotels/novotel hotel hydrabad.webp'),
    imageAlt: 'Novotel Hotel, Hyderabad',
    sector: 'Hotel',
  },
  {
    id: 'pancard-club-pune',
    headline: 'PANCARD CLUB',
    location: 'BANER, PUNE',
    tagline:
      'Stainless steel architectural fabrication for Pancard Club, Baner, Pune.',
    image: getImage('Pancard club banner Pune.webp'),
    imageAlt: 'Pancard Club, Baner, Pune',
    sector: 'Hotel',
  },

  // Hospital
  {
    id: 'jupiter-hospital-thane',
    headline: 'JUPITER HOSPITAL',
    location: 'THANE, MAHARASHTRA',
    tagline:
      'Hygienic stainless steel railings and healthcare metalwork for Jupiter Hospital, Thane.',
    image: getImage('hospitals/Jupiter Hospital, Thane.webp'),
    imageAlt: 'Jupiter Hospital, Thane',
    sector: 'Hospital',
  },
  {
    id: 'raheja-hospital',
    headline: 'RAHEJA HOSPITAL',
    location: 'MUMBAI, MAHARASHTRA',
    tagline:
      'Precision stainless steel fabrication and hospital infrastructure for Raheja Hospital.',
    image: getImage('hospitals/raheja hospital.webp'),
    imageAlt: 'Raheja Hospital, Mumbai',
    sector: 'Hospital',
  },

  // College
  {
    id: 'navajivan-college',
    headline: 'NAVAJIVAN COLLEGE',
    location: 'BHANDUP WEST, MUMBAI',
    tagline:
      'Durable stainless steel railings and campus metalwork for Navajivan College, Bhandup West.',
    image: getImage('college/Navajivan College, Bandu West.webp'),
    imageAlt: 'Navajivan College, Bhandup West, Mumbai',
    sector: 'College',
  },
  {
    id: 'raheja-college',
    headline: 'RAHEJA COLLEGE',
    location: 'MUMBAI, MAHARASHTRA',
    tagline:
      'Architectural stainless steel fabrication for Raheja College.',
    image: getImage('college/raheja college.webp'),
    imageAlt: 'Raheja College, Mumbai',
    sector: 'College',
  },

  // Pharma
  {
    id: 'lupin-pharma',
    headline: 'LUPIN PHARMA',
    location: 'INDIA',
    tagline:
      'Clean-room compatible stainless steel fabrication and industrial solutions for Lupin Pharma.',
    image: getImage('pharma/lupin pharma.webp'),
    imageAlt: 'Lupin Pharma facility',
    sector: 'Pharma',
  },

  // Residential
  {
    id: 'tata-residency-noida',
    headline: 'TATA RESIDENCY',
    location: 'NOIDA, UTTAR PRADESH',
    tagline:
      'Stainless steel railings and residential architectural work for Tata Residency, Noida.',
    image: getImage('residency/tata residency noida.webp'),
    imageAlt: 'Tata Residency, Noida',
    sector: 'Residential',
  },
  {
    id: 'edifice-arketic-govandi',
    headline: 'EDIFICE ARKETIC',
    location: 'GOVANDI, MUMBAI',
    tagline:
      'Modern stainless steel balcony and staircase railings for Edifice Arketic, Govandi.',
    image: getImage('Edific Arketic Govandi.webp'),
    imageAlt: 'Edifice Arketic, Govandi, Mumbai',
    sector: 'Residential',
  },
  {
    id: 'silver-group-ghatkopar',
    headline: 'SILVER GROUP',
    location: 'GHATKOPAR, MUMBAI',
    tagline:
      'Precision stainless steel residential fabrication for Silver Group, Ghatkopar.',
    image: getImage('silver group ghatkopar.webp'),
    imageAlt: 'Silver Group, Ghatkopar, Mumbai',
    sector: 'Residential',
  },
  {
    id: 'wadhwa-group-kandivali',
    headline: 'WADHWA GROUP',
    location: 'KANDIVALI EAST, MUMBAI',
    tagline:
      'Architectural stainless steel railings and metalwork for Wadhwa Group, Kandivali East.',
    image: getImage('Vadhva group Kandivali   East.webp'),
    imageAlt: 'Wadhwa Group, Kandivali East, Mumbai',
    sector: 'Residential',
  },
  {
    id: 'police-house-mulund',
    headline: 'POLICE HOUSING',
    location: 'MULUND, MUMBAI',
    tagline:
      'Durable stainless steel railings and structural fabrication for Police Housing, Mulund.',
    image: getImage('Police house Mulund.webp'),
    imageAlt: 'Police Housing, Mulund, Mumbai',
    sector: 'Residential',
  },

  // Commercial
  {
    id: 'bank-of-india-bkc',
    headline: 'BANK OF INDIA',
    location: 'BKC, MUMBAI',
    tagline:
      'Corporate stainless steel architectural fabrication for Bank of India, BKC.',
    image: getImage('Bank of india BKC.webp'),
    imageAlt: 'Bank of India, BKC, Mumbai',
    sector: 'Commercial',
  },
  {
    id: 'canara-bank-bkc',
    headline: 'CANARA BANK',
    location: 'BKC, MUMBAI',
    tagline:
      'Precision stainless steel metalwork for Canara Bank, BKC.',
    image: getImage('canara bank bkc.webp'),
    imageAlt: 'Canara Bank, BKC, Mumbai',
    sector: 'Commercial',
  },
  {
    id: 'equinox-realty-kurla',
    headline: 'EQUINOX REALTY',
    location: 'KURLA, MUMBAI',
    tagline:
      'Commercial stainless steel railings and architectural cladding for Equinox Realty, Kurla.',
    image: getImage('Equinox realty Kurla.webp'),
    imageAlt: 'Equinox Realty, Kurla, Mumbai',
    sector: 'Commercial',
  },
  {
    id: 'nmmc-belapur',
    headline: 'NAVI MUMBAI MAHANAGAR PALIKA',
    location: 'BELAPUR, NAVI MUMBAI',
    tagline:
      'Civic stainless steel architectural fabrication for Navi Mumbai Mahanagar Palika, Belapur.',
    image: getImage('Navi Mumbai Mahanagar Palika Belapur.avif'),
    imageAlt: 'Navi Mumbai Mahanagar Palika, Belapur',
    sector: 'Commercial',
  },
  {
    id: 'infinity-mall-andheri',
    headline: 'INFINITY MALL',
    location: 'ANDHERI, MUMBAI',
    tagline:
      'Stainless steel railings, balustrades, and retail metalwork for Infinity Mall, Andheri.',
    image: getImage('Mall/infinity mall andheri.webp'),
    imageAlt: 'Infinity Mall, Andheri, Mumbai',
    sector: 'Commercial',
  },
  {
    id: 'infinity-mall-malad',
    headline: 'INFINITY MALL',
    location: 'MALAD, MUMBAI',
    tagline:
      'Architectural stainless steel railings and mall infrastructure for Infinity Mall, Malad.',
    image: getImage('Mall/infinity mall malad.webp'),
    imageAlt: 'Infinity Mall, Malad, Mumbai',
    sector: 'Commercial',
  },
  {
    id: 'rang-mandir',
    headline: 'RANG MANDIR',
    location: 'MUMBAI, MAHARASHTRA',
    tagline:
      'Custom stainless steel fabrication and architectural work for Rang Mandir.',
    image: getImage('rung mandir.webp'),
    imageAlt: 'Rang Mandir, Mumbai',
    sector: 'Commercial',
  },
];
