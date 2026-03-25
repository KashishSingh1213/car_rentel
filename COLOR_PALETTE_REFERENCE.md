# 🎨 Color Palette Visual Reference

## Professional SaaS Theme for Cursor

---

## PRIMARY COLORS

### 🔵 Primary - Indigo
```
Color:    #6366F1
RGB:      99, 102, 241
Usage:    Buttons, Links, Headings, Active States
Tailwind: bg-primary, text-primary, border-primary
```

### 🟣 Secondary - Purple  
```
Color:    #8B5CF6
RGB:      139, 92, 246
Usage:    Hover Effects, Secondary Actions, Support UI
Tailwind: bg-secondary, text-secondary, border-secondary
```

### 🔷 Accent - Cyan
```
Color:    #06B6D4
RGB:      6, 182, 212
Usage:    AI Features, Highlights, Notifications
Tailwind: bg-accent, text-accent, border-accent
```

---

## BACKGROUND COLORS

### ⬛ Dark Mode (Default)
```
Color:    #0F172A
RGB:      15, 23, 42
Usage:    Main Dashboard Background
Tailwind: bg-bg-dark
```

### ⬜ Light Mode
```
Color:    #F8FAFC
RGB:      248, 250, 252
Usage:    Alternative Light Background
Tailwind: bg-bg-light
```

---

## CARD TYPE COLORS

### 🟢 Research - Emerald
```
Color:    #10B981
RGB:      16, 185, 129
Usage:    Research Cards, Market Analysis
Tailwind: card-base card-research
```

### 🔴 Insight - Red
```
Color:    #EF4444
RGB:      239, 68, 68
Usage:    Key Insights, Alerts, Important Items
Tailwind: card-base card-insight
```

### 🔵 Feature - Blue
```
Color:    #3B82F6
RGB:      59, 130, 246
Usage:    Feature Cards, Specifications
Tailwind: card-base card-feature
```

### 🟣 Roadmap - Purple
```
Color:    #8B5CF6
RGB:      139, 92, 246
Usage:    Product Roadmap, Timeline
Tailwind: card-base card-roadmap
```

### 🟡 Note - Amber
```
Color:    #F59E0B
RGB:      245, 158, 11
Usage:    Notes, Documentation, Tips
Tailwind: card-base card-note
```

### 🟠 AI Output - Orange
```
Color:    #F97316
RGB:      249, 115, 22
Usage:    AI-Generated Content, Recommendations
Tailwind: card-base card-ai
```

---

## TEXT COLORS

### Primary Text
```
Color:    #0F172A
RGB:      15, 23, 42
Usage:    Headings, Main Copy
Tailwind: text-text-primary
```

### Secondary Text
```
Color:    #64748B
RGB:      100, 116, 139
Usage:    Secondary Information, Body Text
Tailwind: text-text-secondary
```

### Muted Text
```
Color:    #94A3B8
RGB:      148, 163, 184
Usage:    Disabled, Hints, Helper Text
Tailwind: text-text-muted
```

### Light Text
```
Color:    #FFFFFF
RGB:      255, 255, 255
Usage:    Text on Dark Backgrounds
Tailwind: text-text-light
```

---

## ACCESSIBILITY & CONTRAST

### ✅ Recommended Combinations

| Text Color | Background | Contrast | WCAG |
|-----------|-----------|----------|------|
| text-light | bg-bg-dark | 15:1 | AAA |
| text-primary | bg-bg-light | 13:1 | AAA |
| text-light | bg-primary | 6.5:1 | AA |
| text-light | bg-accent | 4.8:1 | AA |
| text-primary | bg-card-research/10 | Good | ✓ |

---

## GRADIENT OPTIONS

### Indigo to Purple
```css
linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)
```
**Use for:** Hero sections, Brand showcase
**Tailwind:** `bg-gradient-indigo-purple`

### Cyan Glow
```css
radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)
```
**Use for:** AI highlights, Glow effects
**Tailwind:** `bg-gradient-cyan-glow`

### Dark Gradient  
```css
linear-gradient(135deg, #0F172A 0%, #1E293B 100%)
```
**Use for:** Background variation, Depth
**Tailwind:** `bg-gradient-dark`

---

## COMPONENT COLOR MAPPING

### Navigation Bar
- **Background:** `bg-bg-dark`
- **Text:** `text-text-light`
- **Active Link:** `text-primary`

### Buttons
- **Primary CTA:** `btn-primary` (#6366F1)
- **Secondary CTA:** `btn-secondary` (#8B5CF6)
- **AI Action:** `btn-accent` (#06B6D4)

### Cards
- **Research Card:** `card-base card-research`
- **Insight Card:** `card-base card-insight`
- **Feature Card:** `card-base card-feature`
- **Roadmap Card:** `card-base card-roadmap`
- **Note Card:** `card-base card-note`
- **AI Card:** `card-base card-ai`

### AI Chat
- **Message Background:** `bg-accent/10`
- **Message Border:** `border-accent/30`
- **Message Text:** `text-accent`

### Form Elements
- **Input Focus:** `focus:border-primary focus:ring-primary/50`
- **Label:** `text-text-primary`
- **Helper Text:** `text-text-muted`

---

## COLOR PSYCHOLOGY

| Color | Meaning | Psychology |
|-------|---------|-----------|
| **Indigo** | Primary | Trust, Intelligence, Technology |
| **Purple** | Secondary | Innovation, Creativity, Premium |
| **Cyan** | Accent | Growth, AI, Forward-looking |
| **Emerald** | Research | Health, Growth, Analysis |
| **Red** | Insight | Alerts, Action required, Important |
| **Blue** | Feature | Stability, Features, Specifications |
| **Amber** | Note | Tips, Warning, Documentation |
| **Orange** | AI | Energy, Generated, Artificial |

---

## IMPLEMENTATION EXAMPLES

### Dark Mode Container
```html
<div class="bg-bg-dark text-text-light">
  <h1 class="text-text-primary text-3xl font-bold">Dashboard</h1>
  <p class="text-text-secondary">Welcome, Kashish</p>
</div>
```

### AI Feature Highlight
```html
<div class="bg-accent/10 border border-accent/30 rounded-lg p-4">
  <p class="text-accent font-semibold">✨ AI Insight</p>
  <p class="text-text-primary">Your recommendation...</p>
</div>
```

### Card Grid
```html
<div class="grid grid-cols-3 gap-4">
  <div class="card-base card-research p-6">Research</div>
  <div class="card-base card-ai p-6">AI Output</div>
  <div class="card-base card-feature p-6">Feature</div>
</div>
```

### Button Group
```html
<div class="flex gap-3">
  <button class="btn-primary">Generate PRD</button>
  <button class="btn-secondary">Save</button>
  <button class="btn-accent">Use AI</button>
</div>
```

---

## 📌 QUICK COPY-PASTE COLORS

```
Indigo:       #6366F1
Purple:       #8B5CF6
Cyan:         #06B6D4
BG Dark:      #0F172A
BG Light:     #F8FAFC
Emerald:      #10B981
Red:          #EF4444
Blue:         #3B82F6
Amber:        #F59E0B
Orange:       #F97316
Text Primary: #0F172A
Text Secondary: #64748B
Text Muted:   #94A3B8
Text Light:   #FFFFFF
```

---

**Theme Designed For:** Professional SaaS Dashboard
**Inspiration:** Notion, Linear, Figma
**Perfect For:** AI tools, product management, analytics
