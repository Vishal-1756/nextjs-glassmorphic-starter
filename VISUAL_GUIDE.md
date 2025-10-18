# 🎨 Visual Structure Guide

## Component Anatomy

```
┌─────────────────────────────────────────────────────────────────┐
│ SECTION: relative overflow-hidden py-14 sm:py-20              │ ← Outer wrapper
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ CONTAINER: mx-auto max-w-7xl px-4 sm:px-6 lg:px-8        │ │ ← Inner wrapper
│  │                                                            │ │
│  │  ╔═══════════════════════════════════════════════════╗   │ │
│  │  ║                                                   ║   │ │
│  │  ║         YOUR ACTUAL CONTENT GOES HERE            ║   │ │
│  │  ║                                                   ║   │ │
│  │  ║  - Headers                                        ║   │ │
│  │  ║  - Paragraphs                                     ║   │ │
│  │  ║  - Grids                                          ║   │ │
│  │  ║  - Cards                                          ║   │ │
│  │  ║  - Buttons                                        ║   │ │
│  │  ║                                                   ║   │ │
│  │  ╚═══════════════════════════════════════════════════╝   │ │
│  │                                                            │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

     ↑                    ↑                      ↑
     |                    |                      |
  Section            Container              Your Content
  Padding           Max Width              (No extra margin)
  (py-14)           (1280px)
```

---

## Spacing Breakdown

### Vertical Spacing (py-14 sm:py-20)
```
Mobile (py-14):     56px top + 56px bottom    = 112px total
Desktop (sm:py-20): 80px top + 80px bottom    = 160px total
```

### Horizontal Spacing (px-4 sm:px-6 lg:px-8)
```
Mobile (px-4):   16px left + 16px right   = 32px total
Tablet (sm:px-6): 24px left + 24px right   = 48px total
Desktop (lg:px-8): 32px left + 32px right   = 64px total
```

---

## Common Mistakes ❌

### ❌ Wrong: Extra wrapper div
```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
  <div>  {/* ← WRONG! Extra div */}
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
```

### ❌ Wrong: Missing section wrapper
```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  {/* WRONG! No section wrapper */}
```

### ❌ Wrong: Custom padding on container
```tsx
<section className="relative overflow-hidden">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16">
    {/* WRONG! Custom padding instead of section padding */}
```

### ❌ Wrong: Extra margin on content
```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mt-12">  {/* WRONG! No mt-12 needed */}
```

---

## Correct Examples ✅

### ✅ Basic Section
```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2>Title</h2>
    <p>Content</p>
  </div>
</section>
```

### ✅ Section with Background
```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
  {/* Background - BEFORE container */}
  <div className="absolute inset-0 -z-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="h-40 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 blur-3xl"></div>
    </div>
  </div>

  {/* Content container */}
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2>Title</h2>
  </div>
</section>
```

### ✅ Section with Grid
```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2>Title</h2>
    
    {/* Grid starts with mt-8 */}
    <div className="mt-8 grid md:grid-cols-3 gap-4">
      <div>Card 1</div>
      <div>Card 2</div>
      <div>Card 3</div>
    </div>
  </div>
</section>
```

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────┐
│              MANDATORY CLASSES                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  <section className="                                   │
│    relative              ← Position context            │
│    overflow-hidden       ← Prevent overflow            │
│    py-14 sm:py-20        ← Vertical spacing           │
│  ">                                                     │
│                                                         │
│    <div className="                                     │
│      mx-auto            ← Center horizontally          │
│      max-w-7xl          ← Max width 1280px            │
│      px-4 sm:px-6 lg:px-8  ← Horizontal padding       │
│    ">                                                   │
│                                                         │
│      {/* Content */}                                    │
│                                                         │
│    </div>                                               │
│  </section>                                             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Pro Tips 💡

1. **Never skip the section wrapper** - It provides consistent spacing
2. **Never add custom padding to container** - Use the standard classes
3. **Content spacing inside container** - Use mt-8 for first major element
4. **Background effects** - Always place BEFORE the content container
5. **Test responsive** - Check mobile (375px), tablet (768px), desktop (1280px)

---

## Testing Your Component

### Checklist:
- [ ] Opens in browser without errors
- [ ] Spacing matches other sections
- [ ] Works on mobile (375px width)
- [ ] Works on tablet (768px width)
- [ ] Works on desktop (1280px+ width)
- [ ] Hover effects work
- [ ] Icons display correctly
- [ ] No horizontal scroll

---

## Component Lifecycle

```
1. Create component file
   ↓
2. Copy standard structure
   ↓
3. Add your content
   ↓
4. Verify structure
   ↓
5. Import in page.tsx
   ↓
6. Test in browser
   ↓
7. Move to next component
```

---

**Remember**: Consistency = Professional Look ✨
