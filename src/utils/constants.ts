/**
 * PROJECT CONSTANTS - "Al-Rehman Motors"
 * Single source of truth for all static data.
 */

// 1. Branding & Metadata
export const SITE_CONFIG = {
  name: "Al-Rehman Motors",
  description: "Pakistan's Premier Destination for Luxury & Exotic Cars",
  url: "https://alrehmanmotors.com",
  ogImage: "/og-image.jpg",
  contactEmail: "info@alrehmanmotors.com",
  phone: "+92 300 1234567",
  address: "Main Boulevard, Gulberg III, Lahore, Pakistan",
};

// 2. Navigation Links
export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Inventory", href: "/inventory" },
  { name: "About", href: "/about" },
  { name: "Reviews", href: "/reviews" },
  { name: "Contact", href: "/contact" },
] as const;

// 3. Car Categories (Filter labels)
export const CAR_CATEGORIES = [
  "Supercar",
  "Luxury",
  "Electric",
  "SUV",
  "Sports",
  "Vintage",
] as const;

// 4. Social Media Links
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/alrehmanmotors",
  instagram: "https://instagram.com/alrehmanmotors",
  twitter: "https://twitter.com/alrehmanmotors",
  youtube: "https://youtube.com/alrehmanmotors",
};

// 5. API Routes (Backend Endpoints)
export const API_ROUTES = {
  CARS: "/api/cars",
  AUTH: "/api/auth",
  FEEDBACK: "/api/feedback",
  UPLOAD: "/api/upload",
};

// 6. UI Constants (Standard paddings/sizes)
export const UI_CONFIG = {
  NAV_HEIGHT: "70px",
  MAX_WIDTH: "1280px",
  GLASS_OPACITY: "bg-white/[0.03]",
  BLUR_AMOUNT: "backdrop-blur-xl",
};