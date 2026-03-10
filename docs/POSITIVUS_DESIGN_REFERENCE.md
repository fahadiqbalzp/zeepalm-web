# Positivus Landing Page – Design Reference (from Figma MCP)

Source: [Positivus Landing Page Design](https://www.figma.com/design/YolkIeuqML3HjCDfvklUoP/Positivus-Landing-Page-Design--Community-?node-id=25-145) (Figma, duplicated copy).

This document captures the design system and structure from the Figma file for use as inspiration for the ZP (Flutter agency) website.

---

## 1. Design tokens (from Figma)

| Token   | Value |
|--------|--------|
| **h1** | Space Grotesk, Medium, 60px, line-height 100%, letter-spacing 0 |
| **h2** | Space Grotesk, Medium, 40px, line-height 100%, weight 500 |
| **h3** | Space Grotesk, Medium, 30px, line-height 100%, weight 500 |
| **h4** | Space Grotesk, Medium, 20px, line-height 100%, weight 500 |
| **p**  | Space Grotesk, Regular, 18px, line-height 100%, weight 400 |
| **Green** | `#B9FF66` (primary accent: labels, links, CTAs, card accents) |
| **Dark**  | `#191A23` (primary dark: nav text, buttons, dark cards, footer) |
| **Black** | `#000000` |
| **Grey**  | `#F3F3F3` (light cards, CTA block, inputs) |

---

## 2. Overall theme

- **Style:** Minimal, modern, slightly brutalist. High contrast, clear hierarchy.
- **Background:** Off-white / white (`#F8F8F8`–style or white).
- **Accent:** Neon/lime green (`#B9FF66`) for section titles (as pills), links, and key UI.
- **Dark:** Charcoal (`#191A23`) for primary buttons, dark cards, footer, and borders.
- **Shapes:** Rounded corners everywhere (e.g. 7px for pills, 14px for buttons, 45px for large cards).
- **Cards:** Solid border `#191A23`, often with bottom shadow `0px 5px 0px 0px #191A23`.

---

## 3. Section structure (order and content)

1. **Navigation bar**  
   Logo left, center links (About us, Services, Use Cases, Pricing, Blog), right: outline “Request a quote” button (border `#191A23`).

2. **Hero (Header)**  
   Two columns. Left: H1 (60px, dark), subtext (20px), primary CTA “Book a consultation” (dark bg, white text, rounded 14px). Right: illustration.

3. **Logotypes**  
   Horizontal row of client/company logos (grayscale / dark).

4. **Services**  
   - Heading: green pill with “Services” (40px) + subheading paragraph (18px).  
   - Grid of 6 service cards (e.g. 3×2). Cards alternate: grey (`#F3F3F3`), green (`#B9FF66`), dark (`#191A23`). Each: rounded 45px, border, shadow, title (pill), “Learn more” link, illustration.

5. **CTA block**  
   Single wide card (grey bg, rounded 45px). “Let’s make things happen” (30px), subtext, dark button “Get your free proposal”. Illustration on the right.

6. **Case studies**  
   One dark card (rounded 45px) with 3 columns. Each: short description + “Learn more” in green. Vertical dividers between columns.

7. **Our working process**  
   Section title: green pill + subtext. Accordion-style list: items 01–06, rounded blocks; expanded state uses green background.

8. **Team**  
   Green pill title + subtext. Grid of team cards (photo, name, role, short bio, social).

9. **Testimonials**  
   Green pill title + subtext. Carousel of testimonial cards (dark bg, quote, name, title/company).

10. **Contact us**  
    Green pill title + subtext. Form on light grey card: inquiry type, name, email, message, “Send Message” (dark button). Illustration on the right.

11. **Footer**  
    Dark bg (`#191A23`). Logo, contact info, nav links, social, newsletter (input + green “Subscribe” button). Bottom bar: copyright, Privacy, Cookie policy.

---

## 4. Component patterns

- **Section heading:** Green pill (bg `#B9FF66`, small padding, rounded 7px) with section name in black (40px). Next line: descriptive subheading (18px, black/grey).
- **Primary button:** Bg `#191A23`, white text, rounded 14px, padding ~35px 20px.
- **Secondary button:** Border `#191A23`, transparent/white bg, dark text, rounded 14px.
- **Cards:** Rounded 45px, border 1px `#191A23`, shadow `0px 5px 0px 0px #191A23`. Alternating fill: grey, green, dark.
- **Links:** Green (`#B9FF66`) with arrow icon; “Learn more” pattern.

---

## 5. Takeaways for ZP

- Use **Space Grotesk** for headings and body (or map to existing ZP font stack).
- Introduce **green accent** `#B9FF66` (or a ZP brand green) for section labels, links, and key CTAs.
- Use **dark** `#191A23` for primary buttons, dark sections, and footer.
- Use **rounded corners** (e.g. 7px pills, 14px buttons, 45px large cards) and **bold borders + shadow** on cards.
- Keep **section pattern:** green pill title + short subtext, then content.
- Preserve **section order** where it fits: Nav → Hero → Logos → Services → CTA → Case studies → Process → Team → Testimonials → Contact → Footer.
- Map Positivus “Services / Case studies / Process / Team / Testimonials / Contact” to ZP equivalents (e.g. Services, Work, Process, About/Team, Testimonials, Contact form).

---

*Figma design context was retrieved via Figma MCP (node 330:762, file YolkIeuqML3HjCDfvklUoP).*
