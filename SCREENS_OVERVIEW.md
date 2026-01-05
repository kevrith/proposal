# Swee App - Screens Overview

## Phase 1 Screens

### 1. PIN Entry Screen

**Visual Description:**

```
┌─────────────────────────────┐
│                             │
│  [Royal Blue Gradient BG]   │
│                             │
│         Swee                │  ← Large, bold, white
│          JK                 │  ← Initials, white, spaced
│                             │
│                             │
│    Enter Your PIN           │  ← Title, white
│  Enter your PIN to continue │  ← Subtitle, white, opacity 0.8
│                             │
│    ○  ○  ○  ○              │  ← PIN input boxes (4 boxes)
│                             │
│                             │
│    Forgot PIN?              │  ← Underlined link
│                             │
│                             │
│                             │
│  Made with love for you     │  ← Footer text, small, white
│                             │
└─────────────────────────────┘
```

**States:**

1. **Empty State:**
   - 4 empty boxes with gray border
   - Boxes are 60x60px, rounded corners

2. **Filling State:**
   - Active box has royal blue border (thicker)
   - Filled boxes show a blue dot in center
   - Input is masked (dots instead of numbers)

3. **Error State:**
   - All boxes shake with animation
   - Boxes turn red border
   - Error text appears below: "Incorrect PIN. Please try again."
   - Vibration feedback

4. **Hint Displayed:**
   - "Forgot PIN?" is clicked
   - White translucent box appears with:
     - "Hint:"
     - "Your D.O.B"
   - Auto-hides after 5 seconds

**First-Time Setup Flow:**

```
┌─────────────────────────────┐
│                             │
│         Swee                │
│          JK                 │
│                             │
│      Set Your PIN           │
│ Create a 4-digit PIN to     │
│      secure your app        │
│                             │
│    ○  ○  ○  ○              │
│                             │
└─────────────────────────────┘

After entering first PIN:

┌─────────────────────────────┐
│                             │
│         Swee                │
│          JK                 │
│                             │
│    Confirm Your PIN         │
│ Enter your PIN again to     │
│         confirm             │
│                             │
│    ○  ○  ○  ○              │
│                             │
└─────────────────────────────┘
```

---

### 2. Home Screen (Placeholder)

**Visual Description:**

```
┌─────────────────────────────┐
│ [Royal Blue Gradient]       │
│                             │
│         Swee                │  ← Large, bold, white
│          JK                 │  ← Initials, white
│                             │
└─────────────────────────────┘
│                             │
│      Welcome!               │  ← Large, royal blue
│  Your journey awaits...     │  ← Gray text
│                             │
│ ┌─────────────────────────┐ │
│ │  📷  Gallery            │ │  ← Card, white background
│ │              Coming Soon│ │  ← Italic, gray
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │  💭  Quotes             │ │  ← Card, white background
│ │              Coming Soon│ │  ← Italic, gray
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │  🎵  Music              │ │  ← Card, white background
│ │              Coming Soon│ │  ← Italic, gray
│ └─────────────────────────┘ │
│                             │
│                             │
│ ┌─────────────────────────┐ │
│ │       Logout            │ │  ← Button, white bg,
│ └─────────────────────────┘ │     royal blue border
│                             │
└─────────────────────────────┘
```

**Features:**
- Clean, card-based layout
- Each card has shadow/elevation
- Cards are currently disabled (opacity 0.6)
- "Coming Soon" text on each card
- Logout button at bottom with royal blue styling

---

## Color Palette

### Primary Colors
- **Royal Blue:** `#4169E1`
- **Royal Blue Dark:** `#2952CC`
- **Royal Blue Light:** `#6B8EF5`

### Accent Colors
- **Sky Blue:** `#87CEEB`
- **White:** `#FFFFFF`
- **Background:** `#F8F9FB`

### Text Colors
- **Primary Text:** `#1A1A2E`
- **Secondary Text:** `#6B7280`
- **Light Text:** `#FFFFFF`

### Status Colors
- **Error:** `#EF4444`
- **Success:** `#10B981`

---

## Typography

### Font Sizes Used
- **App Name (Swee):** 40px (xxxl)
- **Initials (JK):** 32px (xxl)
- **Screen Titles:** 24px (xl)
- **Body Text:** 16px (md)
- **Small Text:** 14px (sm)
- **Footer:** 12px (xs)

### Font Weights
- **Bold:** App name, initials
- **Semibold:** Titles, buttons
- **Regular:** Body text

---

## Spacing System

All spacing follows the consistent system:
- **xs:** 4px
- **sm:** 8px
- **md:** 16px
- **lg:** 24px
- **xl:** 32px
- **xxl:** 48px

---

## Animations & Feedback

### PIN Input
1. **Focus Animation:**
   - Active box border animates to royal blue
   - Border thickness increases

2. **Error Animation:**
   - Shake animation (left-right-left-center)
   - Duration: 200ms
   - Vibration: 500ms

3. **Fill Animation:**
   - Dot fades in when PIN digit entered
   - Smooth transition

### Screen Transitions
- Fade transition between PIN screen and Home screen
- Smooth, professional feel

---

## Accessibility Features

1. **High Contrast:**
   - White text on royal blue gradient
   - Passes WCAG AA standards

2. **Touch Targets:**
   - All buttons minimum 44x44px
   - PIN boxes 60x60px (easy to tap)

3. **Feedback:**
   - Visual (color changes, animations)
   - Haptic (vibration on error)
   - Timed hints (auto-hide after 5s)

---

## Design Philosophy

The design follows these principles:

1. **Romantic & Elegant:** Royal blue evokes trust, love, loyalty
2. **Clean & Minimal:** Focus on content, not clutter
3. **Personal:** App name, initials prominently displayed
4. **Professional:** Smooth animations, consistent spacing
5. **Intuitive:** Clear visual hierarchy, obvious actions

---

## Next Phase Preview

### Phase 2 Screens (Coming Soon)

1. **Proposal Screen**
   - Full-screen romantic message
   - Two prominent buttons (Yes/No)
   - Decorative romantic elements

2. **Apology Screen**
   - Heartfelt apology message
   - Yes/No buttons
   - Soft, intimate styling

3. **Thank You Screen**
   - Gratitude message
   - Continue button
   - Celebratory feel

---

**Design Status:** ✅ Phase 1 Complete
**Next:** Phase 2 - Proposal & Apology Flow
