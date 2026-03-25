/**
 * Professional SaaS Color Theme
 * Color system for "Cursor for Product Management — AI-Native Product Discovery System"
 */

export const COLORS = {
  // Primary Brand Colors
  primary: '#6366F1',      // Indigo - Main brand color
  secondary: '#8B5CF6',    // Purple - Secondary actions
  accent: '#06B6D4',       // Cyan - AI highlights

  // Background Colors
  backgroundDark: '#0F172A',     // Dark blue/slate background
  backgroundLight: '#F8FAFC',    // Light clean background

  // Card Type Colors (Canvas Workspace)
  cardResearch: '#10B981',       // Emerald - Research card
  cardInsight: '#EF4444',        // Red - Insight card
  cardFeature: '#3B82F6',        // Blue - Feature card
  cardRoadmap: '#8B5CF6',        // Purple - Roadmap card
  cardNote: '#F59E0B',           // Amber - Note card
  cardAI: '#F97316',             // Orange - AI output card

  // Text Colors
  textPrimary: '#0F172A',        // Dark text for main content
  textSecondary: '#64748B',      // Secondary text
  textMuted: '#94A3B8',          // Muted text
  textLight: '#FFFFFF',          // Light text for dark backgrounds
} as const;

// Tailwind class mappings for easy use
export const COLOR_CLASSES = {
  // Buttons
  primaryButton: 'bg-primary hover:bg-[#515fd9] text-white',
  secondaryButton: 'bg-secondary hover:bg-[#7c3aed] text-white',
  accentButton: 'bg-accent hover:bg-[#0891b2] text-white',

  // Cards
  researchCard: 'bg-card-research/10 border border-card-research/30 text-card-research',
  insightCard: 'bg-card-insight/10 border border-card-insight/30 text-card-insight',
  featureCard: 'bg-card-feature/10 border border-card-feature/30 text-card-feature',
  roadmapCard: 'bg-card-roadmap/10 border border-card-roadmap/30 text-card-roadmap',
  noteCard: 'bg-card-note/10 border border-card-note/30 text-card-note',
  aiCard: 'bg-card-ai/10 border border-card-ai/30 text-card-ai',

  // Text
  textPrimary: 'text-text-primary',
  textSecondary: 'text-text-secondary',
  textMuted: 'text-text-muted',
  textLight: 'text-text-light',
} as const;

// Gradient backgrounds for charts and highlights
export const GRADIENTS = {
  indigoToPurple: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  cyanGlow: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
  darkGradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
} as const;
