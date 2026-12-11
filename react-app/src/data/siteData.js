import heroBurj from '../assets/hero-burj.webp';
import heroSkyline from '../assets/hero-skyline.webp';
import heroDesert from '../assets/hero-desert.webp';
import heroMosque from '../assets/hero-mosque.webp';
import freelanceImg from '../assets/freelance-visa-2-year.webp';
import businessImg from '../assets/new-business-setup.webp';
import ejariImg from '../assets/office-ejari.webp';
import familyImg from '../assets/family-residence.webp';
import sponsorImg from '../assets/local-sponsor.webp';
import typingImg from '../assets/typing-services.webp';

export const WA = '971505962361';
export const waLink = (text) =>
  text ? `https://wa.me/${WA}?text=${encodeURIComponent(text)}` : `https://wa.me/${WA}`;
export const PHONE_DISPLAY = '+971 50 596 2361';
export const EMAIL = 'Shanawargondal53@gmail.com';
export const ADDRESS = 'Al Muteena, Deira, Dubai, UAE';
export const FACEBOOK = 'https://www.facebook.com/fsbusinesshub';
export const INSTAGRAM = 'https://www.instagram.com/fsbusinesshub';

export const heroSlides = [
  {
    label: 'Business Setup',
    bg: heroBurj,
    title: 'Start Your Dubai Business with 100% Ownership',
    text: 'Mainland and free zone company formation, trade license, Ejari and bank account setup. We handle the paperwork, you run the business.',
    wa: 'Hello, I want to set up a business in Dubai.',
  },
  {
    label: 'Freelance Permit',
    bg: heroSkyline,
    title: 'Freelance Permit, Sorted in Days',
    text: '2 years freelance permit with residency, medical, Emirates ID and stamping, everything in one package.',
    wa: 'Hello, I want details about the Freelance Permit.',
  },
  {
    label: 'Family Visa',
    bg: heroDesert,
    title: 'Bring Your Family to the UAE',
    text: 'Family residence permits, renewals and newborn baby permits, processed fast and handled end to end.',
    wa: 'Hello, I want details about the Family Residence Permit.',
  },
];

export const flags = [
  ['pl', 'Poland'], ['ug', 'Uganda'], ['us', 'USA'], ['in', 'India'],
  ['et', 'Ethiopia'], ['ph', 'Philippines'], ['gh', 'Ghana'], ['za', 'South Africa'],
];

export const services = [
  {
    badge: 'SPECIAL OFFER', icon: 'fas fa-star', badgeStyle: undefined, iconStyle: undefined,
    titleA: '2 Years', titleB: 'Freelance Permit',
    desc: 'Secure your residency in the UAE quickly and easily. Everything you need to work legally as a freelancer is included in one comprehensive package.',
    wa: "I'm interested in the 2 Years Freelance Permit",
    img: freelanceImg, imgAlt: 'Emirates ID Card', imgW: 900, imgH: 659,
    listTitle: 'Package Includes:',
    features: ['E-Permit Processing', 'Change Status', 'Medical Examination', 'Emirates ID Typing', 'Permit Stamping'],
  },
  {
    badge: 'CORPORATE', icon: 'fas fa-briefcase',
    badgeStyle: { background: '#e6f7ec', color: '#00b894' }, iconStyle: { color: '#00b894' },
    titleA: 'New', titleB: 'Business Setup',
    desc: 'Complete company formation services in Mainland and Freezones. Start your entrepreneurial journey in the UAE without the hassle.',
    wa: "I'm interested in Business Setup",
    img: businessImg, imgAlt: 'New Business Setup', imgW: 800, imgH: 419,
    listTitle: 'Package Includes:',
    features: ['Trade License', 'Office Ejari Assistance', '1 Permit Allocation', 'PRO Support', 'Bank Account Setup'],
  },
  {
    badge: 'REAL ESTATE', icon: 'fas fa-building',
    badgeStyle: { background: '#fdf5e6', color: '#d35400' }, iconStyle: { color: '#d35400' },
    titleA: 'Office', titleB: 'Ejari',
    desc: 'Assistance with Ejari registration and office space solutions for your trade license. Fast, compliant, and tailored to your business scale.',
    wa: "I'm interested in Office Ejari",
    img: ejariImg, imgAlt: 'Office Ejari', imgW: 800, imgH: 450,
    listTitle: 'Services Include:',
    features: ['Business Centre Ejari', 'Separate Office Ejari', 'Shop Ejari', 'Labour Camp Ejari', 'Warehouse Ejari'],
  },
  {
    badge: 'FAMILY', icon: 'fas fa-users',
    badgeStyle: { background: '#e8f4fa', color: '#1a5276' }, iconStyle: { color: '#1a5276' },
    titleA: 'Family', titleB: 'Residence Permit',
    desc: 'Comprehensive permit services for your family. Bring your loved ones to the UAE with our fast and reliable processing.',
    wa: "I'm interested in Family Residence Permit",
    img: familyImg, imgAlt: 'Family Residence Permit', imgW: 800, imgH: 534,
    listTitle: 'Services Include:',
    features: ['Permit Renewal', 'Wife & Kids Permit', 'Mother Sponsor', 'Visit Permit Services', 'New Born Baby Permit'],
  },
  {
    badge: 'SPONSORSHIP', icon: 'fas fa-handshake',
    badgeStyle: { background: '#fdf5e6', color: '#d35400' }, iconStyle: { color: '#d35400' },
    titleA: 'Local', titleB: 'Sponsor in Dubai',
    desc: 'Reliable corporate and individual local sponsorship services for your mainland business setup in Dubai. We ensure 100% operational control for you.',
    wa: "I'm interested in Local Sponsor",
    img: sponsorImg, imgAlt: 'Local Sponsor in Dubai', imgW: 800, imgH: 533,
    listTitle: 'Services Include:',
    features: ['Corporate Sponsorship', 'Individual Sponsorship', 'Local Service Agent', '100% Financial Control', 'Transparent Agreements'],
  },
  {
    badge: 'TYPING', icon: 'fas fa-keyboard',
    badgeStyle: { background: '#e6f7ec', color: '#00b894' }, iconStyle: { color: '#00b894' },
    titleA: 'Professional', titleB: 'Typing Services',
    desc: 'Fast and accurate typing services for all your government forms and applications, including medical, Emirates ID, and various permits.',
    wa: "I'm interested in Typing Services",
    img: typingImg, imgAlt: 'Typing Services', imgW: 595, imgH: 572,
    listTitle: 'Services Include:',
    features: ['Medical Application Typing', 'Emirates ID Typing', 'Family Permit Application Typing', 'Renewal Permit Typing', 'Domestic Permit Typing'],
  },
];

export const countries = [
  { name: 'Albania', lat: 41.15, lon: 20.17, price: '850', flag: 'al', bg: heroSkyline },
  { name: 'Algeria', lat: 28.03, lon: 1.66, price: '550', flag: 'dz', bg: heroMosque },
  { name: 'Australia', lat: -25.27, lon: 133.77, price: '1,500', flag: 'au', bg: heroBurj },
  { name: 'Bahrain', lat: 26.02, lon: 50.55, price: '450', flag: 'bh', bg: heroDesert },
  { name: 'USA', lat: 37.09, lon: -95.71, price: '950', flag: 'us', bg: heroSkyline },
  { name: 'UK', lat: 55.37, lon: -3.43, price: '850', flag: 'gb', bg: heroBurj },
  { name: 'Canada', lat: 56.13, lon: -106.34, price: '1,200', flag: 'ca', bg: heroMosque },
  { name: 'Schengen', globeName: 'Schengen (Europe)', lat: 48.85, lon: 2.35, price: '650', flag: 'eu', bg: heroDesert },
];

export const testimonials = [
  {
    text: '"The team handled my business setup from start to finish. The paperwork was clear, the updates were quick, and I knew exactly what was happening at every step."',
    name: 'Business Setup Client, Dubai', role: 'Mainland Company Formation',
  },
  {
    text: '"My freelance permit was processed much faster than I expected. Everything was explained in simple words, with no hidden steps or surprise fees."',
    name: 'Freelance Permit Client, Dubai', role: '2 Years Freelance Permit',
  },
  {
    text: '"Our family visas were handled smoothly from start to finish, medical to Emirates ID. The team kept us updated on WhatsApp at every step, so we never had to chase for news."',
    name: 'UAE Visa Client, Sharjah', role: 'Family Residence Permit',
  },
];
