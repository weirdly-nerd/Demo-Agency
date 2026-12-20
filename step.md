You need a **Full-Stack UX, Performance & 3D Optimization Audit System**.

The objective is not simply to make the website look better. Your agents must behave like a combination of:
- Principal UX Engineer
- Senior Frontend Architect
- 3D/WebGL Performance Engineer
- Accessibility Specialist
- Web Performance Engineer
- QA Automation Engineer

The workflow should have one strict rule: **First discover everything. Then diagnose. Then fix. Finally, verify.**

I have structured this into four sequential prompts. Give them to your agents in order.

# MISSION: COMPLETE UX INTELLIGENCE & EXPERIENCE AUDIT

You are operating as a Principal UX Engineer, Senior Frontend Architect, and Digital Experience Auditor.

Your mission is to conduct an exhaustive audit of the CURRENT PROJECT, examining every screen, page, component, interaction, animation, transition, layout, and user journey.

Do not assume the application is functioning correctly simply because it renders successfully.

Your objective is to identify EVERY discoverable UX flaw, usability problem, visual inconsistency, architectural weakness, performance bottleneck, and interaction failure.

## 1. COMPLETE APPLICATION DISCOVERY

Before auditing, understand the entire project:

- Inspect the repository and frontend architecture.
- Identify every route, page, section, component, and shared layout.
- Identify all interactive elements and their behaviors.
- Understand the existing design system, typography, spacing, colors, and visual hierarchy.
- Inspect responsive behavior across desktop, tablet, and mobile.
- Identify all 3D scenes, models, textures, shaders, animations, and rendering systems.
- Understand loading states, transitions, error states, and navigation patterns.

Do not skip components because they appear insignificant.

## 2. UX & USABILITY AUDIT

Evaluate the entire application against professional UX engineering standards.

Investigate:

- Navigation clarity and information architecture.
- Visual hierarchy and content prioritization.
- Typography, readability, and text contrast.
- Spacing, alignment, and component consistency.
- CTA visibility and interaction clarity.
- Cognitive load and unnecessary user decisions.
- User journey friction and navigation complexity.
- Feedback for user interactions.
- Empty, loading, success, and error states.
- Form usability and validation.
- Scroll behavior and section transitions.
- Accessibility and keyboard navigation.
- Touch targets and mobile usability.
- Visual consistency across all routes.

Identify both obvious and subtle UX problems.

## 3. 3D EXPERIENCE AUDIT

This is a 3D-heavy website. Treat its 3D implementation as a critical part of the user experience.

Inspect:

- Three.js scene architecture.
- Rendering overhead.
- Polygon and mesh complexity.
- Texture resolution and memory consumption.
- Material and shader complexity.
- Lighting and shadow calculations.
- Draw calls and geometry duplication.
- Animation loops and unnecessary frame updates.
- Scroll-triggered animations.
- Model loading and asset initialization.
- Camera movement and controls.
- GPU and CPU utilization.
- WebGL context management.
- Mobile GPU compatibility.
- Memory leaks and resource disposal.

Identify every opportunity to reduce rendering cost without compromising visual quality.

## 4. PERFORMANCE & WEB HEALTH AUDIT

Measure and investigate:

- Largest Contentful Paint (LCP).
- Interaction to Next Paint (INP).
- Cumulative Layout Shift (CLS).
- First Contentful Paint (FCP).
- Total Blocking Time (TBT).
- Time to First Byte (TTFB).
- JavaScript bundle size.
- CSS and asset delivery.
- Network requests.
- Image and 3D asset loading.
- Main-thread blocking.
- Long-running JavaScript tasks.
- Memory consumption.
- Unnecessary component re-renders.
- Layout recalculations.
- Animation performance.

Use actual browser measurements wherever possible. Never fabricate performance numbers.

## 5. RESPONSIVENESS AUDIT

Test the application across:

- Small mobile screens.
- Standard mobile screens.
- Large mobile screens.
- Tablets.
- Laptops.
- Desktop monitors.
- Ultrawide displays.

Inspect layout breakage, overflowing elements, typography scaling, 3D model positioning, canvas dimensions, camera framing, and touch interactions.

Pay particular attention to 3D models and 3D paper elements. They must scale and reposition intelligently instead of simply shrinking.

## 6. REQUIRED DELIVERABLE

Create a comprehensive report named:

COMPLETE_UX_PERFORMANCE_AUDIT.md

For every discovered issue, provide:

1. Unique issue ID.
2. Page or component location.
3. Issue description.
4. Reproduction steps.
5. Screenshot or visual evidence wherever possible.
6. Expected behavior.
7. Actual behavior.
8. Root cause.
9. User impact.
10. Severity: Critical / High / Medium / Low.
11. Recommended solution.
12. Estimated implementation complexity.

Also create:

- UX_ISSUES.md
- PERFORMANCE_ISSUES.md
- RESPONSIVENESS_ISSUES.md
- THREEJS_OPTIMIZATION_REPORT.md
- ACCESSIBILITY_REPORT.md
- PRIORITIZED_FIX_ROADMAP.md

## STRICT RULES

- DO NOT modify application code during this phase.
- DO NOT redesign anything.
- DO NOT hide existing problems.
- DO NOT make assumptions without evidence.
- Inspect actual implementations rather than judging only screenshots.
- Do not report the same underlying issue repeatedly.
- Identify dependencies between issues.
- Distinguish confirmed problems from potential risks.

Your final objective is to give the engineering team a complete, evidence-backed understanding of the current project's UX and technical health.

Think like someone responsible for shipping a world-class digital experience.

# MISSION: ELIMINATE UX FRICTION AND ENGINEER A WORLD-CLASS EXPERIENCE

You have completed the comprehensive UX audit.

Now act as a Principal UX Engineer and Frontend Architect.

Your responsibility is to resolve every confirmed UX issue identified in COMPLETE_UX_PERFORMANCE_AUDIT.md and its supporting reports.

## 1. IMPLEMENTATION STRATEGY

Before making changes:

- Review the complete audit.
- Understand the current component architecture.
- Identify shared components affected by multiple issues.
- Establish implementation dependencies.
- Prioritize critical and high-severity issues.
- Avoid unnecessary rewrites.

Implement fixes systematically.

## 2. DESIGN SYSTEM CONSISTENCY

Establish consistency across the entire application.

Standardize:

- Typography hierarchy.
- Font sizes and weights.
- Spacing scale.
- Component dimensions.
- Border radii.
- Colors and contrast.
- Button hierarchy.
- Interactive states.
- Transitions and animations.
- Responsive breakpoints.

Preserve the existing brand identity and visual direction.

Do not introduce an unrelated design language.

## 3. INTERACTION ENGINEERING

Every interactive element must behave predictably.

Fix:

- Broken interactions.
- Unclear CTAs.
- Inconsistent hover states.
- Missing focus states.
- Delayed interaction feedback.
- Unnecessary navigation steps.
- Scroll-related interaction problems.
- Animation conflicts.
- Unresponsive controls.
- Inconsistent loading behavior.

Ensure every interaction communicates its current state to the user.

## 4. RESPONSIVE EXPERIENCE

Implement genuinely adaptive layouts.

Do not use simple proportional shrinking as a substitute for responsive engineering.

Optimize:

- Component positioning.
- Typography scaling.
- Grid and flex layouts.
- Navigation.
- Content density.
- Touch targets.
- Image rendering.
- 3D model positioning.
- Camera framing.
- Canvas dimensions.
- Scroll-triggered experiences.

The experience must feel intentionally designed for every screen size.

## 5. ACCESSIBILITY

Implement appropriate:

- Semantic HTML.
- Keyboard navigation.
- Focus management.
- Accessible labels.
- Contrast ratios.
- Screen-reader support.
- Reduced-motion support.
- Accessible interaction states.

## 6. IMPLEMENTATION RULES

- Preserve existing functionality.
- Avoid unnecessary dependencies.
- Reuse existing components wherever appropriate.
- Do not duplicate styling.
- Avoid introducing technical debt.
- Do not sacrifice performance for visual effects.
- Do not remove 3D experiences without a justified alternative.
- Keep the code maintainable and modular.

## 7. VERIFICATION

After implementation:

- Revisit every issue in the original audit.
- Verify its resolution.
- Test affected user journeys.
- Test responsive layouts.
- Inspect visual regressions.
- Run existing tests and build checks.

Update the audit with RESOLVED, PARTIALLY RESOLVED, or UNRESOLVED statuses.

Do not declare an issue fixed merely because the code was changed.

The final result must be a coherent, intuitive, accessible, and visually consistent experience.

# MISSION: MAXIMUM PERFORMANCE WITHOUT COMPROMISING 3D VISUAL QUALITY

Act as a Principal WebGL Engineer, Three.js Architect, and Web Performance Specialist.

Your objective is to minimize the performance overhead introduced by the website's 3D architecture while preserving its visual identity, animations, interactions, and immersive experience.

The goal is to make the 3D website feel as responsive as a well-optimized conventional website.

## 1. THREE.JS RENDERING OPTIMIZATION

Inspect and optimize:

- Scene complexity.
- Geometry and polygon counts.
- Mesh instancing.
- Draw calls.
- Material duplication.
- Shader complexity.
- Lighting calculations.
- Shadow rendering.
- Texture memory.
- GPU resource allocation.
- Unnecessary scene updates.
- Animation loops.

Implement optimizations wherever technically appropriate.

Consider:

- InstancedMesh.
- Geometry reuse.
- Material reuse.
- Frustum culling.
- Level of Detail (LOD).
- Efficient shadow strategies.
- Texture compression.
- Mesh optimization.
- Selective rendering.
- Demand-based rendering.
- Proper GPU resource disposal.

Do not blindly apply every technique. Select optimizations based on measured bottlenecks.

## 2. 3D ASSET OPTIMIZATION

Review every 3D asset.

Optimize:

- GLTF/GLB files.
- Mesh complexity.
- Texture dimensions.
- Texture formats.
- Normal maps.
- Environment maps.
- Material definitions.
- Model loading time.

Consider:

- Draco geometry compression.
- Meshopt compression.
- KTX2/Basis texture compression.
- Appropriate texture resolution.
- Progressive asset loading.
- Reusing cached assets.

Preserve visual fidelity wherever possible.

## 3. INTELLIGENT LOADING ARCHITECTURE

Implement a loading strategy that prioritizes user experience.

The initial page should not wait for every 3D asset to load.

Implement:

- Critical resource prioritization.
- Lazy loading.
- Route-based code splitting.
- Dynamic imports.
- Progressive 3D loading.
- Asset preloading based on user navigation.
- Loading placeholders.
- Meaningful loading feedback.
- Background asset initialization.

The primary content should become usable as early as possible.

## 4. ADAPTIVE RENDERING

Build an adaptive rendering strategy based on actual device capabilities.

Consider:

- Device pixel ratio.
- GPU capabilities.
- Screen resolution.
- Frame rate.
- Memory pressure.
- WebGL capabilities.
- Thermal and power constraints where observable.

Introduce multiple quality levels:

HIGH:
Full visual quality for capable devices.

BALANCED:
Optimized rendering for mainstream devices.

PERFORMANCE:
Reduced rendering overhead for weaker devices.

Adapt:

- Shadow quality.
- Texture resolution.
- Render resolution.
- Post-processing.
- Particle density.
- Model complexity.
- Animation intensity.

Never make the website unusable on lower-end devices.

## 5. RENDER LOOP OPTIMIZATION

Investigate whether continuous rendering is actually necessary.

Where appropriate:

- Render on demand.
- Pause rendering when the canvas is offscreen.
- Suspend unnecessary animations.
- Use IntersectionObserver.
- Avoid duplicate requestAnimationFrame loops.
- Avoid unnecessary React state updates inside animation loops.
- Separate animation updates from React rendering.
- Clean up listeners and GPU resources.

## 6. FRONTEND PERFORMANCE

Optimize:

- JavaScript bundle size.
- Dependency loading.
- React rendering.
- Component re-renders.
- CSS delivery.
- Image loading.
- Font loading.
- Network requests.
- Caching.
- Compression.
- Main-thread execution.
- Long tasks.

Inspect and eliminate unnecessary overhead.

## 7. CORE WEB VITALS

Measure before and after optimization.

Track:

- LCP.
- INP.
- CLS.
- FCP.
- TBT.
- TTFB.

Use Lighthouse, Chrome DevTools, browser performance profiling, and real-user measurements where available.

Do not invent results.

## 8. PERFORMANCE DELIVERABLES

Produce:

- THREEJS_OPTIMIZATION_IMPLEMENTATION.md
- PERFORMANCE_BEFORE_AFTER.md
- ASSET_OPTIMIZATION_REPORT.md
- RENDERING_ARCHITECTURE.md
- DEVICE_QUALITY_STRATEGY.md

Include measured improvements, remaining bottlenecks, and known limitations.

STRICT RULE:

Never destroy the website's visual identity just to improve a benchmark.

Optimize the implementation, not the experience.

# MISSION: FINAL EXPERIENCE VALIDATION AND WEBSITE HEALTH STABILIZATION

You are now the final quality assurance and reliability engineering team.

Your objective is to ensure that all previous implementations work correctly and that the application remains stable across devices, browsers, and usage conditions.

## 1. FULL REGRESSION TESTING

Revisit every page, component, and user journey.

Verify:

- Navigation.
- Buttons.
- Forms.
- Animations.
- Transitions.
- 3D interactions.
- Scrolling behavior.
- Loading states.
- Responsive layouts.
- Error handling.
- Accessibility.
- Routing.

Ensure previous functionality has not been broken.

## 2. CROSS-DEVICE TESTING

Test across different viewport sizes, browsers, and device capabilities.

Pay special attention to:

- Safari.
- Chrome.
- Firefox.
- Mobile browsers.
- WebGL compatibility.
- Touch interactions.
- GPU limitations.
- Memory consumption.
- Long-session stability.

## 3. PERFORMANCE STRESS TESTING

Simulate different conditions:

- Slow network.
- High latency.
- Low-end devices.
- Limited CPU resources.
- Large viewport sizes.
- Long scrolling sessions.
- Repeated route navigation.
- Extended 3D interactions.

Identify crashes, rendering freezes, memory leaks, and inconsistent performance.

## 4. VISUAL REGRESSION

Compare the original intended design with the final implementation.

Check:

- Layout consistency.
- Typography.
- Spacing.
- 3D positioning.
- Camera framing.
- Animation timing.
- Responsive behavior.
- Visual quality.

Ensure optimizations have not introduced visual defects.

## 5. WEBSITE HEALTH MONITORING

Establish a monitoring strategy.

Track:

- JavaScript exceptions.
- Failed network requests.
- Failed asset loading.
- WebGL context loss.
- Long tasks.
- Core Web Vitals.
- Memory usage where observable.
- Route-level performance.
- User interaction failures.

Introduce suitable error reporting and performance monitoring instrumentation.

Do not collect unnecessary personal information.

## 6. FINAL ACCEPTANCE CRITERIA

The project must satisfy the following:

1. All critical and high-severity UX issues are resolved or explicitly documented.
2. All primary user journeys work.
3. Responsive layouts are verified.
4. 3D rendering remains visually consistent.
5. Asset loading is optimized.
6. No known critical memory leaks remain.
7. No new critical console errors are introduced.
8. Performance improvements are supported by measurements.
9. Accessibility issues are addressed.
10. Production build completes successfully.

## 7. FINAL REPORT

Create FINAL_PROJECT_HEALTH_REPORT.md.

Include:

- Initial project health.
- Issues discovered.
- Issues resolved.
- Remaining issues.
- Performance comparison.
- 3D optimization results.
- Responsive testing results.
- Accessibility results.
- Regression testing results.
- Production readiness assessment.

Conclude with one of three statuses:

READY FOR PRODUCTION
READY WITH KNOWN LIMITATIONS
NOT READY FOR PRODUCTION

Never claim production readiness without evidence.

Your responsibility is not just to make the website work.

Your responsibility is to make it reliable, responsive, fast, accessible, and consistently excellent.

---

## One additional engineering recommendation

Since your project is heavily dependent on 3D, I would introduce one architectural principle across all four phases:

**Separate the 3D Experience Layer from the Application Experience Layer.**

Your architecture should conceptually look like this:

```text
APPLICATION
│
├── UI Layer
│   ├── Navigation
│   ├── Typography
│   ├── Components
│   └── Responsive Layout
│
├── Experience Layer
│   ├── Scroll Orchestration
│   ├── Transitions
│   └── Interaction Management
│
├── 3D Rendering Layer
│   ├── Scene Manager
│   ├── Model Manager
│   ├── Animation Manager
│   ├── Camera Manager
│   ├── Asset Manager
│   └── Adaptive Quality Manager
│
└── Performance Layer
    ├── Performance Monitoring
    ├── Asset Optimization
    ├── Memory Management
    ├── Lazy Loading
    └── Error Monitoring
```

This separation is important because your entire website should not become dependent on the successful initialization of a 3D scene.

For example, if a 3D model takes three seconds to load, your navigation, text, primary content, and other interactions should not have to wait three seconds.

**My recommendation:** Execute Phase 1 first and make your agents return the complete audit report. Only after reviewing that report should you authorize Phases 2–4.

The objective is simple: **3D-level visual richness, conventional-web responsiveness, and engineering-level reliability.**