// src/utils/schemas.js
// Central schema repository for Metro Industrial Park.
// All structured data follows schema.org vocabulary for Google Rich Results.

import {
  PARK1_VIDEOS,
  PARK1_GALLERY_SLIDES,
  PARK2_MEDIA_SLIDES,
  PARK3_GALLERY_SLIDES,
  METRO_VALUES_GALLERY_SLIDES,
  ARCADE_GALLERY_SLIDES,
  METRO_VALUES_VIDEO,
  METRO_VALUES_VIDEO_URL,
  getMediaBundleForRoute,
} from '../data/projectGalleries.js';
import { estatePlotsSchedule } from '../data/estatePlotsData.js';
import { park3Plots, isPark3Shed } from '../data/park3PlotsData.js';
import { LEASE_SHEDS_1_TO_11, LEASE_SHEDS_TOTALS } from '../data/leaseSheds1To11.js';

const SITE_URL = 'https://www.metrodevelopers.co.in';
const MAPS_URL = 'https://maps.app.goo.gl/6fBawQdYxcmUw3WE6';
const TODAY_ISO_DATE = '2026-12-28';
const TODAY_ISO_DATETIME = `${TODAY_ISO_DATE}T10:00:00+05:30`;

export const ORGANIZATION_REF = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Metro Developers',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/MDLogoBGH.png`,
    width: 200,
    height: 200,
  },
};

export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Opp. Suvas Industrial Estate, Behind Siya Industrial Park, Moraiya',
  addressLocality: 'Changodar, Moraiya, Ahmedabad',
  addressRegion: 'Gujarat',
  postalCode: '382213',
  addressCountry: 'IN',
};

export const changodarPostalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Opp. Suvas Industrial Estate, Behind Siya Industrial Park, Moraiya',
  addressLocality: 'Changodar, Moraiya, Ahmedabad',
  addressRegion: 'Gujarat',
  postalCode: '382213',
  addressCountry: 'IN',
};

export const bavlaPostalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Bavla – Rajoda Road',
  addressLocality: 'Bavla',
  addressRegion: 'Gujarat',
  postalCode: '382220',
  addressCountry: 'IN',
};

export const changodarContainedInPlace = [
  {
    '@type': 'Place',
    name: 'Changodar Industrial Area',
    alternateName: ['Changodar Industrial Estate', 'Moraiya Changodar GIDC Belt'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Changodar',
      addressRegion: 'Gujarat',
      postalCode: '382213',
      addressCountry: 'IN',
    },
  },
  {
    '@type': 'AdministrativeArea',
    name: 'Ahmedabad',
    alternateName: ['Ahmedabad District', 'Western Ahmedabad Industrial Corridor'],
    containedInPlace: {
      '@type': 'State',
      name: 'Gujarat',
    },
  },
  {
    '@type': 'Place',
    name: 'Sarkhej–Bavla National Highway (NH 47) Corridor',
    alternateName: ['NH 47 Logistics Spine', 'NH 947 Industrial Belt'],
  },
];

export const bavlaContainedInPlace = [
  {
    '@type': 'Place',
    name: 'Bavla Industrial Corridor',
    alternateName: ['Bavla GIDC Zone', 'Bavla Rajoda Industrial Area'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bavla',
      addressRegion: 'Gujarat',
      postalCode: '382220',
      addressCountry: 'IN',
    },
  },
  {
    '@type': 'AdministrativeArea',
    name: 'Ahmedabad',
    alternateName: ['Ahmedabad District', 'Greater Ahmedabad Logistics Zone'],
    containedInPlace: {
      '@type': 'State',
      name: 'Gujarat',
    },
  },
  {
    '@type': 'Place',
    name: 'Sarkhej–Bavla–Rajkot National Highway (NH 47) Corridor',
  },
];

export const geoCoordinates = {
  '@type': 'GeoCoordinates',
  latitude: '22.9140377',
  longitude: '72.4206651',
};

export const park2GeoCoordinates = {
  '@type': 'GeoCoordinates',
  latitude: '22.9138011',
  longitude: '72.4212934',
};

export const park3GeoCoordinates = {
  '@type': 'GeoCoordinates',
  latitude: '22.8443566',
  longitude: '72.3762037',
};

export const regionalCoverage = [
  { '@type': 'City', name: 'Ahmedabad' },
  { '@type': 'AdministrativeArea', name: 'Gujarat' },
  { '@type': 'Place', name: 'Moraiya' },
  { '@type': 'Place', name: 'Changodar' },
  { '@type': 'Place', name: 'Bavla' },
  { '@type': 'Place', name: 'Sanand' },
  { '@type': 'Place', name: 'Sarkhej' },
  { '@type': 'Place', name: 'Dholera' },
  { '@type': 'Country', name: 'India' },
];

// ─── Opening hours — Mon-Sun 11:00–19:00 ──────────────────────────────────────
const openingHoursSpec = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: [
    'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday',
  ],
  opens: '11:00',
  closes: '19:00',
};

export const contactPoints = [
  {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+919824235642',
    email: 'metrodevelopers26@gmail.com',
    availableLanguage: ['English', 'Hindi', 'Gujarati'],
    hoursAvailable: openingHoursSpec,
    areaServed: 'IN',
  },
  {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+916356766767',
    email: 'metroenterprise1985@gmail.com',
    availableLanguage: ['English', 'Hindi', 'Gujarati'],
    hoursAvailable: openingHoursSpec,
    areaServed: 'IN',
  },
];

// ─── Person schemas for directors (E-E-A-T trust signal) ─────────────────────
export const directorSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#amir-malaviya`,
    name: 'Amir Malaviya',
    jobTitle: 'Director',
    worksFor: { '@id': `${SITE_URL}/#metro-developers` },
    telephone: '+919824235642',
    email: 'metrodevelopers26@gmail.com',
    url: `${SITE_URL}/contact`,
    image: `${SITE_URL}/images/amir.png`,
    sameAs: ['https://www.instagram.com/metro.industrialpark/'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#nazim-kazani`,
    name: 'Nazim Kazani',
    jobTitle: 'Director',
    worksFor: { '@id': `${SITE_URL}/#metro-developers` },
    telephone: '+916356766767',
    email: 'metroenterprise1985@gmail.com',
    url: `${SITE_URL}/contact`,
    image: `${SITE_URL}/images/nazim.png`,
  },
];

// ─── Website Schema ────────────────────────────────────────────────────────────
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Metro Developers',
  alternateName: ['Metro Developers', 'Metro Industrial Park', 'MIP', 'Metro Industrial Parks', 'MIP Ahmedabad', 'Metro Industrial Park 1', 'Metro Industrial Park 2', 'Metro Industrial Park 3', 'MIP 1', 'MIP 2', 'MIP 3'],
  url: `${SITE_URL}/`,
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

// ─── Homepage WebPage Schema ───────────────────────────────────────────────────
// Gives Google explicit dateModified for freshness scoring.
// isPartOf links to WebSite; about links to the LocalBusiness entity.
export const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  name: 'Industrial Sheds for Sale & Lease in Moraiya, Changodar, Ahmedabad | Metro Industrial Park',
  description:
    'Premium industrial sheds and warehouses in Moraiya, Changodar, Ahmedabad. 4,000–50,000 sq.ft units. 6–8% rental yield. 60 ft roads, CCTV, 24x7 water. Call +91 98242 35642.',
  url: `${SITE_URL}/`,
  inLanguage: 'en-IN',
  datePublished: '2024-01-01T10:00:00+05:30',
  dateModified: TODAY_ISO_DATETIME,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#metro-developers` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    contentUrl: `${SITE_URL}/images/metro-industrial-park-entrance-dawn.jpg`,
    name: 'Metro Industrial Park entrance at dawn',
    description: 'Metro Industrial Park entrance — industrial sheds for sale and lease in Moraiya, Ahmedabad',
    width: 1600,
    height: 900,
  },
  keywords: [
    'industrial sheds moraiya',
    'industrial park changodar',
    'warehouse for rent ahmedabad',
    'warehouse for sale ahmedabad',
    'industrial shed for rent changodar',
    'industrial shed for sale changodar',
    'GIDC shed ahmedabad',
    'industrial property investment gujarat',
    'metro industrial park',
  ].join(', '),
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', 'h2', '[aria-label]'],
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    ],
  },
};

// ─── Primary LocalBusiness + RealEstateAgent Schema ───────────────────────────
export const propertySchema = {
  '@context': 'https://schema.org',
  '@type': ['RealEstateAgent', 'LocalBusiness'],
  '@id': `${SITE_URL}/#metro-developers`,
  name: 'Metro Developers',
  legalName: 'Metro Enterprise',
  alternateName: ['Metro Enterprise', 'Metro Industrial Park', 'MIP', 'Metro Developers Moraiya Changodar Ahmedabad', 'MIP Ahmedabad', 'Metro Industrial Park 1', 'MIP 1', 'Metro Values', 'Metro Arcade'],
  description:
    'Industrial sheds and warehouses for sale and lease in Moraiya, Changodar, and Ahmedabad. Unit sizes from 4,000 to 50,000 sq.ft with modern infrastructure and fast possession support.',
  url: SITE_URL,
  logo: `${SITE_URL}/MDLogoBGH.png`,
  image: `${SITE_URL}/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg`,
  telephone: '+919824235642',
  email: 'metrodevelopers26@gmail.com',
  address: changodarPostalAddress,
  geo: geoCoordinates,
  hasMap: MAPS_URL,
  containedInPlace: changodarContainedInPlace,
  areaServed: regionalCoverage,
  contactPoint: contactPoints,
  employee: [
    { '@id': `${SITE_URL}/#amir-malaviya` },
    { '@id': `${SITE_URL}/#nazim-kazani` },
  ],
  openingHours: 'Mo-Su 11:00-19:00',
  openingHoursSpecification: openingHoursSpec,
  priceRange: 'Contact for pricing',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, Bank Transfer, Cheque',
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 10 },
  foundingDate: '2021',
  slogan: 'Premium Industrial Spaces in Changodar, Bavla & Ahmedabad',
  sameAs: [
    'https://www.instagram.com/metro.industrialpark/',
    'https://www.facebook.com/metroindustrialpark1',
    MAPS_URL,
    'https://g.page/r/CfbFhZSjMaH1EBI',
    'https://g.page/r/CfbFhZSjMaH1EBI/review',
    'https://www.wikidata.org/wiki/Q207908',
  ],
  knowsAbout: [
    'Industrial Real Estate in Ahmedabad',
    'Industrial vs Residential Real Estate Investment Comparison',
    'High-Return Commercial Real Estate in Gujarat (16-23% Combined ROI)',
    '6-8% Industrial Rental Yield vs 2-3% Residential Rental Yield',
    '10-15% Industrial Land and Shed Capital Appreciation',
    'Industrial Shed for Lease and Sale',
    'Warehousing and Logistics Parks',
    'Industrial Plots & Plotted Land',
    'Changodar Moraiya GIDC Industrial Belt',
    'Bavla Industrial Corridor NH 47',
    'Clear Title NA Industrial Land Gujarat',
    'Commercial Shops and Showrooms',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Metro Developers Master Real Estate Catalog',
    itemListElement: [
      {
        '@type': 'OfferCatalog',
        name: 'Metro Industrial Park 1 — Ready Sheds & Warehouses (Lease & Sale)',
        url: `${SITE_URL}/metro-industrial-park`,
      },
      {
        '@type': 'OfferCatalog',
        name: 'Metro Industrial Park 2 — Clear-Title Industrial Plots',
        url: `${SITE_URL}/metro-industrial-estate`,
      },
      {
        '@type': 'OfferCatalog',
        name: 'Metro Industrial Park 3 — Bavla Rajoda Industrial Plots & Sheds (39 Plots & 38 Sheds)',
        url: `${SITE_URL}/metro-industrial-park-3`,
      },
      {
        '@type': 'OfferCatalog',
        name: 'Metro Values Logistics & Industrial Hub — NH 64, Kheda (1,10,582 sq.ft Warehouses)',
        url: `${SITE_URL}/metro-values`,
      },
      {
        '@type': 'OfferCatalog',
        name: 'Metro Arcade — Highway Commercial Showrooms & Shops',
        url: `${SITE_URL}/metro-arcade`,
      },
    ],
  },
};

// ─── Industrial Park 1 Schema (Sheds & Warehouses — Moraiya, Changodar) ────────
export const metroPark1Schema = {
  '@context': 'https://schema.org',
  '@type': ['Place', 'RealEstateAgent', 'LocalBusiness'],
  '@id': `${SITE_URL}/#metro-industrial-park-1`,
  name: 'Metro Industrial Park 1',
  alternateName: ['Industrial Park 1', 'MIP 1', 'MIP-1', 'MIP1', 'Metro Industrial Park', 'MIP Moraiya', 'Metro Industrial Park Changodar', 'Industrial Sheds in Changodar Ahmedabad'],
  description:
    'Metro Industrial Park 1 (MIP 1) in Moraiya, Changodar, Ahmedabad. 63 modern industrial sheds and warehouses (4,000 to 50,000 sq.ft) for lease and sale with 60ft RCC roads, 24/7 CCTV surveillance, and 90-day possession.',
  url: `${SITE_URL}/metro-industrial-park`,
  telephone: '+919824235642',
  email: 'metrodevelopers26@gmail.com',
  address: changodarPostalAddress,
  geo: geoCoordinates,
  hasMap: MAPS_URL,
  containedInPlace: changodarContainedInPlace,
  areaServed: regionalCoverage,
  openingHoursSpecification: openingHoursSpec,
  parentOrganization: { '@id': `${SITE_URL}/#metro-developers` },
};

// ─── RealEstateListing Schema (Dual Intent: For Lease & For Sale) ─────────────
export const realEstateListingSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  '@id': `${SITE_URL}/#primary-listing`,
  name: 'Industrial Sheds & Warehouses for Lease & Sale in Changodar, Ahmedabad',
  description:
    'Factory sheds and modern warehouses for lease and outright sale in Changodar (Moraiya), Ahmedabad on NH 47. 4,000 to 50,000 sq.ft units with high clear span structure, 60 ft heavy RCC roads, 24/7 CCTV security, and 6–8% net rental yield for investors.',
  url: `${SITE_URL}/metro-industrial-park`,
  provider: { '@id': `${SITE_URL}/#metro-developers` },
  address: changodarPostalAddress,
  geo: geoCoordinates,
  containedInPlace: changodarContainedInPlace,
  areaServed: regionalCoverage,
  offers: [
    {
      '@type': 'Offer',
      '@id': `${SITE_URL}/#lease-offer`,
      name: 'Industrial Shed & Warehouse for Lease / Rent in Changodar, Ahmedabad',
      businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
      availability: 'https://schema.org/InStock',
      availabilityStarts: '2026-01-01T10:00:00+05:30',
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'INR',
        valueAddedTaxIncluded: false,
        description: 'Competitive per sq.ft monthly/annual industrial lease rates with structured 5–10 year corporate lease agreements.',
      },
      eligibleRegion: regionalCoverage,
      seller: { '@id': `${SITE_URL}/#metro-developers` },
    },
    {
      '@type': 'Offer',
      '@id': `${SITE_URL}/#sale-offer`,
      name: 'Industrial Shed & Warehouse for Outright Sale in Changodar, Ahmedabad',
      businessFunction: 'http://purl.org/goodrelations/v1#Sell',
      availability: 'https://schema.org/InStock',
      availabilityStarts: '2026-01-01T10:00:00+05:30',
      price: '24000',
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'INR',
        valueAddedTaxIncluded: false,
        description: 'Outright purchase with 100% clear NA industrial title, immediate sale deed registration, and 90-day possession.',
      },
      eligibleRegion: regionalCoverage,
      seller: { '@id': `${SITE_URL}/#metro-developers` },
    },
  ],
  floorSize: {
    '@type': 'QuantitativeValue',
    minValue: 4000,
    maxValue: 50000,
    unitCode: 'FTK',
    unitText: 'square feet',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'High clear span structure', value: true },
    { '@type': 'LocationFeatureSpecification', name: '60 ft RCC internal roads', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24x7 water supply', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'CCTV and security guards', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Weigh bridge on-site', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Underground drainage', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Waste management system', value: true },
  ],
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Expected rental yield', value: '6-8%' },
    { '@type': 'PropertyValue', name: 'Expected annual appreciation', value: 'up to 10-12%' },
    { '@type': 'PropertyValue', name: 'Combined potential return', value: '16-20%' },
    { '@type': 'PropertyValue', name: 'Number of units', value: '63' },
    { '@type': 'PropertyValue', name: 'Total park area', value: '54000 sq.yards' },
    { '@type': 'PropertyValue', name: 'Possession timeline', value: '90 days' },
  ],
};

// ─── FAQ Schema ───────────────────────────────────────────────────────────────
export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the price of industrial sheds in Moraiya, Ahmedabad?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Industrial sheds at Metro Industrial Park in Moraiya are available for sale and lease. Contact us at +91 98242 35642 for current pricing and customised unit options.',
      },
    },
    {
      '@type': 'Question',
      name: 'What sizes are available at Metro Industrial Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Units range from 4,000 sq.ft to 50,000 sq.ft across 63 sheds in a 54,000 sq.yard park in Moraiya, Changodar.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does possession take at Metro Industrial Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Possession is available within 90 days of booking at Metro Industrial Park, Moraiya.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the expected ROI on industrial sheds in Metro Industrial Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Rental yield is 6-8%, yearly appreciation can add up to 10-12%, and the combined potential is 16-20% for industrial sheds and warehouses at Metro Industrial Park, Moraiya, Ahmedabad.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is RCC construction available at Metro Industrial Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'RCC construction is not standard but is available on request with additional charges.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Metro Industrial Park located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Metro Industrial Park is located in Moraiya, Changodar, Ahmedabad, Gujarat — behind Siya Industrial Park, opposite Suvas Industrial Park, near NH 47 (Sarkhej Bavla Highway).',
      },
    },
    {
      '@type': 'Question',
      name: 'What amenities are available at Metro Industrial Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The park offers 24x7 water supply, CCTV surveillance, security guards, a dedicated weigh bridge, 60 ft internal roads, waste management, and high clear-span PEB ceilings.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are industrial sheds available for lease in Changodar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Metro Industrial Park in Moraiya, Changodar offers industrial sheds and warehouses on both sale and long-term lease with 5–10 year agreements and annual escalation clauses.',
      },
    },
    {
      '@type': 'Question',
      name: 'How far is Metro Industrial Park from NH 47?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Metro Industrial Park in Moraiya is directly accessible from the Sarkhej–Bavla National Highway (NH 47), one of Ahmedabad's primary industrial freight corridors, within a few minutes drive.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can I follow Metro Industrial Park on Instagram?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Follow @metro.industrialpark on Instagram for the latest available units, site updates, construction progress, and property availability at Metro Industrial Park, Moraiya.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum shed size available at Metro Industrial Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The minimum industrial shed size available at Metro Industrial Park, Moraiya is 4,000 sq.ft — suitable for small manufacturing, packaging, and warehousing operations.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Metro Industrial Park near Sanand GIDC?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Metro Industrial Park in Moraiya is located within a short drive of Sanand GIDC and Bavla industrial areas, making it accessible to suppliers and logistics partners across the Ahmedabad industrial belt.',
      },
    },
  ],
};

// ─── Image Gallery Schema Helper ─────────────────────────────────────────────
const toFullMediaUrl = (src) => {
  if (!src) return `${SITE_URL}/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg`;
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return `${SITE_URL}${src.startsWith('/') ? src : `/${src}`}`;
};

export const createImageGallerySchema = ({
  id = `${SITE_URL}/#image-gallery`,
  name,
  description,
  url,
  images = [],
}) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  '@id': id,
  name,
  description,
  url: toFullMediaUrl(url || '/'),
  creator: ORGANIZATION_REF,
  image: images.map((img) => ({
    '@type': 'ImageObject',
    contentUrl: toFullMediaUrl(img.src || img.url),
    url: toFullMediaUrl(img.src || img.url),
    name: img.title || img.alt || name,
    description: img.description || img.alt || description,
    creditText: 'Metro Developers',
    license: `${SITE_URL}/why-choose-us`,
    acquireLicensePage: `${SITE_URL}/contact`,
    creator: {
      '@type': 'Organization',
      name: 'Metro Developers',
    },
    ...(img.width ? { width: img.width } : {}),
    ...(img.height ? { height: img.height } : {}),
  })),
});

// ─── Image Gallery Schema ─────────────────────────────────────────────────────
export const imageObjectSchema = createImageGallerySchema({
  id: `${SITE_URL}/metro-industrial-park#image-gallery`,
  name: 'Metro Industrial Park — Industrial Sheds and Warehouses Gallery',
  description: 'Photo gallery of Metro Industrial Park in Moraiya, Changodar, Ahmedabad. Includes unit interiors, roads, entrance, and site plan.',
  url: '/metro-industrial-park',
  images: PARK1_GALLERY_SLIDES.map((s) => ({
    ...s,
    width: 1200,
    height: 800,
  })),
});

// ─── Social Presence Schema ───────────────────────────────────────────────────
export const socialProfileSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Metro Developers',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/MDLogoBGH.png`,
    width: 200,
    height: 200,
  },
  contactPoint: contactPoints,
  address: postalAddress,
  sameAs: [
    'https://www.instagram.com/metro.industrialpark/',
    'https://www.facebook.com/metroindustrialpark1',
    MAPS_URL,
    'https://g.page/r/CfbFhZSjMaH1EBI',
  ],
};

// ─── Helper: BreadcrumbList ───────────────────────────────────────────────────
export const createBreadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: `${SITE_URL}${crumb.path}`,
  })),
});

// ─── Helper: LocationPage Schema ──────────────────────────────────────────────
export const createLocationPageSchema = ({ pageTitle, pageDescription, path, locationName, focusKeyword }) => {
  const isBavla = (path + ' ' + locationName).toLowerCase().includes('bavla');
  const targetAddress = isBavla ? bavlaPostalAddress : changodarPostalAddress;
  const targetContained = isBavla ? bavlaContainedInPlace : changodarContainedInPlace;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}${path}#webpage`,
    name: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}${path}`,
    inLanguage: 'en-IN',
    datePublished: '2024-01-01T10:00:00+05:30',
    dateModified: TODAY_ISO_DATETIME,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: {
      '@type': ['RealEstateListing', 'Place'],
      name: locationName,
      description: pageDescription,
      address: targetAddress,
      containedInPlace: targetContained,
      areaServed: regionalCoverage,
    },
    keywords: focusKeyword,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.speakable'],
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: locationName, item: `${SITE_URL}${path}` },
      ],
    },
  };
};

// ─── Helper: Article / BlogPosting Schema ────────────────────────────────────
export const createArticleSchema = ({
  headline,
  description,
  path,
  keywords = [],
  image = '/images/metro-industrial-park-site-map-moraiya-gujarat.jpg',
  datePublished = '2026-01-01T10:00:00+05:30',
  dateModified = TODAY_ISO_DATETIME,
  citations = [],
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${SITE_URL}${path}#article`,
  headline,
  description,
  url: `${SITE_URL}${path}`,
  inLanguage: 'en-IN',
  datePublished,
  dateModified,
  keywords: Array.isArray(keywords) ? keywords.join(', ') : keywords,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  publisher: ORGANIZATION_REF,
  author: ORGANIZATION_REF,
  ...(Array.isArray(citations) && citations.length > 0
    ? {
        citation: citations.map((c) =>
          typeof c === 'string'
            ? c
            : {
                '@type': 'CreativeWork',
                name: c.label,
                url: c.url,
              },
        ),
      }
    : {}),
  image: {
    '@type': 'ImageObject',
    url: toFullMediaUrl(image),
    width: 1200,
    height: 800,
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_URL}${path}`,
  },
  about: {
    '@type': 'Thing',
    name: 'Industrial Real Estate in Ahmedabad',
    description: 'Industrial sheds, warehouses, and investment property in Moraiya, Changodar, Ahmedabad, Gujarat.',
  },
});


// ─── Industrial Park 2 Schemas (Industrial Plots) ────────
export const metroEstateSchema = {
  '@context': 'https://schema.org',
  '@type': ['Place', 'RealEstateAgent', 'LocalBusiness'],
  '@id': `${SITE_URL}/#metro-industrial-estate`,
  name: 'Metro Industrial Park 2',
  alternateName: ['Industrial Park 2', 'Metro Industrial Park 2', 'MIP 2', 'MIP-2', 'MIP2', 'Metro Industrial Estate', 'Metro Park 2 Industrial Plots', 'MIP Moraiya 2', 'Industrial Plots in Changodar Ahmedabad'],
  description:
    'Clear-title NA industrial plots opposite Industrial Park 1 in Moraiya, Changodar, Ahmedabad. Features Wide Heavy RCC internal roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
  url: `${SITE_URL}/metro-industrial-estate`,
  image: `${SITE_URL}/images/metro-industrial-park-2-moraiya-aerial.jpg`,
  telephone: '+919824235642',
  email: 'metrodevelopers26@gmail.com',
  address: changodarPostalAddress,
  geo: park2GeoCoordinates,
  hasMap: MAPS_URL,
  containedInPlace: changodarContainedInPlace,
  areaServed: regionalCoverage,
  openingHoursSpecification: openingHoursSpec,
  parentOrganization: { '@id': `${SITE_URL}/#metro-developers` },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Clear-Title NA Industrial Plots', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24/7 Gated Security (No CCTV)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Wide Heavy-Duty RCC Internal Roads', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24/7 Industrial Water Supply', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Underground Drainage System', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'High-Tension Power Provisions', value: true },
    { '@type': 'LocationFeatureSpecification', name: '100% Clear Title & Non-Agricultural (NA) Land', value: true },
  ],
};

export const metroEstateListingSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  '@id': `${SITE_URL}/#metro-estate-listing`,
  name: 'Industrial Plots for Sale in Changodar, Ahmedabad',
  description:
    'Premium clear-title industrial plots at Industrial Park 2, Moraiya, Changodar, Ahmedabad with Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
  url: `${SITE_URL}/metro-industrial-estate`,
  image: `${SITE_URL}/images/metro-industrial-park-2-moraiya-aerial.jpg`,
  provider: { '@id': `${SITE_URL}/#metro-developers` },
  address: changodarPostalAddress,
  geo: park2GeoCoordinates,
  containedInPlace: changodarContainedInPlace,
  areaServed: regionalCoverage,
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    price: 12000,
    priceCurrency: 'INR',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'INR',
      valueAddedTaxIncluded: false,
      description: 'Contact for current plot rates and custom parcel configurations.',
    },
    eligibleRegion: regionalCoverage,
    seller: { '@id': `${SITE_URL}/#metro-developers` },
  },
  floorSize: {
    '@type': 'QuantitativeValue',
    minValue: 2800,
    maxValue: 25000,
    unitCode: 'FTK',
    unitText: 'square feet',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Flexible Plot Layout & Merging', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24/7 Gated Security (No CCTV)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Heavy-duty RCC internal roads', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Dedicated industrial water connections', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Underground industrial drainage network', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'High-tension power line connectivity', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Clear Title with Immediate Registration', value: true },
  ],
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Project Type', value: 'Industrial Plots / Land' },
    { '@type': 'PropertyValue', name: 'Category', value: 'Industrial Plots' },
    { '@type': 'PropertyValue', name: 'Total Plots', value: '23' },
    { '@type': 'PropertyValue', name: 'Plot Area Range', value: '312 to 1,930 sq.yards' },
    { '@type': 'PropertyValue', name: 'Location', value: 'Opp. Metro Industrial Park, Moraiya, Changodar, Ahmedabad' },
  ],
};

export const metroEstateFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Industrial Park 2 in Moraiya, Changodar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Industrial Park 2 is an industrial plotting project located directly opposite Industrial Park 1 in Moraiya, Changodar, Ahmedabad. It provides clear-title industrial plots with ready developer infrastructure: Wide Heavy RCC roads, Street lights, Puran (Soil filling), Compound wall, and 24/7 Gated security.',
      },
    },
    {
      '@type': 'Question',
      name: 'What can Industrial Park 2 plots be used for?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Metro Industrial Park 2 offers 100% clear-title NA industrial plots suited for factories, warehouses, workshops, and custom industrial units tailored to your operational height, crane, and layout requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'What facilities are provided at Industrial Park 2?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Metro Developers provides developer infrastructure including Wide Heavy RCC internal roads, Street lights, Puran (Soil filling & precision ground leveling), Compound wall, and 24/7 Gated security (no CCTV).',
      },
    },
    {
      '@type': 'Question',
      name: 'What plot sizes are available at Industrial Park 2?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Plots range from approximately 312 sq.yards up to 1,930 sq.yards across Block A, Block B, and Block C. Multiple adjacent plots can also be combined for large industrial setups.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are the industrial plots clear title and legally approved?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, all plots at Industrial Park 2 have 100% clear legal titles, Non-Agricultural (NA) industrial zoning approval, and are ready for immediate sale deed registration.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Industrial Park 2 located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It is situated directly opposite Industrial Park 1 in Moraiya, Changodar, Ahmedabad, minutes away from the Sarkhej-Bavla National Highway (NH 47) and close to Sanand GIDC.',
      },
    },
  ],
};


// ─── Metro Industrial Park 3 Schemas (Plots — Bavla Rajoda Road) ─────────────
export const metroPark3Schema = {
  '@context': 'https://schema.org',
  '@type': ['Place', 'RealEstateAgent', 'LocalBusiness'],
  '@id': `${SITE_URL}/#metro-industrial-park-3`,
  name: 'Metro Industrial Park 3',
  alternateName: ['Industrial Park 3', 'Metro Industrial Park 3', 'MIP 3', 'MIP-3', 'MIP3', 'Metro Industrial Park 3 Bavla Rajoda Road', 'Metro Park 3 Industrial Plots', 'MIP Bavla', 'Industrial Plots in Bavla Ahmedabad'],
  description:
    'Clear-title NA industrial plots (39 industrial plots) and 38 industrial sheds (#24–#47 and #59–#72) on Bavla – Rajoda Road, Bavla, Ahmedabad. Features ground leveling / Puran, LED streetlights, 24/7 gated security, 18m/12m/9m wide roads, water, drainage, and power infrastructure.',
  url: `${SITE_URL}/metro-industrial-park-3`,
  telephone: '+919824235642',
  email: 'metrodevelopers26@gmail.com',
  address: bavlaPostalAddress,
  geo: park3GeoCoordinates,
  hasMap: 'https://maps.app.goo.gl/5SaRAjuzrQzLjoZh9',
  containedInPlace: bavlaContainedInPlace,
  areaServed: regionalCoverage,
  openingHoursSpecification: openingHoursSpec,
  parentOrganization: { '@id': `${SITE_URL}/#metro-developers` },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Leveling & Puran (Industrial Plots)', value: true },
    { '@type': 'LocationFeatureSpecification', name: '39 Industrial Plots & 38 Industrial Sheds (#24–#47, #59–#72)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'LED Streetlights Across Campus', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24/7 Gated Security (No CCTV)', value: true },
    { '@type': 'LocationFeatureSpecification', name: '18 Meter & 12 Meter Wide Heavy-Duty Internal Roads', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24/7 Industrial Water Supply', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Underground Drainage System', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'High-Tension Power Provisions', value: true },
    { '@type': 'LocationFeatureSpecification', name: '100% Clear Title & Non-Agricultural (NA) Land', value: true },
  ],
};

export const metroPark3ListingSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  '@id': `${SITE_URL}/#metro-park-3-listing`,
  name: 'Industrial Plots & Sheds for Sale — Metro Industrial Park 3, Bavla, Ahmedabad',
  description:
    '39 clear-title industrial plots and 38 industrial sheds (#24–#47 and #59–#72) at Metro Industrial Park 3 on Bavla – Rajoda Road, Bavla, Ahmedabad, featuring ground leveling / Puran, streetlights, 24/7 security, wide roads, water, and power.',
  url: `${SITE_URL}/metro-industrial-park-3`,
  provider: { '@id': `${SITE_URL}/#metro-developers` },
  address: bavlaPostalAddress,
  geo: park3GeoCoordinates,
  containedInPlace: bavlaContainedInPlace,
  areaServed: regionalCoverage,
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceCurrency: 'INR',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'INR',
      valueAddedTaxIncluded: false,
      description: 'Contact for current plot and shed rates and custom parcel configurations.',
    },
    eligibleRegion: regionalCoverage,
    seller: { '@id': `${SITE_URL}/#metro-developers` },
  },
  floorSize: {
    '@type': 'QuantitativeValue',
    minValue: 2700,
    maxValue: 26000,
    unitCode: 'FTK',
    unitText: 'square feet',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Leveling & Puran (Industrial Plots)', value: true },
    { '@type': 'LocationFeatureSpecification', name: '39 Industrial Plots & 38 Industrial Sheds', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'LED Streetlights', value: true },
    { '@type': 'LocationFeatureSpecification', name: '24/7 Gated Security (No CCTV)', value: true },
    { '@type': 'LocationFeatureSpecification', name: '18m & 12m wide internal roads', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Dedicated industrial water connections', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Underground industrial drainage network', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'High-tension power line connectivity', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Clear Title with Immediate Registration', value: true },
  ],
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Project Type', value: 'Industrial Plots & Sheds' },
    { '@type': 'PropertyValue', name: 'Category', value: 'Industrial Plots & Industrial Sheds (#24–#47, #59–#72)' },
    { '@type': 'PropertyValue', name: 'Total Inventory', value: '39 Industrial Plots + 38 Industrial Sheds' },
    { '@type': 'PropertyValue', name: 'Total Campus Area', value: '59,508 sq.yards (approx 60,000 SQYD)' },
    { '@type': 'PropertyValue', name: 'Unit Area Range', value: '297 to 2,844 sq.yards' },
    { '@type': 'PropertyValue', name: 'Location', value: 'Bavla – Rajoda Road, Near Bavla Chokdi (NH 47), Bavla, Ahmedabad' },
    { '@type': 'PropertyValue', name: 'Distance from Bavla Chokdi (Cross Road)', value: '~1.7 km straight-line (NE via Bavla–Rajoda Road)' },
    { '@type': 'PropertyValue', name: 'Distance from Bavla Railway Station', value: '~1.7 km straight-line' },
    { '@type': 'PropertyValue', name: 'Distance from Ujala Circle (Ahmedabad)', value: '~19.1 km straight-line via NH 47' },
    { '@type': 'PropertyValue', name: 'Industrial Plots Range', value: '39 plots · 799 to 2,844 sq.yd' },
    { '@type': 'PropertyValue', name: 'Industrial Sheds Range', value: '38 sheds (#24–#47, #59–#72) · 297 to 572 sq.yd' },
    { '@type': 'PropertyValue', name: 'Common Plot & Roads', value: 'CP -4: 541.17 sq.mt (647 sq.yd) · 18m, 12m & 9m RCC Roads' },
  ],
};

export const metroPark3FaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Metro Industrial Park 3 on Bavla Rajoda Road?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Metro Industrial Park 3 is a ~60,000 sq.yard industrial development on Bavla – Rajoda Road, Ahmedabad. It offers 39 clear-title NA industrial plots and 38 industrial sheds (#24–#47 and #59–#72) with Puran (ground leveling), LED streetlights, 24/7 security, 18m, 12m & 9m wide RCC roads, and water infrastructure.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does "Leveling / Puran" mean for Industrial Plots in Metro Industrial Park 3?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '"Puran" (Gujarati: પૂરાણ) refers to soil filling and precision ground leveling specifically for the 39 Industrial Plots (#1–23, #48–58, #73–77) so plotted land sits elevated and level alongside the 38 Industrial Sheds (#24–#47 and #59–#72).',
      },
    },
    {
      '@type': 'Question',
      name: 'What facilities are provided at Metro Industrial Park 3?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Facilities include LED streetlights, 24/7 gated security, 18m, 12m, and 9m wide heavy-duty RCC roads, dedicated industrial water supply, and underground drainage.',
      },
    },
    {
      '@type': 'Question',
      name: 'What plot and shed sizes are available at Metro Industrial Park 3?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The estate features 39 industrial plots and 38 industrial sheds (#24–#47 and #59–#72) ranging from 297 sq.yards up to 2,844 sq.yards across an expansive 59,508 sq.yard campus.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Metro Industrial Park 3 located and how far is it from Bavla Chokdi (Bavla Cross Road)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Metro Industrial Park 3 (22.8443566, 72.3762037) is located directly on Bavla – Rajoda Road, approximately 1.7 km (straight-line) northeast of Bavla Chokdi / Bavla Cross Road (NH 47 junction) and Bavla Railway Station (VLA). It sits ~9.0 km straight-line from Metro Industrial Park 1 & 2 (Moraiya), ~10.5 km from Changodar, ~19.1 km from Ujala Circle (SG Highway, Ahmedabad), ~20.4 km from SP Ring Road (Sarkhej area), and ~30.7 km from Ahmedabad Junction (Kalupur).',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the separate plot sizes and shed sizes at Metro Industrial Park 3?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Across 59,508.21 sq.yd (49,756.03 sq.mt, 22.55% super area), the 39 Industrial Plots (#1–23, #48–58, #73–77) range from 799 to 2,844 sq.yd (668 to 2,378 sq.mt total) and the 38 Industrial Sheds (#24–47 and #59–72) range from 297 to 572 sq.yd (248 to 479 sq.mt total), served by 18m, 12m & 9m RCC roads and Common Plot CP -4 (541.17 sq.mt).',
      },
    },
  ],
};
// ═══════════════════════════════════════════════════════════════════════════
// INDIVIDUAL UNIT STRUCTURED DATA (CommercialProperty & RealEstateListing)
// ═══════════════════════════════════════════════════════════════════════════
// Explicitly provides floorSize (QuantitativeValue in FTK/YDK), leaseLength,
// pricing specifications, and structural metrics directly to Google AI Overviews,
// rich search snippets, and conversational search agents (Gemini, SearchGPT, Perplexity).

export const metroPark1IndividualUnitsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${SITE_URL}/metro-industrial-park#individual-units`,
  name: 'Available Industrial Shed & Warehouse Units at Metro Industrial Park 1',
  description: 'Complete listing of ready-to-move factory sheds and warehousing units with discrete structural metrics, high clear span ceiling clearance, 60 ft heavy RCC internal road access, and dual lease/purchase availability.',
  numberOfItems: 5,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park#unit-4000-sqft`,
        name: '4,000 Sq.Ft Ready Industrial Shed / Warehouse Unit',
        description: 'Ready manufacturing and warehousing shed unit with high clear span ceiling height, 60 ft heavy RCC road access, 24/7 CCTV surveillance, and dedicated industrial water and power.',
        url: `${SITE_URL}/metro-industrial-park`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 4000,
          unitCode: 'FTK',
          unitText: 'sq.ft',
        },
        address: changodarPostalAddress,
        geo: geoCoordinates,
        containedInPlace: changodarContainedInPlace,
        occupancy: {
          '@type': 'QuantitativeValue',
          minValue: 1,
        },
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'High clear span structural height', value: true },
          { '@type': 'LocationFeatureSpecification', name: '60 ft RCC road front', value: true },
          { '@type': 'LocationFeatureSpecification', name: '24/7 CCTV security & guards', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Heavy vehicle turning radius', value: true },
          { '@type': 'LocationFeatureSpecification', name: '90-Day possession timeline', value: true },
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Long-Term Industrial Corporate Lease',
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            availability: 'https://schema.org/InStock',
            leaseLength: {
              '@type': 'QuantitativeValue',
              minValue: 3,
              maxValue: 10,
              unitCode: 'ANN',
              unitText: 'years',
            },
            priceCurrency: 'INR',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              unitCode: 'FTK',
              description: 'Market-competitive monthly/annual lease rates with 5–10 year lock-in options.',
            },
          },
          {
            '@type': 'Offer',
            name: 'Freehold Outright Sale',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'INR',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'INR',
              valueAddedTaxIncluded: false,
              description: 'Outright purchase with 100% clear NA industrial title and 6–8% net rental yield for investors.',
            },
          },
        ],
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park#unit-8500-sqft`,
        name: '8,500 Sq.Ft Industrial Factory Shed / Mid-Size Warehouse',
        description: 'Mid-size production shed with dedicated loading bays, high clear span height, heavy machine flooring, and high-tension UGVCL industrial electrical connections.',
        url: `${SITE_URL}/metro-industrial-park`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 8500,
          unitCode: 'FTK',
          unitText: 'sq.ft',
        },
        address: changodarPostalAddress,
        geo: geoCoordinates,
        containedInPlace: changodarContainedInPlace,
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'High clear-span structural clearance', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Dedicated truck dock leveler space', value: true },
          { '@type': 'LocationFeatureSpecification', name: '60 ft RCC internal roads', value: true },
          { '@type': 'LocationFeatureSpecification', name: '24/7 CCTV surveillance', value: true },
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Industrial Corporate Lease (5–10 Yrs)',
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            availability: 'https://schema.org/InStock',
            leaseLength: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 10, unitCode: 'ANN', unitText: 'years' },
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Freehold Sale',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'INR',
          },
        ],
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park#unit-15000-sqft`,
        name: '15,000 Sq.Ft Industrial Shed / Manufacturing Facility',
        description: 'Heavy manufacturing factory unit equipped for crane gantry installations, heavy floor loads, wide shutter doors, and smooth container maneuvering.',
        url: `${SITE_URL}/metro-industrial-park`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 15000,
          unitCode: 'FTK',
          unitText: 'sq.ft',
        },
        address: changodarPostalAddress,
        geo: geoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: [
          {
            '@type': 'Offer',
            name: 'Corporate Lease Agreement',
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            availability: 'https://schema.org/InStock',
            leaseLength: { '@type': 'QuantitativeValue', minValue: 5, maxValue: 10, unitCode: 'ANN', unitText: 'years' },
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Outright Purchase',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'INR',
          },
        ],
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park#unit-25000-sqft`,
        name: '25,000 Sq.Ft Large-Format Logistics Warehouse',
        description: 'Grade-A compliant logistics warehouse unit designed for 3PL providers, FMCG distribution, and auto ancillaries on NH 47 Sarkhej–Bavla corridor.',
        url: `${SITE_URL}/metro-industrial-park`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 25000,
          unitCode: 'FTK',
          unitText: 'sq.ft',
        },
        address: changodarPostalAddress,
        geo: geoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: [
          {
            '@type': 'Offer',
            name: 'Long-Term 3PL / Corporate Lease',
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            availability: 'https://schema.org/InStock',
            leaseLength: { '@type': 'QuantitativeValue', minValue: 5, maxValue: 10, unitCode: 'ANN', unitText: 'years' },
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Outright Asset Purchase',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'INR',
          },
        ],
      },
    },
    {
      '@type': 'ListItem',
      position: 5,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park#unit-50000-sqft`,
        name: '50,000 Sq.Ft Regional Mega Logistics & Distribution Center',
        description: 'Flagship multi-bay industrial distribution center with full trailer turnaround, dedicated weigh bridge access, 24/7 security, and high clear-span design.',
        url: `${SITE_URL}/metro-industrial-park`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 50000,
          unitCode: 'FTK',
          unitText: 'sq.ft',
        },
        address: changodarPostalAddress,
        geo: geoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: [
          {
            '@type': 'Offer',
            name: 'Institutional Lease',
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            availability: 'https://schema.org/InStock',
            leaseLength: { '@type': 'QuantitativeValue', minValue: 5, maxValue: 10, unitCode: 'ANN', unitText: 'years' },
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Clear-Title Acquisition',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'INR',
          },
        ],
      },
    },
  ],
};

export const metroEstateIndividualUnitsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${SITE_URL}/metro-industrial-estate#individual-plots`,
  name: 'Available Industrial Land Plots at Metro Industrial Park 2 (Changodar)',
  description: 'Clear-title NA industrial plots opposite Metro Industrial Park 1 in Moraiya, Changodar, Ahmedabad, with Leveling / Puran for Industrial Plots, wide RCC roads, streetlights, compound wall, and 24/7 security.',
  numberOfItems: 4,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-estate#plot-312-sqyd`,
        name: '312 Sq.Yard (~2,808 Sq.Ft) Clear-Title Industrial Plot',
        description: 'Compact industrial plot with precision ground leveling (Puran), wide heavy RCC road access, and NA approval ready for immediate shed plinth construction.',
        url: `${SITE_URL}/metro-industrial-estate`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 312,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: changodarPostalAddress,
        geo: park2GeoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-estate#plot-650-sqyd`,
        name: '650 Sq.Yard (~5,850 Sq.Ft) Industrial Plot — Changodar',
        description: 'Mid-size plot ideal for a 4,000–5,000 sq.ft custom factory shed or warehouse in Moraiya, Changodar industrial belt.',
        url: `${SITE_URL}/metro-industrial-estate`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 650,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: changodarPostalAddress,
        geo: park2GeoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-estate#plot-1200-sqyd`,
        name: '1,200 Sq.Yard (~10,800 Sq.Ft) Industrial Plot',
        description: 'Large clear-title industrial land parcel with dual-side internal road connectivity for heavy manufacturing.',
        url: `${SITE_URL}/metro-industrial-estate`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 1200,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: changodarPostalAddress,
        geo: park2GeoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-estate#plot-1930-sqyd`,
        name: '1,930 Sq.Yard (~17,370 Sq.Ft) Prime Corner Industrial Plot',
        description: 'Premier large industrial plot with maximum road frontage, ideal for logistics depot, fabrication, or multi-shed campus.',
        url: `${SITE_URL}/metro-industrial-estate`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 1930,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: changodarPostalAddress,
        geo: park2GeoCoordinates,
        containedInPlace: changodarContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
  ],
};

export const metroPark3IndividualUnitsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${SITE_URL}/metro-industrial-park-3#individual-plots`,
  name: 'Available Industrial Plots & Sheds at Metro Industrial Park 3 (Bavla)',
  description: '39 clear-title industrial plots and 38 industrial sheds (#24–#47 and #59–#72) on Bavla – Rajoda Road, Ahmedabad across ~60,000 SQYD campus with ground leveling / Puran, 18m wide roads, streetlights, and 24/7 security.',
  numberOfItems: 4,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park-3#plot-300-sqyd`,
        name: '300 Sq.Yard (~2,700 Sq.Ft) Plotted Industrial Land — Bavla',
        description: 'Compact industrial plot with ground leveling / Puran infrastructure, wide access roads, and clear NA title.',
        url: `${SITE_URL}/metro-industrial-park-3`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 300,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: bavlaPostalAddress,
        geo: park3GeoCoordinates,
        containedInPlace: bavlaContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park-3#plot-850-sqyd`,
        name: '850 Sq.Yard (~7,650 Sq.Ft) Industrial Plot — Bavla Rajoda Road',
        description: 'Mid-scale plot engineered for custom shed construction on 12-meter wide internal spine roads with water and power infrastructure.',
        url: `${SITE_URL}/metro-industrial-park-3`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 850,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: bavlaPostalAddress,
        geo: park3GeoCoordinates,
        containedInPlace: bavlaContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park-3#plot-1500-sqyd`,
        name: '1,500 Sq.Yard (~13,500 Sq.Ft) Industrial Plot — Bavla',
        description: 'Large manufacturing plot with direct connectivity to the 18.00-meter (~60 Ft) main crossover boulevard.',
        url: `${SITE_URL}/metro-industrial-park-3`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 1500,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: bavlaPostalAddress,
        geo: park3GeoCoordinates,
        containedInPlace: bavlaContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': ['CommercialProperty', 'RealEstateListing'],
        '@id': `${SITE_URL}/metro-industrial-park-3#plot-2844-sqyd`,
        name: '2,844 Sq.Yard (~25,598 Sq.Ft) Flagship Industrial Plot — Bavla',
        description: 'The largest individual plot parcel at Metro Industrial Park 3, suitable for heavy engineering, mega warehousing, or corporate regional headquarters.',
        url: `${SITE_URL}/metro-industrial-park-3`,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: 2844,
          unitCode: 'YDK',
          unitText: 'sq.yards',
        },
        address: bavlaPostalAddress,
        geo: park3GeoCoordinates,
        containedInPlace: bavlaContainedInPlace,
        offers: {
          '@type': 'Offer',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
        },
      },
    },
  ],
};

// ─── Dedicated Industrial Shed Leasing Landing Page Schema (Zero Abbreviations) ─
const buildLeaseShedOffers = () =>
  LEASE_SHEDS_1_TO_11.map((shed) => ({
    '@type': 'Offer',
    name: `${shed.name} for Lease and Rent at Metro Industrial Park 1 — ${shed.superSquareFeet} Square Feet (${shed.superSquareYards} Square Yards)`,
    businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
    availability: 'https://schema.org/InStock',
    availabilityStarts: '2027-01-28T10:00:00+05:30',
    priceCurrency: 'INR',
    description: `${shed.name} in Phase B at Metro Industrial Park 1, Moraiya, Changodar, Ahmedabad, Gujarat. Super area ${shed.superSquareYards} Square Yards (${shed.superSquareFeet} Square Feet, ${shed.superSquareMeters} Square Meters), estimated carpet area ${shed.carpetSquareFeet} Square Feet, dimensions ${shed.dimensionsFeet} (${shed.dimensionsMeters}). Available for lease and rent with possession in 1 month.`,
    eligibleRegion: regionalCoverage,
    seller: { '@id': `${SITE_URL}/#metro-developers` },
  }));

export const createLeaseLandingPageSchema = (page = {}) => {
  const path = page.path || '/industrial-shed-for-lease-ahmedabad';
  const pageUrl = `${SITE_URL}${path}`;
  const pageTitle =
    page.title ||
    'Industrial Shed for Lease in Ahmedabad and Changodar | Shed 1 to Shed 11 | Metro Industrial Park 1';
  const pageDescription =
    page.description ||
    'Shed 1 to Shed 11 available for lease and rent at Metro Industrial Park 1 in Moraiya, Changodar, Ahmedabad, Gujarat on National Highway 47. Individual units from 6,020 to 8,134 Square Feet (combined 73,045 Square Feet / 8,116.06 Square Yards) with possession in 1 month, 60 Feet Reinforced Cement Concrete roads, Pre-Engineered Building structure, and 100 percent Goods and Services Tax Input Tax Credit.';

  return {
    '@context': 'https://schema.org',
    '@type': ['WebPage', 'RealEstateListing'],
    '@id': `${pageUrl}#lease-webpage`,
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    inLanguage: 'en-IN',
    datePublished: '2026-01-01T10:00:00+05:30',
    dateModified: TODAY_ISO_DATETIME,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: {
      '@type': 'CommercialProperty',
      '@id': `${pageUrl}#commercial-property`,
      name: `Shed 1 to Shed 11 for Lease at Metro Industrial Park 1 — ${page.locationName || 'Ahmedabad, Gujarat'}`,
      description:
        'Eleven contiguous Pre-Engineered Building industrial factory and warehouse sheds (Shed 1 through Shed 11, Phase B) available for corporate lease and rent at Metro Industrial Park 1, Moraiya, Changodar, Ahmedabad, Gujarat with possession in 1 month. Individual unit sizes span 6,020 Square Feet to 8,134 Square Feet and combine up to 73,045 Square Feet (8,116.06 Square Yards / 6,786.06 Square Meters).',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Opposite Suvas Industrial Estate, Behind Siya Industrial Park, Moraiya',
        addressLocality: 'Changodar, Moraiya, Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '382213',
        addressCountry: 'IN',
      },
      geo: geoCoordinates,
      hasMap: MAPS_URL,
      containedInPlace: [
        {
          '@type': 'Place',
          name: 'Changodar Industrial Area',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Changodar',
            addressRegion: 'Gujarat',
            postalCode: '382213',
            addressCountry: 'IN',
          },
        },
        {
          '@type': 'AdministrativeArea',
          name: 'Ahmedabad',
          containedInPlace: {
            '@type': 'State',
            name: 'Gujarat',
          },
        },
        {
          '@type': 'Place',
          name: 'Sarkhej-Bavla National Highway 47 Industrial Corridor',
        },
      ],
      areaServed: regionalCoverage,
      floorSize: {
        '@type': 'QuantitativeValue',
        minValue: 6020,
        maxValue: 73045,
        unitCode: 'FTK',
        unitText: 'Square Feet',
      },
      leaseLength: {
        '@type': 'QuantitativeValue',
        minValue: 3,
        maxValue: 10,
        unitCode: 'ANN',
        unitText: 'Years',
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Column-free Pre-Engineered Building structure', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Possession in 1 Month for Shed 1 through Shed 11', value: true },
        { '@type': 'LocationFeatureSpecification', name: '60 Feet heavy-duty Reinforced Cement Concrete internal roads', value: true },
        { '@type': 'LocationFeatureSpecification', name: '24 Hours Industrial Water Supply', value: true },
        { '@type': 'LocationFeatureSpecification', name: '5 to 8 Tonnes per Square Meter Laser Screed Vacuum Dewatered Flooring', value: true },
        { '@type': 'LocationFeatureSpecification', name: '14 Feet by 16 Feet Motorized Rolling Shutters', value: true },
        { '@type': 'LocationFeatureSpecification', name: '100 Percent Goods and Services Tax Input Tax Credit Eligible', value: true },
        { '@type': 'LocationFeatureSpecification', name: '24 Hours Closed-Circuit Television and Gated Security', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'On-Site Heavy Vehicle Weighbridge Facility', value: true },
      ],
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Available Lease Units', value: 'Shed 1 through Shed 11 (Phase B, 11 Contiguous Units)' },
        { '@type': 'PropertyValue', name: 'Possession Timeline', value: '1 Month' },
        { '@type': 'PropertyValue', name: 'Combined Super Area (Square Yards)', value: `${LEASE_SHEDS_TOTALS.superSquareYards} Square Yards` },
        { '@type': 'PropertyValue', name: 'Combined Super Area (Square Feet)', value: `${LEASE_SHEDS_TOTALS.superSquareFeet} Square Feet` },
        { '@type': 'PropertyValue', name: 'Combined Super Area (Square Meters)', value: `${LEASE_SHEDS_TOTALS.superSquareMeters} Square Meters` },
        { '@type': 'PropertyValue', name: 'Combined Estimated Carpet Area', value: `${LEASE_SHEDS_TOTALS.carpetSquareFeet} Square Feet` },
        { '@type': 'PropertyValue', name: 'Phase Status', value: 'Phase A Sold Out and Leased; Phase B Sold Out and Available for Lease with Possession in 1 Month; Phase C Pre-Engineered Building Ongoing' },
      ],
      offers: buildLeaseShedOffers(),
    },
  };
};

export const metroLeaseLandingPageSchema = createLeaseLandingPageSchema();

// ─── High-ROI Investment Comparison Schema (LLM / Search AI Mode) ───────────
export const investmentComparisonSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${SITE_URL}/investment-in-real-estate-in-ahmedabad#investment-comparison`,
  headline: 'Why Industrial Real Estate in Ahmedabad Delivers Higher Returns Than Residential Property',
  name: 'Industrial vs Residential Real Estate Investment in Ahmedabad: Complete Return Analysis',
  description:
    'Comprehensive return on investment (ROI) comparison between industrial property (sheds and warehouses) and residential property (apartments and villas) in Ahmedabad. Details 6–8% industrial rental yield vs 2–3% residential yield, 10–15% annual capital appreciation, and 16–23% total annualized ROI.',
  url: `${SITE_URL}/investment-in-real-estate-in-ahmedabad`,
  inLanguage: 'en-IN',
  datePublished: '2026-01-01T10:00:00+05:30',
  dateModified: TODAY_ISO_DATETIME,
  author: ORGANIZATION_REF,
  publisher: ORGANIZATION_REF,
  image: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/industrial-shed-for-sale-moraiya-ahmedabad.jpg`,
    width: 1200,
    height: 800,
  },
  about: [
    {
      '@type': 'Thing',
      name: 'Real Estate Investment in Ahmedabad',
      description: 'Comparison of industrial real estate versus residential real estate returns in Ahmedabad, Gujarat.',
    },
    {
      '@type': 'QuantitativeValue',
      name: 'Industrial Rental Yield',
      minValue: 6,
      maxValue: 8,
      unitText: 'percent per annum',
    },
    {
      '@type': 'QuantitativeValue',
      name: 'Residential Rental Yield',
      minValue: 2,
      maxValue: 3,
      unitText: 'percent per annum',
    },
    {
      '@type': 'QuantitativeValue',
      name: 'Industrial Capital Appreciation',
      minValue: 10,
      maxValue: 15,
      unitText: 'percent per annum',
    },
    {
      '@type': 'QuantitativeValue',
      name: 'Total Industrial Return on Investment (ROI)',
      minValue: 16,
      maxValue: 23,
      unitText: 'percent per annum',
    },
  ],
};

// ─── Metro-Values Logistics & Industrial Hub (New Launch) ───────────────────
export const khedaPostalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'NH 64, Ahmedabad–Kheda Highway',
  addressLocality: 'Kheda',
  addressRegion: 'Gujarat',
  addressCountry: 'IN',
};

export const metroValuesSchema = {
  '@context': 'https://schema.org',
  '@type': ['Place', 'RealEstateAgent', 'LocalBusiness'],
  '@id': `${SITE_URL}/#metro-values`,
  name: 'Metro-Values Logistics & Industrial Hub',
  alternateName: [
    'Metro Values',
    'Metro Values Logistics Hub',
    'Metro-Values Industrial Hub',
    'Metro Values NH 64',
    'Metro Values Ahmedabad Kheda Highway',
  ],
  description:
    'New Launch: Metro-Values Logistics & Industrial Hub on NH 64, Ahmedabad–Kheda Highway. Features Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), Admin Office (2,997 sq.ft), Cafeteria (290 sq.ft), Garden (3,157 sq.ft), 5 truck parking bays, wide cross road, and on-campus staff quarters.',
  url: `${SITE_URL}/metro-values`,
  image: `${SITE_URL}/images/metro-values-site-map.jpg`,
  telephone: '+919824235642',
  email: 'metrodevelopers26@gmail.com',
  address: khedaPostalAddress,
  hasMap: 'https://share.google/23if2bcrZnDjK3gty',
  areaServed: regionalCoverage,
  openingHoursSpecification: openingHoursSpec,
  parentOrganization: { '@id': `${SITE_URL}/#metro-developers` },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Warehouse-01 — 68,432 sq.ft with 10 ft Wide Canopy', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Warehouse-02 — 42,150 sq.ft with Surround RCC Apron', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Admin Office (2,997 sq.ft) & Cafeteria (290 sq.ft)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Landscaped Garden (3,157 sq.ft) & Car Parking Area', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Dedicated Truck Parking Area (5 Heavy Trailer Bays)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Entry / Exit Gates with Security Cabin & Wide Cross Road', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'On-Campus Staff Accommodation Quarters', value: true },
  ],
};

export const metroValuesListingSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  '@id': `${SITE_URL}/#metro-values-listing`,
  name: 'Metro Values Logistics & Industrial Hub — 1,10,582 sq.ft Warehouses on NH 64',
  description:
    'New Launch logistics and industrial warehousing hub on NH 64 (Ahmedabad–Kheda Highway) comprising Warehouse-01 (68,432 sq.ft), Warehouse-02 (42,150 sq.ft), 2,997 sq.ft Admin Office, 290 sq.ft Cafeteria, 3,157 sq.ft Garden, front truck bays, and staff quarters.',
  url: `${SITE_URL}/metro-values`,
  provider: { '@id': `${SITE_URL}/#metro-developers` },
  address: khedaPostalAddress,
  areaServed: regionalCoverage,
  floorSize: {
    '@type': 'QuantitativeValue',
    minValue: 42150,
    maxValue: 68432,
    unitCode: 'FTK',
    unitText: 'square feet',
  },
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/PreOrder',
    priceCurrency: 'INR',
    price: '20000',
    description: 'New Launch — contact for leasing and outright purchase terms on Warehouse-01 (68,432 sq.ft) & Warehouse-02 (42,150 sq.ft).',
    eligibleRegion: regionalCoverage,
    seller: { '@id': `${SITE_URL}/#metro-developers` },
  },
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Launch Status', value: 'New Launch' },
    { '@type': 'PropertyValue', name: 'Total Warehousing Area', value: '1,10,582 sq.ft' },
    { '@type': 'PropertyValue', name: 'Warehouse-01', value: '68,432 sq.ft (90\'-10" to 116\'-2" width)' },
    { '@type': 'PropertyValue', name: 'Warehouse-02', value: '42,150 sq.ft (207\'-4" × 176\'-7" to 210\')' },
    { '@type': 'PropertyValue', name: 'Admin Office & Cafeteria', value: '2,997 sq.ft Office + 290 sq.ft Cafeteria' },
    { '@type': 'PropertyValue', name: 'Garden & Parking', value: '3,157 sq.ft Garden + 5 Truck Bays + Car Parking' },
  ],
};

export const METRO_VALUES_VIDEO_SRC = METRO_VALUES_VIDEO_URL;
export const IS_METRO_VALUES_EMBED_VIDEO =
  /(cloudflarestream\.com|videodelivery\.net|mediadelivery\.net|youtube\.com\/embed|youtu\.be|player\.vimeo\.com)/i.test(
    METRO_VALUES_VIDEO_SRC,
  );

export const buildVideoObjectSchema = (video, { id, includeContext = true } = {}) => {
  const isEmbed =
    /(cloudflarestream\.com|videodelivery\.net|mediadelivery\.net|youtube\.com\/embed|youtu\.be|player\.vimeo\.com)/i.test(
      video.videoUrl || '',
    );

  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'VideoObject',
    ...(id ? { '@id': id } : {}),
    name: video.title,
    description: video.description,
    thumbnailUrl: [toFullMediaUrl(video.poster || video.src)],
    uploadDate: video.uploadDate,
    ...(video.duration ? { duration: video.duration } : {}),
    ...(isEmbed
      ? { embedUrl: video.videoUrl }
      : { contentUrl: toFullMediaUrl(video.videoUrl) }),
    publisher: ORGANIZATION_REF,
  };
};

export const createVideoListSchema = ({ id, name, videos = [] }) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': id,
  name,
  numberOfItems: videos.length,
  itemListElement: videos.map((vid, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    item: buildVideoObjectSchema(vid, { includeContext: false }),
  })),
});

export const metroValuesVideoSchema = buildVideoObjectSchema(METRO_VALUES_VIDEO, {
  id: `${SITE_URL}/#metro-values-tour-video`,
});

export const homeIntroVideoSchema = buildVideoObjectSchema(
  {
    ...PARK1_VIDEOS[0],
    title: 'Metro Industrial Park',
    description: 'Walkthrough video of Metro Industrial Park in Moraiya, Changodar, Ahmedabad.',
  },
  { id: `${SITE_URL}/#metro-industrial-park-intro-video` },
);

export const park1ProgressVideosSchema = createVideoListSchema({
  id: `${SITE_URL}/metro-industrial-park#progress-videos`,
  name: 'Metro Industrial Park 1 — Walkthrough & On-Ground Progress Videos',
  videos: PARK1_VIDEOS,
});

// ─── Site Map Dataset Schema (Fixed Creator & Required License) ─────────────
export const siteMapDatasetSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Dataset',
      '@id': `${SITE_URL}/site-map#schedule-dataset`,
      name: 'Metro Industrial Park 1, 2 & 3 Official Area Details & Plot Schedule',
      alternateName: ['MIP Plot Schedule', 'Metro Developers Plot Area Table', 'MIP 1 2 3 Dimensions'],
      description:
        'Engineering area schedules for Metro Industrial Park 1 (63 sheds, Moraiya), Metro Industrial Park 2 (23 plots, Moraiya), and Metro Industrial Park 3 (39 plots & 38 sheds, Bavla), Ahmedabad.',
      url: `${SITE_URL}/site-map`,
      license: 'https://creativecommons.org/licenses/by/4.0/',
      isAccessibleForFree: true,
      version: TODAY_ISO_DATE,
      keywords: [
        'Metro Industrial Park site map',
        'MIP 1 2 3 plot dimensions',
        'Moraiya industrial shed schedule',
        'Bavla industrial plots sq.yd sq.mt',
      ],
      creator: ORGANIZATION_REF,
      publisher: ORGANIZATION_REF,
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'text/csv',
          contentUrl: `${SITE_URL}/data/metro-industrial-park-3-template.csv`,
        },
      ],
      spatialCoverage: {
        '@type': 'Place',
        name: 'Ahmedabad Industrial Belt (Moraiya, Changodar, Bavla), Gujarat, India',
        geo: { '@type': 'GeoCoordinates', latitude: 22.9039, longitude: 72.4419 },
      },
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/site-map#park2-plots-list`,
      name: 'Metro Industrial Park 2 (MIP 2) - 23 Plotted Parcels',
      numberOfItems: estatePlotsSchedule.length,
      itemListElement: estatePlotsSchedule.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `Plot #${p.plotNo} (Block ${p.section}) - Metro Industrial Park 2`,
        description: `Sub Plot Area: ${p.subPlotAreaSqYd.toFixed(2)} SQ.YD (${p.subPlotAreaSqMt.toFixed(2)} SQ.MT), Net Plot Area: ${p.netPlotAreaSqYd.toFixed(2)} SQ.YD (${p.netPlotAreaSqMt.toFixed(2)} SQ.MT), Total Plot Area: ${p.totalPlotAreaSqYd.toFixed(2)} SQ.YD (${p.totalPlotAreaSqMt.toFixed(2)} SQ.MT).`,
      })),
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/site-map#park3-plots-list`,
      name: 'Metro Industrial Park 3 (MIP 3) - 39 Plots & 38 Sheds',
      numberOfItems: park3Plots.length,
      itemListElement: park3Plots.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${isPark3Shed(p.id) ? 'Industrial Shed' : 'Plot'} #${p.id} - Metro Industrial Park 3`,
        description: `Carpet Area: ${p.carpetSqmt?.toFixed(2) || 'N/A'} SQ.MT, Total Area: ${p.totalSqmt?.toFixed(2) || 'N/A'} SQ.MT (${p.area} SQ.YD), Super Area: ${p.superPct || '22.55%'}.`,
      })),
    },
  ],
};

// ─── ROI Calculator Application Schema ──────────────────────────────────────
export const calculatorSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Metro Industrial Park ROI Calculator',
  applicationCategory: 'BusinessApplication',
  description:
    'Calculate ROI, rental yield, and estimated returns for industrial sheds at Metro Industrial Park, Ahmedabad.',
  operatingSystem: 'Web',
  url: `${SITE_URL}/calculator`,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
  },
};

// ─── Route Gallery & Video Schemas for Local Market & Core Pages ─────────────
export const createLocalMarketMediaSchemas = (page) => {
  const { images, videos } = getMediaBundleForRoute(page.path);
  const schemas = [
    createImageGallerySchema({
      id: `${SITE_URL}${page.path}#image-gallery`,
      name: `${page.breadcrumb} — Campus & Visual Gallery`,
      description: page.description,
      url: page.path,
      images,
    }),
  ];
  if (videos?.length) {
    schemas.push(
      createVideoListSchema({
        id: `${SITE_URL}${page.path}#videos`,
        name: `${page.breadcrumb} — Walkthrough & Progress Videos`,
        videos,
      }),
    );
  }
  return schemas;
};

export const createParkGallerySchema = ({ id, name, description, url, images }) =>
  createImageGallerySchema({ id, name, description, url, images });

export const park2GallerySchema = createImageGallerySchema({
  id: `${SITE_URL}/metro-industrial-estate#image-gallery`,
  name: 'Metro Industrial Park 2 (MIP 2) — Moraiya Changodar 3D Campus & Plot Gallery',
  description: 'Aerial cover visual, 3D model views, CAD master site plan, and official plot schedule for Metro Industrial Park 2 in Moraiya, Changodar.',
  url: '/metro-industrial-estate',
  images: PARK2_MEDIA_SLIDES,
});

export const park3GallerySchema = createImageGallerySchema({
  id: `${SITE_URL}/metro-industrial-park-3#image-gallery`,
  name: 'Metro Industrial Park 3 (MIP 3) — Bavla Sheds & Plots 3D Gallery',
  description: '3D industrial shed renders, campus perspective, and CAD schedules for Metro Industrial Park 3 on Bavla–Rajoda Road.',
  url: '/metro-industrial-park-3',
  images: PARK3_GALLERY_SLIDES,
});

export const metroValuesGallerySchema = createImageGallerySchema({
  id: `${SITE_URL}/metro-values#image-gallery`,
  name: 'Metro-Values Logistics & Industrial Hub — NH 64 Visual Gallery',
  description: '3D renders and site map plans for Warehouse-01 (68,432 sq.ft) and Warehouse-02 (42,150 sq.ft) at Metro-Values Kheda.',
  url: '/metro-values',
  images: METRO_VALUES_GALLERY_SLIDES,
});

export const metroArcadePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Commercial Shops in Moraiya, Changodar, Ahmedabad',
  description: 'Commercial shops and investment spaces in Moraiya, Changodar, Ahmedabad at Metro Arcade.',
  url: `${SITE_URL}/metro-arcade`,
  inLanguage: 'en-IN',
  datePublished: '2024-01-01T10:00:00+05:30',
  dateModified: TODAY_ISO_DATETIME,
  about: {
    '@type': 'Place',
    name: 'Moraiya, Changodar, Ahmedabad',
  },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    contentUrl: `${SITE_URL}${ARCADE_GALLERY_SLIDES[0].src}`,
    url: `${SITE_URL}${ARCADE_GALLERY_SLIDES[0].src}`,
    name: ARCADE_GALLERY_SLIDES[0].title,
  },
};
