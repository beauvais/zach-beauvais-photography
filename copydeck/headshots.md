# Landing Page — Headshots
> **Status:** Built — `src/pages/headshots.astro`. Copydeck is authoritative; keep in sync with any page edits.

---

## META

**Page title:** `Headshot Photography — LinkedIn, Author Photos, and Professional Portraits`

**Meta description:**
```
Headshots in Lafayette, IN and Urbana-Champaign, IL for LinkedIn, book jackets, speaker bios, and teams. Personal sessions $350; team headshots from $500.
```

**Slug:** `/headshots/`

**Primary keywords (appear naturally in copy):**
headshot photography, personal professional headshots, headshots Lafayette IN, headshots Urbana-Champaign IL, LinkedIn headshots, author photos, speaker bio portraits, team headshots, Essential Session, Branding Session

---

## PAGE HEADER

**Eyebrow:** `Professional, not impersonal`
**H1:** `Headshots for one person, or the whole team.`
**Lead:**
```
I shoot headshots in Lafayette, Indiana and Urbana-Champaign, Illinois — in a studio or on location.
```

> **Notes:** H1 period intentional. Eyebrow and H1 lead straight into the Personal vs. Team split below.

---

## SECTION: PERSONAL AND TEAM

**Runs directly under header (split with `man-branded-jacket-smiling-dark-background.webp`).**

**Personal professional headshots**
```
So many people need a set of proper professional portraits: book jackets, speaker bios, faculty listings, or even LinkedIn profile pics. But professional doesn't mean impersonal. We can make personal professional headshots work for what you do — whether that's a business, a project, or your art.
```
- **Inline CTA:** `Personal sessions — from $350` · `1 hour, 5 edited portraits, editing included.` → `Book a session` (`/contact/?session_type=essential`)

**Team headshots**
```
Teams and team members need images that show the world how you work. We can make a collection of headshots (one for each team member), or get creative with some group and on-location environmental portraits. I come to you for either an organised team session or a drop-in window for anyone who needs their photo updated.
```
- **Inline CTA:** `Team headshots and branding — from $500` · `Commercial licensing included, scoped to your team.` → `Scope a team session` (`/contact/?session_type=bespoke`)

---

## SECTION: SESSIONS AND PRICING

**Eyebrow:** `Sessions and Pricing`
**H2:** `Built around the Essential Session.`

**Left column prose:**
```
Personal professional headshots run on the Essential Session ($350): one hour, one location, and five edited high-resolution portraits delivered online. Editing is always included.

Travel is included within 30 miles of Lafayette, Indiana or Urbana-Champaign, Illinois. Indianapolis adds $100 and Chicago adds $250. If you want a rented studio space, I will flag any fee before you book.

Need twenty personal portraits and three hours? Book an Exploration Session ($750). For businesses and teams, commercially licenced sessions start at $500.
```

### Pricing callout

**Name:** `Essential Session`
**Price:** `$350`
**Details:**
- `1 hour, 1 location`
- `Studio or on-location, strobes or available light`
- `5 edited high-resolution portraits`
- `Private online gallery delivery`
- `Editing always included`

**CTA:** `Book the essential session` → `/contact/?session_type=essential`

---

## SECTION: FAQ

**Eyebrow:** `Questions`
**H2:** `Common headshot questions`

**Q: Do you shoot headshots in a studio or on location?**
```
Both. We decide together based on what the portraits need to do. If you want a clean, controlled backdrop with studio strobes, we can book a studio space or set up lighting indoors. If an office, architectural setting, or outdoor location with available light fits your work better, we shoot there. If a chosen studio space carries a rental fee, I will tell you up front before you book.
```

**Q: What should I wear, and can I bring a change of clothes?**
```
Wear something you actually feel comfortable wearing to do your job, not a costume you bought the night before. Solid tones and textured fabrics tend to photograph better than busy micro-patterns or loud logos. Bringing two or three options — say, one jacket or collared shirt and one more relaxed layer — is a straightforward way to get real variety across your five finished portraits.
```

**Q: How many headshots do I get, and how long does delivery take?**
```
The Essential Session includes five professionally edited portraits selected by you from a curated proof gallery. Finished high-resolution files arrive in a private online gallery within one to two weeks. If you are working against a book-jacket or conference bio deadline, mention it when you get in touch so we can plan around your date.
```

**Q: What about usage rights for LinkedIn, a book jacket, or a company website?**
```
Essential Sessions cover personal and profile use — LinkedIn, personal social media, prints, and author or speaker bios. Team headshots start at $500 under a Branding Session with commercial licensing included. For a personal session that needs a book-cover or commercial promo licence, you can add a creative and professional licence for $200.
```

**Q: How do team headshots work?**
```
I come to your office or space for a fixed block of time, either as an organised team session or a drop-in window for anyone who needs their photo updated. Because these represent your business or organisation, team headshots are commercially licenced under a Branding Session starting at $500.
```

---

## SECTION: CTA

**Eyebrow:** `Get in touch`
**H2:** `Let's sort out your headshots.`
**Body:**
```
Tell me if this is for you or your team, and roughly when you need the photos. We'll figure out the rest from there.
```

**Primary CTA:** `Get in touch` → `/contact/?session_type=essential`
**Secondary CTA:** `See sessions and pricing` → `/sessions/`

---

## SEO AND COMPONENT NOTES

**Structured data:** `schemaGraph(faqNode)` (`LocalBusiness` + `Person` + `FAQPage` matching the 5 visible FAQ items).

**Images used (7 portraits):**
1. Top split: `brandAndLocationImages[10]` (`man-branded-jacket-smiling-dark-background.webp`)
2. Photo cluster below (6 portraits, extensible): `portrait/woman-monochrome-window-subtle-smile-4x5.webp` (`1064×1330`), `portraitImages[9]` (`Woman-studio-chair-grey.webp`), `portraitImages[20]` (`Couple-standing-colour.webp`), `portrait/woman-window-giving-directions-4x5.webp` (`1330×1662`), `portraitImages[3]` (`Woman-soft-window-light.webp`), `portraitImages[6]` (`Man-athletic-jacket-industrial.webp`)
