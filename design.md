# Investment App - Interface Design Plan

## Overview
A professional, minimalist dark-themed mobile investment app with a focus on clarity, simplicity, and quick access to key investment metrics.

## Screen List

1. **Home / Dashboard** - Central hub showing investment overview
2. **Investments** - Detailed list of all investments with performance
3. **Settings** - App configuration and preferences

## Primary Content and Functionality

### Home / Dashboard Screen
**Purpose:** Provide a quick snapshot of the user's investment portfolio at a glance.

**Key Metrics:**
- Total Invested Amount (large, prominent display)
- Number of Active Investments (count badge)
- Overall Portfolio Performance (percentage change with color indicator)
- Quick action buttons for common tasks

**Layout:**
- Header with app title and settings icon
- Large card displaying total invested amount
- Two smaller metric cards: investment count and performance
- Recent activity or quick stats section
- Bottom tab navigation

### Investments Screen
**Purpose:** Display detailed list of all investments with individual performance metrics.

**Content:**
- List of investments with:
  - Investment name/symbol
  - Current value
  - Gain/loss (with color: green for gains, red for losses)
  - Percentage change
  - Quick action menu (edit, delete, view details)

**Functionality:**
- Scroll through all investments
- Tap to view detailed investment info
- Swipe actions for quick operations

### Settings Screen
**Purpose:** User preferences and app configuration.

**Options:**
- Theme toggle (light/dark)
- Currency selection
- Notification preferences
- About section

## Key User Flows

### Flow 1: View Portfolio Overview
1. User opens app → Home screen loads
2. Sees total invested amount, investment count, and performance
3. Can tap on any metric to drill down into details

### Flow 2: Browse Investments
1. User taps "Investments" tab
2. Sees list of all investments
3. Taps on an investment to view detailed information
4. Can edit or delete investment

### Flow 3: Access Settings
1. User taps settings icon or Settings tab
2. Can toggle theme, change currency, manage notifications
3. Changes persist automatically

## Color Choices

### Dark Theme (Primary)
- **Background:** `#151718` (very dark gray, almost black)
- **Surface:** `#1e2022` (slightly lighter for cards)
- **Primary Accent:** `#00d9ff` (bright cyan - investment/growth indicator)
- **Text Primary:** `#ecedee` (light gray for main text)
- **Text Secondary:** `#9ba1a6` (muted gray for secondary text)
- **Success:** `#22c55e` (green for gains)
- **Error:** `#ef4444` (red for losses)
- **Border:** `#334155` (subtle dividers)

### Typography
- **Headlines:** Bold, large (24-32px)
- **Body Text:** Regular, medium (14-16px)
- **Labels:** Small, regular (12-14px)

## Design Principles

1. **Minimalist:** Remove unnecessary elements, focus on data
2. **Professional:** Use clean lines, consistent spacing, and professional color palette
3. **Dark Theme:** Reduce eye strain, modern aesthetic
4. **One-Handed Usage:** All interactive elements within thumb reach
5. **Clear Hierarchy:** Most important information is most prominent
6. **Accessibility:** High contrast ratios, readable font sizes

## Spacing & Layout
- Padding: 16px standard, 24px for major sections
- Gap between elements: 12px (small), 16px (medium), 24px (large)
- Border radius: 12px for cards, 8px for smaller elements
- Shadow: Subtle elevation for cards (dark theme appropriate)

## Interaction Feedback
- Button press: Scale to 0.97 with light haptic feedback
- Card tap: Opacity change to 0.7
- Swipe actions: Smooth animation with confirmation
