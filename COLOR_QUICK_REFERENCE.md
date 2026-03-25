# 🎨 Color Theme Quick Reference

## 🎯 Quick Copy-Paste Hex Codes

```
Primary:        #6366F1 (Indigo)
Secondary:      #8B5CF6 (Purple)
Accent (AI):    #06B6D4 (Cyan)

Background:     #0F172A (Dark)
Light BG:       #F8FAFC (Light)

Text Primary:   #0F172A
Text Secondary: #64748B
Text Muted:     #94A3B8
Text Light:     #FFFFFF

Card Colors:
  Research:     #10B981 (Emerald)
  Insight:      #EF4444 (Red)
  Feature:      #3B82F6 (Blue)
  Roadmap:      #8B5CF6 (Purple)
  Note:         #F59E0B (Amber)
  AI Output:    #F97316 (Orange)
```

---

## 🎨 Tailwind CSS Quick Reference

### Colors
```tsx
bg-primary        // #6366F1
bg-secondary      // #8B5CF6
bg-accent         // #06B6D4
bg-bg-dark        // #0F172A
bg-bg-light       // #F8FAFC

text-primary      // #0F172A
text-secondary    // #64748B
text-muted        // #94A3B8
text-light        // #FFFFFF

border-primary
border-secondary
border-accent
```

### Buttons (Pre-made Classes)
```tsx
<button className="btn-primary">Primary</button>
<button className="btn-secondary">Secondary</button>
<button className="btn-accent">AI Action</button>
```

### Cards (Pre-made Classes)
```tsx
<div className="card-base card-research">Research</div>
<div className="card-base card-insight">Insight</div>
<div className="card-base card-feature">Feature</div>
<div className="card-base card-roadmap">Roadmap</div>
<div className="card-base card-note">Note</div>
<div className="card-base card-ai">AI Output</div>
```

### Gradients
```tsx
bg-gradient-indigo-purple    // Brand gradient
bg-gradient-cyan-glow        // AI glow effect
bg-gradient-dark             // Dark gradient
```

---

## 📱 Common Component Patterns

### Button with Icon
```tsx
<button className="btn-primary flex items-center gap-2">
  <svg>...</svg>
  Generate with AI
</button>
```

### Card with Header
```tsx
<div className="card-base card-ai p-6">
  <div className="flex items-center gap-2 mb-4">
    <div className="w-3 h-3 bg-card-ai rounded-full"></div>
    <h3 className="text-card-ai font-semibold">AI Insights</h3>
  </div>
  <p className="text-text-secondary">Content here...</p>
</div>
```

### Highlighted Text (AI)
```tsx
<div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
  <p className="text-accent font-semibold">💡 AI Suggestion</p>
  <p className="text-text-primary">Your insight here...</p>
</div>
```

### Color-Coded Badge
```tsx
<span className="px-3 py-1 rounded-full text-sm font-semibold bg-card-research/20 text-card-research">
  Research
</span>
```

---

## 💻 React Component Example

```tsx
import { COLORS } from '@/constants/colors';

function Dashboard() {
  return (
    <div className="bg-bg-dark min-h-screen text-text-light">
      {/* Header */}
      <header className="bg-gradient-dark p-6">
        <h1 className="text-text-light text-3xl font-bold">
          Cursor Dashboard
        </h1>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Research Card */}
          <div className="card-base card-research p-6">
            <h2 className="text-card-research font-semibold mb-2">
              Market Research
            </h2>
            <p className="text-text-secondary">
              Competitor analysis from AI
            </p>
          </div>

          {/* AI Card */}
          <div className="card-base card-ai p-6">
            <h2 className="text-card-ai font-semibold mb-2">
              AI Insights ✨
            </h2>
            <p className="text-text-secondary">
              Generated recommendations
            </p>
          </div>

          {/* Feature Card */}
          <div className="card-base card-feature p-6">
            <h2 className="text-card-feature font-semibold mb-2">
              Feature Roadmap
            </h2>
            <p className="text-text-secondary">
              Product development plan
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <button className="btn-primary">Generate PRD</button>
          <button className="btn-secondary">Save Draft</button>
          <button className="btn-accent">Use AI Assistant</button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
```

---

## 🌈 RGB Values (For Design Tools)

```
Primary:        RGB(99, 102, 241)
Secondary:      RGB(139, 92, 246)
Accent:         RGB(6, 182, 212)
BG Dark:        RGB(15, 23, 42)
BG Light:       RGB(248, 250, 252)
```

---

## 🎯 Usage by Feature

| Feature | Color | Class Example |
|---------|-------|---|
| Generate PRD btn | Primary | `btn-primary` |
| AI Chat highlight | Accent | `bg-accent text-accent` |
| Market research card | Research (Emerald) | `card-base card-research` |
| Key insights | Insight (Red) | `card-base card-insight` |
| Feature roadmap | Feature (Blue) | `card-base card-feature` |
| Strategy canvas | Roadmap (Purple) | `card-base card-roadmap` |
| Notes | Note (Amber) | `card-base card-note` |
| AI output | AI (Orange) | `card-base card-ai` |

---

## 📌 Don't Forget

- Always use `bg-bg-dark` for main backgrounds
- Use `text-text-light` for text on dark backgrounds
- Use `text-text-primary` for headings
- Use `text-text-secondary` for body text
- Use pre-made button classes for consistency
- Use card color system for canvas workspace items

---

**Pro Tip:** Copy the color constants from `/src/constants/colors.ts` to use programmatically in your components!
