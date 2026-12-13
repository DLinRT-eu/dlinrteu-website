# Restore the homepage orbit animation

## Confirmed findings

- The seven coloured balls animate in the current desktop preview when reduced motion is off; their positions changed during the browser check.
- With reduced motion enabled, the animation is removed without a fallback position. All seven balls occupy the centre and disappear behind the higher-layer logo. This reproduces the reported overlap, although I cannot confirm the setting on your device.
- The balls and rings use different geometry: balls use container-relative CSS translations, while rings use SVG coordinates and independently rotate. Their paths therefore do not consistently align.
- The mobile preview also runs the animation, but the fixed-size logo and balls have little clearance around the inner orbit.

## Changes

1. Give every ball an explicit starting position on its orbit, independent of animation. Reduced-motion visitors will see separated, stationary balls—not a pile behind the logo.
2. Use a shared coordinate system for the rings and balls, with matching elliptical paths. Animate the balls continuously around the centre and animate the ring pattern without rotating its ellipse away from those paths.
3. Keep the central logo, existing task colours, category links and overall homepage layout. Adjust only orbit sizing and layering where needed to prevent the balls from disappearing beneath the logo, including on phones.
4. Preserve reduced-motion preferences rather than forcing movement. Ensure the decorative motion within this illustration also respects that preference.

## Verification

- Check desktop and phone layouts in the running preview.
- Confirm all seven balls change position with normal motion and stay on their intended rings throughout a cycle.
- Confirm reduced-motion balls retain distinct static positions outside the logo.
- Check ball/logo clearance, clipping, and category-link navigation.
- Check the latest build results after the changes.

## Technical scope

Limit changes to `src/components/homepage/OrbitHero.tsx` and closely related animation styling or positioning helpers if needed. Use a single source of orbit geometry for animated and static positions. No catalogue, evidence, sign-in, security or data changes.
