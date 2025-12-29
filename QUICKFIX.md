# Quick Fix for Path Alias Issue

## Problem
The `@/` path alias is not being recognized by Webpack/React Scripts.

## Solution Options

### Option 1: Use Relative Paths (Recommended - Quickest)
Replace all `@/` imports with relative paths:

```javascript
// Instead of:
import { Button } from '@/components/ui/button';
import { mockCourses } from '@/mockData';

// Use:
import { Button } from '../components/ui/button';  // adjust ../ based on file location
import { mockCourses } from '../mockData';
```

### Option 2: Fix jsconfig.json (Alternative)
The jsconfig.json exists but may need adjustment. Try changing:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### Option 3: Install CRACO (Most Complete)
Create React App Configuration Override:

```bash
npm install @craco/craco
```

Then create `craco.config.js`:
```javascript
const path = require('path');

module.exports = {
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
};
```

Update package.json scripts:
```json
"scripts": {
  "start": "craco start",
  "build": "craco build"
}
```

## Current Errors (15 total)
All errors are related to @ path alias not resolving:
- `@/components/ui/button`
- `@/utils`
- `@/mockData`

## Files That Need Updating
1. src/components/home/CTASection.jsx
2. src/components/home/FeaturedCourses.jsx
3. src/components/home/HeroSection.jsx
4. src/components/home/SkillsSection.jsx
5. src/components/home/TestimonialsSection.jsx
6. src/components/shared/Footer.jsx
7. src/components/shared/Navbar.jsx
8. src/pages/About.jsx

## Recommended Action
Use relative paths for now to get app running quickly. We can refactor to use @ alias later with CRACO if needed.
