# Project memory

## Product intent & audience

- Single-page digital wedding invitation web app for **Xurshid & Umida** (initials **X&U**); wedding date **15 December**, venue **Versal to'yxonasi, Romitan tumani, Buxoro viloyati** (Google Maps link opens search for this venue in a new tab).
- Audience: wedding guests, primarily Uzbek-speaking with Russian-speaking guests; fully bilingual UZ/RU with every string (headings, paragraphs, calendar, buttons, banner, footer) swapped instantly by a top-right pill toggle.
- Fully static, client-side only — no backend or database needed; all state (envelope opened, language, music) in React state.

## Brand personality & voice

- Romantic, elegant, celebratory; warm and sincere tone.
- Couple framed as gracious hosts: letter addresses guests respectfully ("Qadrli va muhtaram mehmonimiz!" / "Дорогие и уважаемые гости!"), closing lines express heartfelt gratitude.
- Couple names always rendered in flowing script; captions/CTAs in uppercase tracked style ("BAXTIMIZ GUVOHI BO'LING", "PASTGA SURING", "TASHRIFINGIZDAN MAMNUNMIZ").

## Visual design & UX direction

- Palette: soft warm blush-ivory backgrounds (#F8ECE7, #FAF3EC), cream-white cards (#FFFDFB) with subtle warm borders/shadows, deep burgundy accent (#541920 / #4A151B), warm gold (#C59B5F).
- Typography trio: Great Vibes/Alex Brush (script names, month title), Cormorant Garamond/Lora (headings, quotes, italic closing lines), Plus Jakarta Sans/Inter (body, buttons).
- Mobile-first, responsive; vertical scroll flow with "swipe down" hint and arrow on hero.
- Section order after opening: Hero (arched gold-bordered photo frame + script names) → Invitation letter card (gold top line, italic highlighted sentence) → December calendar card (day 15 in burgundy circle with "15 Dekabr/Декабря" pill badges) → Venue card (arched photo + maps button) → full-width deep burgundy closing band (gold "— X&U —" label, italic thanks line, overlapping shimmering gold rings inside the band) → cream footer (script names + uppercase thanks caption).
- Signature details: falling petals (blush/cream/gold petal shapes that rotate and tumble — not round dots) across page and burgundy band; arched (rounded-top) photo frames with thin gold borders; "X&U" monogram motif.
- Envelope opening UX: pre-open screen hides ALL controls (music + language toggle); controls fade in only after tap/upward-swipe opens envelope (flap animation, seal fades, transitions to main view).
- Music: top-left circular equalizer-bars button toggles gentle romantic ambient audio generated via Web Audio API (works without external assets); code spot marked for plugging a custom MP3 URL later.

## Decisions, constraints & rationale

- Vite + React + Tailwind + lucide-react only (per `.bolt/prompt`); no extra UI/icon packages.
- Web Audio API chosen for music so it never depends on broken external links; MP3 swap intentionally easy.
- Pre-open control hiding is a hard requirement — never render music/language controls before envelope opens.
- Google Maps venue link opens in new tab rather than embedding a map.
- Burgundy band must never appear empty — always contains the 3-line closing structure plus rings.
- `@/` path alias used for project imports (per `.bolt/prompt`).

## Open questions & assumptions

- No real photos provided yet — placeholder romantic couple/bouquet and wedding-hall images used; awaiting real photos.
- No custom music track provided — built-in ambient melody active until user supplies an MP3 URL.
- No RSVP, countdown, or guest-name personalization requested so far; may be future additions.
- Exact event time on Dec 15 not specified — only the date is shown.