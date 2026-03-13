# Technical Specification: Uzbekistan SDG 2030

## Component Inventory

### shadcn/ui Components
- None required (pure custom implementation for Apple-style design)

### Custom Components
1. **Header** - Fixed glassmorphism header with language toggle
2. **Hero** - Full-screen hero section
3. **ContentSection** - Reusable 50/50 split section component
4. **Footer** - Simple footer

### Custom Hooks
1. **useLanguage** - Language state management (UZ/EN)
2. **useScrollReveal** - IntersectionObserver for scroll animations

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Page load fade-in | CSS + JS | CSS transitions with JS-triggered classes | Low |
| Scroll reveal (float up) | IntersectionObserver | Native API with CSS transitions | Medium |
| Image hover scale | CSS | transform: scale() with transition | Low |
| Language toggle | React State | Conditional rendering with fade transition | Low |
| Staggered reveals | CSS | animation-delay on child elements | Low |

## Animation Library Choices

**Primary: Native CSS + IntersectionObserver**
- No external animation libraries needed
- Use CSS transitions for all animations
- IntersectionObserver for scroll-triggered reveals
- Cubic-bezier easing: `cubic-bezier(0.23, 1, 0.32, 1)`

## Project File Structure

```
/mnt/okcomputer/output/app/
├── src/
│   ├── sections/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ContentSection.tsx
│   │   └── Footer.tsx
│   ├── hooks/
│   │   ├── useLanguage.ts
│   │   └── useScrollReveal.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── public/
│   └── images/
├── index.html
└── ...config files
```

## Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

## Technical Notes

### Scroll Reveal Implementation
```typescript
// useScrollReveal hook
const useScrollReveal = (options = {}) => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.2, ...options });
    
    // Observe elements...
  }, []);
};
```

### CSS Animation Classes
```css
.reveal-element {
  opacity: 0;
  transform: translateY(60px);
  transition: opacity 1s cubic-bezier(0.23, 1, 0.32, 1),
              transform 1s cubic-bezier(0.23, 1, 0.32, 1);
}

.reveal-element.revealed {
  opacity: 1;
  transform: translateY(0);
}
```

### Language Toggle
- Store language in React state
- Use data attributes for text content
- Toggle visibility with CSS opacity
- No page reload required
