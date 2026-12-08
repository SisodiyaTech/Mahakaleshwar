# MAHAKAL --- Beyond Time

### Immersive Spiritual & Travel Experience for Ujjain

> **Project type:** Agency showcase / concept website\
> **Concept:** A cinematic, scroll-driven digital experience that
> introduces visitors to Mahakaleshwar Jyotirlinga and helps them
> explore darshan information, places to visit, and accommodation in
> Ujjain.\
> **Important:** This is an independent showcase concept, not an
> official temple website. Do not imply affiliation with the temple or
> government.

------------------------------------------------------------------------

## 1. Project Vision

Build a premium, immersive website for **Mahakaleshwar Temple, Ujjain**.
The first impression should feel cinematic and atmospheric, with a
background image sequence controlled by scrolling. As visitors move down
the page, the visuals should transition smoothly while meaningful
content introduces Mahakal and Ujjain.

The website should combine:

-   Cinematic storytelling and scroll-driven visuals.
-   Useful visitor information about darshan and Bhasma Aarti.
-   A guide to Mahakal Lok and nearby spiritual destinations.
-   Accommodation, food, and local travel information.
-   A polished, responsive experience across desktop, tablet, and
    mobile.

## 2. Design Direction

### Visual identity

-   **Mood:** Spiritual, timeless, cinematic, calm, premium.
-   **Primary background:** Deep charcoal / near-black.
-   **Accent:** Antique gold.
-   **Supporting colors:** Warm ivory, muted stone, dark brown.
-   **Typography:** Elegant serif for large editorial headings; clean
    sans-serif for body text and interface labels.
-   **Layout:** Large imagery, generous whitespace, editorial
    composition, occasional asymmetric grids.
-   **Navigation:** Minimal, fixed or floating navigation with clear
    section links.
-   **Motion:** Smooth and deliberate. Avoid excessive animation that
    distracts from the content.

### Suggested color palette

  Purpose                Color
  ---------------------- -----------
  Main background        `#10100F`
  Secondary background   `#1C1A17`
  Antique gold           `#C6A66B`
  Warm ivory             `#F4EFE5`
  Muted text             `#A9A39A`

------------------------------------------------------------------------

## 3. Website Sections & Content

### 01 --- Cinematic Hero

**Purpose:** Create a memorable first impression.

Include: - Full-screen Mahakaleshwar / Ujjain visual. - Frame-by-frame
background animation controlled by scroll. - Main title: **MAHAKAL ---
Beyond Time** - Supporting line: *An immersive spiritual journey through
the heart of Ujjain.* - Primary action: **Explore the Experience** -
Small scroll indicator. - Minimal navigation: Home, Bhasma Aarti,
Explore, Stay, Travel Guide.

**Animation:** As the visitor scrolls, the image sequence advances
smoothly. Text can fade or move subtly, without competing with the main
visual.

### 02 --- About Mahakaleshwar

**Purpose:** Introduce the temple and its significance.

Include: - Short, carefully verified introduction. - A few key facts
presented as editorial highlights. - Large temple photography. - A link
to a reliable source for further information.

**Animation:** Image reveal, subtle parallax, and restrained text
transitions.

### 03 --- Bhasma Aarti

**Purpose:** Help visitors understand the ritual and find reliable
booking information.

Include: - What Bhasma Aarti is. - Timings, entry rules, eligibility,
and visitor instructions only after verification. - What visitors should
know before attending. - A clear **Official Booking / Information** link
pointing to the verified official source. - A note that schedules and
rules may change.

**Important:** Do not create a fake ticket checkout or suggest that this
demo can issue valid tickets. If showing a booking interface for design
purposes, label it clearly as **Demo UI --- Not a real booking**.

### 04 --- Mahakal Lok

**Purpose:** Showcase the architecture and visitor experience.

Include: - A short introduction. - Photo gallery with captions. -
Notable sculptures, corridors, and visual highlights, with verified
descriptions. - Visitor tips and a map/location link.

**Animation:** Horizontal gallery, image masks, or scroll-triggered
image reveals.

### 05 --- Explore Spiritual Ujjain

**Purpose:** Help visitors discover nearby places.

Potential destinations: - Ram Ghat - Harsiddhi Mata Temple - Kal Bhairav
Temple - Mangalnath Temple - Sandipani Ashram

For each destination, include: - Short description. - A relevant
photograph. - Location/map link. - Approximate distance or travel time
only when checked against a reliable map source.

**Animation:** Editorial destination cards, staggered reveals, and an
interactive map if useful.

### 06 --- Stay in Ujjain

**Purpose:** Help visitors explore accommodation options.

Include: - Hotels, guest houses, and dharamshalas. - Location and
distance from the temple, where verified. - Price range only when
current and sourced. - Amenities, contact details, and official
website/booking links where available. - Filters such as budget,
distance, and accommodation type if implementing interactive UI.

**Important:** Clearly label sample listings and sample prices. Do not
invent real availability, ratings, reviews, or booking confirmations.

### 07 --- Food & Local Essentials

Include: - Nearby food options and local specialties. - Transport
options such as auto, taxi, and local public transport. - Parking and
visitor facilities where verified. - Useful visitor reminders.

### 08 --- Darshan / Ujjain Trip Planner

**Purpose:** Make the demo more useful than a static information page.

Include a simple sample itinerary: - One-day Ujjain visit. - Two-day
Ujjain visit. - Suggested places in a sensible order. - A reminder to
verify timings and local conditions before travelling.

This can be a front-end-only interactive planner. Clearly mark any
sample itinerary as a suggested plan, not an official schedule.

### 09 --- Footer

Include: - Quick navigation links. - Official information links. -
Contact / project credits. - Social links only if real. - Disclaimer:
**Independent concept project. Not affiliated with or endorsed by Shri
Mahakaleshwar Temple or any government authority. Information should be
verified with official sources before travel.**

------------------------------------------------------------------------

## 4. Animation & Interaction Technology

Use the following tools for the cinematic experience.

  -----------------------------------------------------------------------
  Technology                          Role in this project
  ----------------------------------- -----------------------------------
  **GSAP**                            Main animation library for
                                      controlled, polished motion.

  **GSAP ScrollTrigger**              Connect animations and timelines to
                                      the user's scroll position.

  **HTML Canvas**                     Draw and render image-sequence
                                      frames efficiently in the hero
                                      section.

  **Image Sequence Animation**        Convert an exported video into
                                      numbered image frames and display
                                      the correct frame based on scroll
                                      progress.

  **Lenis**                           Provide smooth scrolling; integrate
                                      carefully with GSAP's ticker /
                                      ScrollTrigger update flow.

  **Three.js (optional)**             Add real-time 3D objects, camera
                                      movement, or WebGL effects only if
                                      the design genuinely needs them.
  -----------------------------------------------------------------------

### Recommended animation plan

1.  Prepare a short, high-quality source video of the temple or an
    appropriate visual.
2.  Export it into a numbered sequence of optimized images, for example
    `frame_0001.webp`, `frame_0002.webp`, and so on.
3.  Preload the first frames and progressively load the remaining
    frames.
4.  Use a Canvas element to draw the current frame.
5.  Use GSAP ScrollTrigger to map scroll progress to the frame index.
6.  Use Lenis for smooth scrolling and synchronize it with GSAP.
7.  Add small parallax, text reveals, and section transitions where they
    support the story.
8.  Consider Three.js only for optional 3D elements; it is not required
    for the frame-by-frame hero.

### Animation principles

-   Keep the hero animation tied to scroll progress rather than playing
    as an uncontrolled background video.
-   Use `requestAnimationFrame` for efficient canvas rendering.
-   Preserve the image aspect ratio and use a suitable cover/crop
    strategy.
-   Avoid loading every large frame at once on mobile.
-   Provide a poster/fallback image if animation assets fail to load.
-   Respect reduced-motion preferences and provide a simpler experience
    for users who prefer less motion.
-   Avoid scroll hijacking; the page should remain easy to navigate.
-   Keep text readable over moving imagery with a subtle overlay.

------------------------------------------------------------------------

## 5. Suggested Frontend Stack

-   **React + Vite** --- application structure and development.
-   **Tailwind CSS** --- responsive styling and design system.
-   **GSAP + ScrollTrigger** --- scroll-linked animations and timelines.
-   **Lenis** --- smooth scrolling.
-   **Canvas API** --- frame-by-frame image rendering.
-   **Three.js** --- optional 3D/WebGL features.
-   **React Router** --- only if the experience is split into multiple
    routes.

For this showcase, a front-end-only implementation is enough. Use
clearly identified sample content where real data or integrations are
not available.

------------------------------------------------------------------------

## 6. Suggested Component Structure

``` text
src/
├── assets/
│   ├── images/
│   ├── videos/
│   └── image-sequence/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── SectionHeading.jsx
│   ├── ImageSequenceCanvas.jsx
│   ├── DestinationCard.jsx
│   └── StayCard.jsx
├── sections/
│   ├── HeroSection.jsx
│   ├── AboutMahakal.jsx
│   ├── BhasmaAarti.jsx
│   ├── MahakalLok.jsx
│   ├── ExploreUjjain.jsx
│   ├── StaySection.jsx
│   ├── FoodAndTravel.jsx
│   └── TripPlanner.jsx
├── hooks/
│   └── useLenis.js
├── data/
│   ├── destinations.js
│   └── stays.js
├── pages/
│   └── Home.jsx
├── App.jsx
└── main.jsx
```

This is a suggested structure, not a strict requirement. Keep animation
logic reusable and clean up GSAP timelines, ScrollTriggers, and event
listeners when components unmount.

------------------------------------------------------------------------

## 7. Performance & Accessibility Checklist

-   Use WebP or AVIF frames where supported.
-   Resize and compress frames before adding them to the project.
-   Test image-sequence dimensions and total asset size before choosing
    the frame count.
-   Load the first frame quickly; lazy-load or progressively load later
    frames.
-   Use responsive image dimensions and a mobile-friendly fallback.
-   Avoid unnecessary React re-renders on every scroll update; draw
    frames directly to Canvas.
-   Use semantic HTML, keyboard-accessible controls, and visible focus
    states.
-   Maintain sufficient text contrast.
-   Add meaningful alt text to informative images.
-   Support `prefers-reduced-motion`.
-   Test on mid-range Android phones and slower connections, not only a
    powerful desktop.

------------------------------------------------------------------------

## 8. Content Accuracy & Demo Rules

Because this project concerns a real religious destination:

-   Verify temple information, ritual details, timings, rules, and
    booking links from official sources.
-   Do not invent ticket prices, availability, hotel ratings, reviews,
    distances, or contact details.
-   Mark placeholder data as **Sample**, **Illustrative**, or **Demo**.
-   Do not use temple or government branding in a way that implies
    official ownership.
-   Use photographs and video that you own, have permission to use, or
    are licensed for the intended use.
-   Keep official links clearly distinguishable from demo interactions.

------------------------------------------------------------------------

## 9. Build Priority

### Phase 1 --- Core experience

-   [ ] Set up React, Vite, and Tailwind CSS.
-   [ ] Create the visual design system and responsive navbar.
-   [ ] Build the cinematic hero.
-   [ ] Export and optimize the image sequence.
-   [ ] Render frames on Canvas.
-   [ ] Connect scroll progress using GSAP ScrollTrigger.
-   [ ] Integrate Lenis scrolling.

### Phase 2 --- Website content

-   [ ] Add About Mahakaleshwar.
-   [ ] Add Bhasma Aarti information.
-   [ ] Add Mahakal Lok gallery.
-   [ ] Add Explore Ujjain destinations.
-   [ ] Add Stay in Ujjain.
-   [ ] Add Food & Local Essentials.
-   [ ] Add the sample trip planner.
-   [ ] Add footer and independent-project disclaimer.

### Phase 3 --- Polish

-   [ ] Add subtle section transitions and parallax.
-   [ ] Add mobile-specific animation behavior.
-   [ ] Add reduced-motion fallback.
-   [ ] Optimize images, fonts, and loading.
-   [ ] Test responsiveness, accessibility, and performance.
-   [ ] Verify every factual claim and external link.

------------------------------------------------------------------------

## 10. Final Experience Goal

The visitor should feel that they are entering a visual journey, not
browsing a generic tourism template.

**The hero creates the emotion. The story builds the connection. The
travel information makes the website useful.**

The final result should demonstrate the agency's ability to combine
visual storytelling, modern frontend engineering, performance, and
thoughtful user experience.
