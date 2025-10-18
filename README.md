# Leaflet SSR Issues

## Issue 1: Map Client Window Undefined Error

**Problem:** Map client throws `window is not defined` error on initial load.

- Error occurs during first page load only
- Indicates attempt to access browser globals during SSR
- Leaflet library expects `window` object which doesn't exist in Node.js environment

## Issue 2: SSR False Configuration

**Status:** ✓ Works as expected

- Setting `ssr: false` in dynamic import resolves the issue
- Component renders client-side only, bypassing SSR
- No `window` errors occur

## Issue 3: SSR 'data-only' Mode Inconsistency

**Problem:** `ssr: 'data-only'` mode breaks during client-side navigation but works on page refresh.

- Initial page load (refresh): Works correctly
- Client-side navigation (Next.js routing): Breaks/errors
- Suggests hydration mismatch or routing transition issue
- Likely related to how Next.js handles component state during navigation vs. fresh page loads
- May indicate missing key props or improper cleanup between route changes
