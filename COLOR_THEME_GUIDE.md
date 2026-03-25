# 🎨 Professional SaaS Color Theme Guide

## Overview
This document explains the professional SaaS color theme implemented for **"Cursor for Product Management — AI-Native Product Discovery System"**. The theme is inspired by leading SaaS products like Notion, Linear, and Figma.

---

## 📊 Core Color Palette

### 1. **Primary Brand Color**
```
Color: #6366F1 (Indigo)
Usage: Main CTAs, Links, Active Menu Items, Chart Highlights, Headings
```
**Where to use:**
- "Generate PRD" button
- "Upload Research" button
- Primary navigation highlight
- Chart data visualization
- Active form fields

**Tailwind Class:** `bg-primary`, `text-primary`, `border-primary`

---

### 2. **Secondary Color**
```
Color: #8B5CF6 (Purple)
Usage: Hover Effects, Secondary Buttons, Secondary Charts
```
**Where to use:**
- Secondary actions
- Hover states on primary buttons
- Supporting UI elements
- Alternative CTAs

**Tailwind Class:** `bg-secondary`, `hover:bg-secondary`

---

### 3. **Accent Color (AI Highlights)**
```
Color: #06B6D4 (Cyan)
Usage: AI Responses, Insight Highlights, Important Notifications
```
**Where to use:**
- AI chat messages/responses
- Insight highlights
- Important notifications
- Real-time notifications

**Tailwind Class:** `bg-accent`, `text-accent`, `border-accent`

---

## 🎯 Background Colors

### Dark Mode (Default)
```
Color: #0F172A
Usage: Main background for dashboard
```

### Light Mode
```
Color: #F8FAFC
Usage: Alternative light theme background
```

**Tailwind Classes:**
- `bg-bg-dark` - Dark background
- `bg-bg-light` - Light background

---

## 🃏 Card Type Colors (Canvas Workspace)

These colors represent different card types in your Canvas Workspace or Dashboard:

| Card Type | Color | Hex Code | Use Case |
|-----------|-------|----------|----------|
| Research | Emerald | `#10B981` | Research cards, data sources |
| Insight | Red | `#EF4444` | Key insights, alerts |
| Feature | Blue | `#3B82F6` | Feature cards, roadmap items |
| Roadmap | Purple | `#8B5CF6` | Product roadmap |
| Note | Amber | `#F59E0B` | Notes, documentation |
| AI Output | Orange | `#F97316` | AI-generated content |

**HTML Usage Example:**
```html
<!-- Research Card -->
<div class="card-base card-research">
  <h3>Market Research</h3>
  <p>AI-analyzed competitor data</p>
</div>

<!-- AI Output Card -->
<div class="card-base card-ai">
  <h3>AI Generated Insights</h3>
  <p>Based on your research...</p>
</div>
```

---

## 📝 Text Colors

| Type | Color | Hex Code | Usage |
|------|-------|----------|-------|
| Primary Text | Dark Blue | `#0F172A` | Main headings, primary copy |
| Secondary Text | Slate | `#64748B` | Secondary information |
| Muted Text | Light Slate | `#94A3B8` | Disabled, hint text |
| Light Text | White | `#FFFFFF` | Text on dark backgrounds |

**Tailwind Classes:**
- `text-text-primary`
- `text-text-secondary`
- `text-text-muted`
- `text-text-light`

---

## 🎨 Pre-made Component Classes

### Buttons
```html
<!-- Primary Button -->
<button class="btn-primary">Generate PRD</button>

<!-- Secondary Button -->
<button class="btn-secondary">Secondary Action</button>

<!-- Accent Button (AI) -->
<button class="btn-accent">Use AI Assistant</button>
```

### Cards
```html
<!-- Research Card -->
<div class="card-base card-research">Content</div>

<!-- Insight Card -->
<div class="card-base card-insight">Content</div>

<!-- Feature Card -->
<div class="card-base card-feature">Content</div>

<!-- Roadmap Card -->
<div class="card-base card-roadmap">Content</div>

<!-- Note Card -->
<div class="card-base card-note">Content</div>

<!-- AI Output Card -->
<div class="card-base card-ai">Content</div>
```

---

## 🌈 Gradient Options

### Indigo to Purple (Brand Gradient)
```
linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)
```
**Tailwind Class:** `bg-gradient-indigo-purple`

### Cyan Glow (AI Highlight)
```
radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)
```
**Tailwind Class:** `bg-gradient-cyan-glow`

### Dark Gradient (Background)
```
linear-gradient(135deg, #0F172A 0%, #1E293B 100%)
```
**Tailwind Class:** `bg-gradient-dark`

---

## 💡 Usage Examples

### Dashboard Header
```tsx
<div className="bg-bg-dark text-text-light">
  <h1 className="text-text-primary text-2xl font-bold">Dashboard</h1>
  <p className="text-text-secondary">Welcome back, Kashish</p>
</div>
```

### AI Chat Component
```tsx
<div className="bg-accent/10 border border-accent rounded-lg p-4">
  <p className="text-accent font-semibold">AI Assistant</p>
  <p className="text-text-primary">Here's your market analysis...</p>
</div>
```

### Canvas Card System
```tsx
<div className="grid grid-cols-2 gap-4">
  <div className="card-base card-research">
    <h3>Competitor Analysis</h3>
  </div>
  <div className="card-base card-ai">
    <h3>AI Insights</h3>
  </div>
</div>
```

### Button Group
```tsx
<div className="flex gap-3">
  <button className="btn-primary">Save</button>
  <button className="btn-secondary">Cancel</button>
  <button className="btn-accent">Generate with AI</button>
</div>
```

---

## 🔧 Color Constants (TypeScript)

Import colors directly in your React components:

```typescript
import { COLORS, GRADIENTS } from '@/constants/colors';

// Use in component
const backgroundColor = COLORS.primary;
const cardColor = COLORS.cardResearch;
const gradientBg = GRADIENTS.indigoToPurple;
```

---

## ✨ Design Principles

1. **Professional SaaS Look**: Indigo primary color reflects AI/tech products
2. **High Contrast**: Dark background with light text ensures readability
3. **Visual Hierarchy**: Color-coded cards make information scannable
4. **AI-Focused**: Cyan accents highlight AI features prominently
5. **Modern**: Smooth transitions and glassmorphic effects

---

## 🎯 Color Psychology

- **Indigo (#6366F1)**: Trust, intelligence, technology
- **Purple (#8B5CF6)**: Innovation, creativity
- **Cyan (#06B6D4)**: Growth, AI, technology forward
- **Emerald (#10B981)**: Health, growth, positive
- **Red (#EF4444)**: Alerts, importance, action needed
- **Orange (#F97316)**: Energy, generated content

---

## 📌 Implementation Checklist

- [ ] Update all button styles to use new button classes
- [ ] Replace card colors with color-coded card system
- [ ] Update navigation to use primary color
- [ ] Implement accent color for AI features
- [ ] Update charts to use new color palette
- [ ] Test with dark and light mode toggles
- [ ] Ensure text contrast meets WCAG standards

---

## 🚀 Next Steps

1. **Apply theme to existing components**
2. **Create reusable component library**
3. **Implement dark/light mode toggle**
4. **Add animation with color transitions**
5. **Create design tokens for consistency**

---

**Created for:** Cursor for Product Management - AI-Native Product Discovery System
**Theme Style:** Modern SaaS Professional
**Inspiration:** Notion, Linear, Figma
