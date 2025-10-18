# Component Creation Guide - DevAnalog Project

## 📋 Standard Component Structure

Every section component should follow this consistent structure for uniform spacing and layout.

---

## 🎯 Step-by-Step Template

### **STEP 1: Create the Component File Structure**

Create your component in: `components/[component-name]/index.tsx`

Example folder structure:
```
components/
├── hero/
│   └── index.tsx
├── stats/
│   └── index.tsx
├── sprint/
│   └── index.tsx
└── [your-new-component]/
    └── index.tsx
```

---

### **STEP 2: Use This Standard Template**

Copy and paste this template for EVERY new section component:

```tsx
import React from 'react';

const YourComponentName = () => {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      {/* Container with consistent padding */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* YOUR CONTENT GOES HERE */}
        
      </div>
    </section>
  );
};

export default YourComponentName;
```

---

### **STEP 3: Key Classes Explanation**

#### **Section Wrapper (Required for ALL components):**
```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
```
- `relative` - Allows absolute positioning of child elements
- `overflow-hidden` - Prevents content overflow
- `py-14 sm:py-20` - Vertical padding (56px mobile, 80px desktop)

#### **Container (Required for ALL components):**
```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
```
- `mx-auto` - Centers the container
- `max-w-7xl` - Maximum width of 1280px
- `px-4 sm:px-6 lg:px-8` - Responsive horizontal padding

---

### **STEP 4: Add Background Effects (Optional)**

If your section needs a background effect (like gradient or SVG):

```tsx
<section className="relative overflow-hidden py-14 sm:py-20">
  {/* Background effect - placed BEFORE container */}
  <div className="absolute inset-0 -z-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="h-40 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 blur-3xl motion-safe:animate-pulse"></div>
    </div>
  </div>

  {/* Container with content */}
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Your content */}
  </div>
</section>
```

---

### **STEP 5: Common Content Patterns**

#### **Section Header Pattern:**
```tsx
<div className="flex items-end justify-between gap-4">
  <div>
    <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white">
      Section Title
    </h2>
    <p className="mt-2 text-zinc-300 max-w-2xl">
      Section description text
    </p>
  </div>
  <a
    href="#link"
    className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
  >
    Button Text
  </a>
</div>
```

#### **Grid Layout Pattern:**
```tsx
{/* 2 columns on mobile, 3 on desktop */}
<div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Grid items */}
</div>

{/* 2 columns on mobile, 4 on desktop */}
<div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
  {/* Grid items */}
</div>
```

---

### **STEP 6: Import and Use in page.tsx**

```tsx
// 1. Import your component
import YourComponentName from '@/components/your-component-name';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <MVPstats />
      <YourComponentName /> {/* Add your component here */}
    </div>
  );
}
```

---

## 📝 Complete Example - Sprint Section

Here's a complete example showing all patterns:

```tsx
import React from 'react';

const SprintSection = () => {
  return (
    <section id="sprint" className="relative overflow-hidden py-14 sm:py-20">
      {/* Optional: Background effect */}
      <div className="absolute inset-0 -z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-40 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-violet-500/10 blur-3xl motion-safe:animate-pulse"></div>
        </div>
      </div>

      {/* Main container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white">
              6-Week MVP Sprint
            </h2>
            <p className="mt-2 text-zinc-300 max-w-2xl">
              A clear, timeboxed path from zero to production.
            </p>
          </div>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-0.5"
          >
            <i data-lucide="calendar" className="w-4 h-4 text-fuchsia-300"></i>
            Secure a slot
          </a>
        </div>

        {/* Content grid */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Your grid items here */}
        </div>
      </div>
    </section>
  );
};

export default SprintSection;
```

---

## ✅ Checklist for Every Component

Before considering a component complete, verify:

- [ ] Uses `<section className="relative overflow-hidden py-14 sm:py-20">`
- [ ] Contains `<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">`
- [ ] Background effects (if any) are inside `<div className="absolute inset-0 -z-10">`
- [ ] Responsive spacing classes are used (sm:, md:, lg:)
- [ ] Component is exported with default export
- [ ] Component is imported and added to page.tsx
- [ ] Lucide icons use `<i data-lucide="icon-name">` format

---

## 🎨 Common Tailwind Classes Reference

### Spacing
- `py-14 sm:py-20` - Section vertical padding
- `px-4 sm:px-6 lg:px-8` - Container horizontal padding
- `mt-8` - Margin top 2rem
- `gap-4` - Gap between grid items

### Layout
- `mx-auto` - Center horizontally
- `max-w-7xl` - Max width 1280px
- `grid grid-cols-2 md:grid-cols-4` - Responsive grid

### Effects
- `backdrop-blur-xl` - Blur backdrop
- `bg-white/5` - White with 5% opacity
- `border-white/10` - Border with 10% opacity
- `hover:-translate-y-0.5` - Move up on hover

---

## 🚀 Quick Copy-Paste Commands

### Create new component:
```bash
# Create folder and file
mkdir components/your-component
touch components/your-component/index.tsx
```

### Import pattern:
```tsx
import YourComponent from '@/components/your-component';
```

---

## 📚 Component Order in page.tsx

Recommended order based on the HTML file:
1. `<HeroSection />`
2. `<MVPstats />`
3. `<ServiceCycle />`
4. `<SprintSection />`
5. `<ProjectsSection />`
6. `<TestimonialsSection />`
7. `<AboutSection />`
8. `<BlogSection />`
9. `<FAQSection />`
10. `<ContactSection />`
11. `<Footer />`

---

## 💡 Pro Tips

1. **Always use 'use client' directive** if your component has interactivity
2. **Use semantic HTML** - `<section>`, `<article>`, `<aside>`, etc.
3. **Add id attributes** for anchor links: `<section id="sprint">`
4. **Keep components focused** - One component = One section
5. **Use consistent naming** - ComponentName matches folder name
6. **Test responsiveness** - Always check mobile, tablet, and desktop views

---

## 🔧 Troubleshooting

### Issue: Styling not applying
- ✅ Check `globals.css` has `@import "tailwindcss";`
- ✅ Verify Tailwind config includes your component path
- ✅ Restart dev server after config changes

### Issue: Icons not showing
- ✅ Use `<i data-lucide="icon-name">` format
- ✅ Check `LucideIconsInitializer` is in layout.tsx
- ✅ Verify Lucide script is loading

### Issue: Spacing looks wrong
- ✅ Ensure both section AND container wrappers are present
- ✅ Check no additional padding/margin conflicts
- ✅ Verify you're using the standard classes

---

## 📞 Need Help?

If styling looks inconsistent:
1. Compare your component with `hero/index.tsx` or `stats/index.tsx`
2. Ensure you're using the exact same wrapper classes
3. Check there are no extra divs or wrappers

---

**Remember:** Consistency is key! Always use this template for a professional, uniform look across all sections.
