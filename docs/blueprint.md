# **App Name**: HOMEDREAMINTERIO

## Core Features:

- Homepage & Responsive Layout: Display a captivating hero section with full viewport height, a comprehensive services showcase, curated portfolio highlights, compelling client testimonials, and clear call-to-action buttons, all fully responsive across diverse devices and screen sizes.
- Multi-Step Quote Form & Contact: Implement a user-friendly, multi-step lead generation form for seamless consultation requests, integrating form data storage with Firestore. Provide a comprehensive contact page with business location, details, and various direct communication channels.
- Dynamic Portfolio Gallery (Bento Grid): Showcase a rich gallery of completed interior design projects in an aesthetically pleasing and responsive bento masonry grid. Each project features detailed images and essential information, with content dynamically fetched from Firestore.
- AI Design Style Recommender Tool: An AI-powered tool providing personalized design style and mood board suggestions based on user input, empowering clients to articulate and visualize their design preferences effectively.
- Interactive Testimonials Display: Showcase authentic client reviews and high ratings in an interactive, auto-playing carousel, strategically building social proof and instilling trust by leveraging testimonial data from Firestore.
- WhatsApp Direct Communication: Facilitate immediate client engagement through a conveniently placed, floating WhatsApp chat button, offering pre-filled messages for common inquiries and consultation bookings.
- Animated Marquee Trust Bar: Implement an engaging, infinitely scrolling marquee trust bar positioned prominently below the hero section to immediately communicate key company values, achievements, and guarantees.

## Style Guidelines:

- Color Scheme: A sophisticated 'Luxury Minimal Dark' theme with predominant use of near-black backgrounds, providing an opulent and immersive visual experience.
- Primary Accent Gold: #C9A96E (RGB: 201, 169, 110), reserved for primary calls to action, prominent headlines, and critical highlights, ensuring high visibility and a luxurious feel against dark backdrops.
- Background Palette: The foundational background color is a deep near-black, #0A0A08 (RGB: 10, 10, 8), with subtly varied shades like #111110 and #1A1917 used for card and elevated surfaces, establishing depth and luxury.
- Secondary Accents: A brighter warm gold, #E8C98A (RGB: 232, 201, 138), applied for interactive states like hovers and shimmer effects, complemented by a darker, richer gold, #A67C45 (RGB: 166, 124, 69), used for subtle borders and structural accents to enhance contrast and visual richness.
- Text Colors: A warm white, #F5F0E8 (RGB: 245, 240, 232), for primary text and headings, paired with a sophisticated warm grey, #B8AFA0 (RGB: 184, 175, 160), for body copy and secondary information, optimizing readability within the dark theme.
- Display/Hero Headings: 'Cormorant Garamond' (serif), chosen for its elegant and high-fashion aesthetic in prominent display contexts.
- Section Headings: 'Playfair Display' (serif), imparting classic sophistication to section titles and sub-headlines.
- Labels, Navigation, Buttons: 'Josefin Sans' (sans-serif), used for its geometric precision and clean modern touch in interface elements.
- Body Copy: 'Lato' (sans-serif), selected for optimal readability and a warm, approachable tone in main text blocks.
- Accent/Script Text: 'Great Vibes' (cursive), for decorative quotes and artistic, personalized elements.
- Note: currently only Google Fonts are supported.
- Custom SVG Icons: Predominantly gold-colored, vector-based SVG icons used consistently across the site, including a refined architectural motif for the logo, large 56px icons for service cards, and bespoke icons for process steps.
- Floating WhatsApp Icon: A distinctive, circular green icon fixed at the bottom-right, providing immediate access to client support.
- Max Width Containers: Page content adheres to a maximum width of 1440px, with inner content confined to 1280px, maintaining a polished and centered aesthetic.
- Responsive Grid System: Utilizes a flexible CSS Grid based on a 12-column structure, adapting gracefully from a 4-column layout on desktop to a 1-column layout on mobile, ensuring content integrity across devices.
- Immersive Hero Section: Designed to occupy 100vh, incorporating subtle parallax effects and precisely centered content for a cinematic first impression.
- Bento Masonry Grid: A visually dynamic bento masonry grid layout for portfolio displays, characterized by strategically arranged images with consistent 16px rounded corners.
- Consistent Spacing: A meticulous 8px base unit dictates all spacing, with specific gutter widths of 80px for desktop, 40px for tablet, and 20px for mobile, ensuring visual harmony and optimal content flow.
- Page Load Staggers: The hero content initiates with a staggered reveal, featuring elements sliding up and fading in, synchronized with the navigation gracefully descending from the top.
- Scroll-Triggered Reveals: Sections and individual content cards are introduced with sophisticated fade-up or slide-in animations as they enter the viewport, leveraging the Intersection Observer API for smooth transitions.
- Dynamic Interactivity: Navigation links animate with a gold underline sliding in on hover, cards elevate with subtle shadow effects upon interaction, and portfolio images zoom with overlaid details revealed on hover.
- Smooth Transitions: All page transitions are designed with gentle fade and slight upward movements, and route changes are complemented by a smooth scroll-to-top animation.
- Loading Indicators: Implement elegant skeleton screens for content areas, CSS-animated spinners for form submissions, and a sophisticated blur-up lazy loading technique for all images to ensure perceived performance and a fluid user experience.