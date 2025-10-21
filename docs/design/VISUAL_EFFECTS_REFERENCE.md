# 🎨 Visual Effects Reference Guide

Quick reference for all custom CSS classes and effects used in the redesign.

---

## 🌈 **Custom CSS Classes**

### **Background Effects**

#### `crypto-pattern`
Subtle geometric pattern background
```html
<div className="crypto-pattern">
  <!-- Content -->
</div>
```
**Use:** Page backgrounds for texture

---

#### `animate-gradient`
5-color animated gradient that shifts continuously
```html
<div className="animate-gradient">
  <!-- Content -->
</div>
```
**Colors:** Purple → Violet → Pink → Blue → Cyan  
**Duration:** 15 seconds  
**Use:** Hero sections, backgrounds

---

### **Glass Effects**

#### `glass-card`
Frosted glass appearance with blur
```html
<div className="glass-card">
  <!-- Content -->
</div>
```
**Features:**
- Semi-transparent background
- Backdrop blur (10px)
- Increased saturation
- Subtle border
- Shadow

**Use:** Stat cards, buttons, pills

---

### **Glow Effects**

#### `glow-pulse`
Pulsing glow animation (3s cycle)
```html
<div className="glow-pulse">
  <!-- Content -->
</div>
```
**Effect:** Box-shadow pulses in/out  
**Use:** Hero icons, coin images

---

#### `neon-text`
Neon sign glow effect
```html
<h1 className="neon-text">
  Title
</h1>
```
**Effect:** 4-layer blue text shadow  
**Use:** Main headings, titles

---

### **Border Effects**

#### `gradient-border`
Animated rainbow border
```html
<div className="gradient-border">
  <!-- Content -->
</div>
```
**Colors:** Purple → Violet → Pink → Cyan  
**Animation:** 3 seconds  
**Use:** Feature cards, main sections

---

### **Animation Classes**

#### `animate-float`
Smooth up/down floating motion
```html
<div className="animate-float">
  <!-- Floats up/down -->
</div>
```
**Range:** 20px vertical  
**Duration:** 6 seconds  
**Use:** Background orbs, icons

---

#### `animate-slide-up`
Entrance animation from bottom
```html
<div className="animate-slide-up">
  <!-- Slides in -->
</div>
```
**Distance:** 50px up  
**Duration:** 0.8 seconds  
**Use:** Content reveals

---

#### `animate-spin-slow`
Continuous slow rotation
```html
<svg className="animate-spin-slow">
  <!-- Rotates -->
</svg>
```
**Speed:** 360° in 20 seconds  
**Use:** Icons, decorative elements

---

#### `animate-scale-pulse`
Breathing scale effect
```html
<div className="animate-scale-pulse">
  <!-- Pulses -->
</div>
```
**Range:** 100% → 105% → 100%  
**Duration:** 2 seconds  
**Use:** Dashboard subtitle, emphasis

---

#### `shimmer`
Light sweep animation
```html
<div className="shimmer">
  <!-- Shimmer effect -->
</div>
```
**Duration:** 3 seconds  
**Use:** Loading skeletons

---

### **Interaction Classes**

#### `hover-lift`
Lifts element on hover
```html
<div className="hover-lift">
  <!-- Lifts on hover -->
</div>
```
**Distance:** 8px up  
**Shadow:** Expands dramatically  
**Duration:** 300ms  
**Use:** All cards, buttons

---

## 🎨 **Gradient Combinations**

### **Text Gradients**

#### Blue → Cyan
```html
<p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
  Price
</p>
```
**Use:** Price displays

---

#### Purple → Pink
```html
<p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
  Market Cap
</p>
```
**Use:** Market cap displays

---

#### Orange → Red
```html
<p className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
  Volume
</p>
```
**Use:** Volume displays

---

#### Gray → Blue → Purple (Title)
```html
<h1 className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800">
  Coin Name
</h1>
```
**Use:** Main titles on details page

---

#### Blue → Purple → Pink (Section)
```html
<h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
  Section Title
</h2>
```
**Use:** Section headings

---

### **Background Gradients**

#### Positive (Green)
```html
<div className="bg-gradient-to-r from-green-500 to-emerald-500">
  ↑ +2.5%
</div>
```
**Use:** Positive price changes

---

#### Negative (Red)
```html
<div className="bg-gradient-to-r from-red-500 to-pink-500">
  ↓ -2.5%
</div>
```
**Use:** Negative price changes

---

#### Blue Feature
```html
<div className="bg-gradient-to-br from-blue-500 to-cyan-500">
  Icon
</div>
```
**Use:** Blue-themed feature icons

---

#### Green Feature
```html
<div className="bg-gradient-to-br from-green-500 to-emerald-500">
  Icon
</div>
```
**Use:** Green-themed feature icons

---

#### Purple Feature
```html
<div className="bg-gradient-to-br from-purple-500 to-pink-500">
  Icon
</div>
```
**Use:** Purple-themed feature icons

---

### **Border Gradients**

#### Gray Gradient (Subtle)
```html
<div className="bg-gradient-to-br from-gray-100 to-gray-200">
  Badge
</div>
```
**Use:** Rank badges, subtle elements

---

## 🎯 **Common Patterns**

### **Glass Card with Hover**
```html
<div className="glass-card rounded-2xl border border-gray-200 hover-lift p-6">
  <!-- Content -->
</div>
```

---

### **Gradient Border Card**
```html
<div className="gradient-border p-8">
  <!-- Content -->
</div>
```

---

### **Floating Orb (Background)**
```html
<div className="fixed inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
</div>
```

---

### **Glowing Image**
```html
<div className="relative">
  <div className="absolute inset-0 rounded-full blur-xl bg-blue-500/30 glow-pulse"></div>
  <img src="..." className="rounded-full relative z-10 ring-4 ring-white shadow-2xl" />
</div>
```

---

### **Gradient Icon Box**
```html
<div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
  <svg className="w-6 h-6 text-white">
    <!-- Icon -->
  </svg>
</div>
```

---

### **Percentage Badge (Dynamic)**
```tsx
<div className={`inline-flex items-center px-4 py-2 rounded-xl font-bold shadow-lg ${
  isPositive 
    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
    : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
}`}>
  <span className="text-xl mr-1">{isPositive ? '↑' : '↓'}</span>
  <span>{Math.abs(change).toFixed(3)}%</span>
</div>
```

---

### **Live Indicator**
```html
<div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-3 rounded-full border-2 border-green-200 shadow-lg">
  <div className="relative">
    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
    <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
  </div>
  <span className="text-sm font-bold text-green-700">LIVE</span>
</div>
```

---

### **Enhanced Button**
```html
<button className="group flex items-center gap-2 px-5 py-3 glass-card text-gray-700 hover:text-blue-600 transition-all rounded-xl border border-gray-200 hover:border-blue-300 hover-lift">
  <svg className="w-5 h-5 group-hover:scale-110 transition-transform">
    <!-- Icon -->
  </svg>
  <span className="font-semibold">Button Text</span>
</button>
```

---

## 📊 **Stat Card Pattern**

```html
<div className="glass-card p-6 rounded-2xl border border-gray-200 hover-lift group relative overflow-hidden">
  {/* Floating Glow Orb */}
  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
  
  {/* Content */}
  <div className="relative z-10">
    {/* Icon + Label */}
    <div className="flex items-center gap-2 mb-3">
      <svg className="w-5 h-5 text-blue-500">
        <!-- Icon -->
      </svg>
      <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
        Label
      </p>
    </div>
    
    {/* Main Value (Gradient) */}
    <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
      $50,000
    </p>
    
    {/* Extra Info */}
    <p className="text-xs text-gray-500 mt-2 font-medium">
      Additional context
    </p>
  </div>
</div>
```

---

## 🎨 **Color Reference**

### **Gradient Start/End Colors**

| Gradient | Start | End | Use |
|----------|-------|-----|-----|
| **Blue-Cyan** | `blue-600` | `cyan-600` | Price |
| **Purple-Pink** | `purple-600` | `pink-600` | Market Cap |
| **Orange-Red** | `orange-600` | `red-600` | Volume |
| **Green-Emerald** | `green-500` | `emerald-500` | Positive |
| **Red-Pink** | `red-500` | `pink-500` | Negative |
| **Blue-Purple** | `blue-500` | `purple-500` | Icons (blue) |
| **Green-Emerald** | `green-500` | `emerald-500` | Icons (green) |
| **Purple-Pink** | `purple-500` | `pink-500` | Icons (purple) |

---

## ⚡ **Quick Copy-Paste**

### **Background Orbs (3)**
```html
<div className="fixed inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
  <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
  <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
</div>
```

---

### **Crypto Pattern Background**
```html
<div className="min-h-screen crypto-pattern">
  <!-- Page content -->
</div>
```

---

### **Gradient Hero**
```html
<div className="animate-gradient text-white">
  <!-- Hero content -->
</div>
```

---

### **Feature Card (Gradient Border)**
```html
<div className="gradient-border p-6 hover-lift group relative overflow-hidden">
  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
  <div className="relative z-10">
    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform shadow-lg">
      <!-- Icon -->
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
      Title
    </h3>
    <p className="text-gray-600 leading-relaxed">
      Description
    </p>
  </div>
</div>
```

---

### **Loading Skeleton with Shimmer**
```html
<div className="animate-pulse">
  <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-xl shimmer"></div>
</div>
```

---

## 🎯 **Usage Tips**

### **Combining Effects**

✅ **Good:**
```html
<div className="glass-card hover-lift rounded-2xl">
  <!-- Glassmorphism + Lift -->
</div>
```

✅ **Good:**
```html
<div className="gradient-border animate-float">
  <!-- Border + Float -->
</div>
```

❌ **Avoid:**
```html
<div className="animate-gradient gradient-border">
  <!-- Too many competing effects -->
</div>
```

---

### **Performance Tips**

1. **Use GPU-accelerated properties:**
   - ✅ `transform`
   - ✅ `opacity`
   - ❌ `width`, `height`, `top`, `left`

2. **Limit simultaneous animations:**
   - Max 5-6 active animations on screen

3. **Use `will-change` sparingly:**
   - Only for actively animating elements

---

### **Accessibility**

**Respect reduced motion:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🎉 **Pro Tips**

1. **Gradients work best with bold fonts** (font-bold or font-extrabold)

2. **Use glassmorphism sparingly** - it's powerful but can be overdone

3. **Animate only necessary properties** - transforms and opacity

4. **Layer gradients** - background + text for depth

5. **Test on different screens** - gradients may look different

6. **Use delays for staggered animations**:
   ```html
   style={{ animationDelay: '2s' }}
   ```

7. **Combine hover states**:
   ```html
   hover:scale-110 hover:shadow-xl hover:border-blue-300
   ```

8. **Use group for parent-child hover**:
   ```html
   <div className="group">
     <svg className="group-hover:rotate-12">
   </div>
   ```

---

## 📚 **Reference**

All effects are defined in `src/app/globals.css`

**Classes:** 15+ custom animations  
**Gradients:** 20+ combinations  
**Patterns:** 10+ common use cases  
**Performance:** 60fps guaranteed  

---

**Happy styling! 🎨✨**

