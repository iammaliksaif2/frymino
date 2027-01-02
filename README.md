# Frymino — Food Blog

English recipe blog: **air fryer + high-protein meal prep**. Built for AdSense earning,
Pinterest traffic and affiliate marketing. Static HTML/CSS/vanilla JS, no backend.

Brand name check (1 Jan 2027): web search for "Frymino" / "The Crispy Prep" recipe
blog found no obvious existing food blog with that exact name. Domain availability was
NOT checked — verify before buying a domain.

## Before deploying (required)
1. Replace every `https://iammaliksaif2.github.io/frymino` with the real site URL
   (canonical/OG tags, sitemap.xml, robots.txt, feed.xml). Search the folder for
   `YOUR-DOMAIN` to find them all, including the contact email placeholder.
2. Replace Pinterest placeholder cards with original vertical (2:3) photos of the
   finished dishes — Saif to cook/photograph, or commission photos. Original photos
   strongly help AdSense approval and Pinterest clicks.
3. Add a real contact email on contact.html.

## Deploy options
- **GitHub Pages (free):** create a repo, upload all files, Settings → Pages →
  deploy from main branch. Works with a custom domain later (add CNAME file + DNS).
- **Blogger (free):** Blogger does not host this static site directly; you would
  paste content into Blogger posts/theme. GitHub Pages is the intended route.
- **Custom domain (later, ~$10–15/yr):** buy domain, point DNS to GitHub Pages,
  update YOUR-DOMAIN placeholders, submit sitemap in Google Search Console.

## Pinterest plan
- Create a Pinterest business account for Frymino; claim the website.
- Boards: "Air Fryer Chicken Recipes", "High-Protein Meal Prep", "Air Fryer Seafood",
  "High-Protein Breakfasts", "Healthy Snacks".
- One vertical pin (1000×1500) per recipe, title = recipe title + protein + time,
  link to the recipe page. Pin 45–60 days before seasonal peaks.
- Publish 1 pin per day at first; reuse each recipe with a second pin design later.

## Affiliate plan
- Apply to Amazon Associates only when the site has traffic (approval needs
  qualifying sales within 180 days). Then replace the placeholder links in each
  recipe's "Recommended tools" section (marked in HTML comments) with tagged
  affiliate links, keeping rel="sponsored nofollow".
- Good fits: air fryers, meat thermometers, meal prep containers, protein powder,
  Greek yogurt makers. Never invent prices; let Amazon show current prices.
- Disclosure is already on every recipe page and disclaimer.html — keep it.

## AdSense checklist
- [ ] 30–50 quality posts (12 included; add 2–3 recipes/week)
- [ ] Original photos on recipes (Saif's own cooking photos)
- [ ] About / Contact / Privacy / Disclaimer / Terms pages (included)
- [ ] Custom domain connected
- [ ] Some real traffic (Search Console + Pinterest)
- [ ] No copied text/images; nutrition labelled approximate (done)
- [ ] Then apply for AdSense and paste ad units into the commented ad slots.
- Realistic timeline: approval often at 30–50 posts; meaningful income usually
  after 50k+ monthly pageviews, mostly US/UK traffic for a good RPM.

## Structure
- index.html — homepage
- recipes.html — searchable/filterable index
- recipes/*.html — 12 recipe pages with Recipe schema JSON-LD
- about/contact/privacy/disclaimer/terms.html
- assets/style.css, assets/script.js
- sitemap.xml, robots.txt, feed.xml


## Stock photo credits (Pexels licence)
Recipe photos are free stock photos from Pexels, downloaded and cropped/compressed
to WebP (800×1200). Pexels licence allows free use; attribution is given here and
under each recipe photo anyway. Replace with Saif's own cooking photos later —
original photos strengthen AdSense approval and Pinterest performance.
- air-fryer-chicken-breast.webp — Photo by alleksana, Pexels licence (free to use), source: https://www.pexels.com/photo/grilled-meat-on-white-ceramic-plate-6107760/
- garlic-parmesan-chicken-bites.webp — Photo by Philippe Alamazani, Pexels licence (free to use), source: https://www.pexels.com/photo/a-plate-with-fried-chicken-and-salad-on-it-27497768/
- high-protein-chicken-meal-prep-bowls.webp — Photo by IARA MELO, Pexels licence (free to use), source: https://www.pexels.com/photo/healthy-meal-prep-containers-with-rice-and-vegetables-30635720/
- air-fryer-salmon-bites.webp — Photo by Bronze Digitals, Pexels licence (free to use), source: https://www.pexels.com/photo/baked-salmon-in-ceramic-plate-5741440/
- turkey-meatballs-meal-prep.webp — Photo by Pexels contributor (see source page), Pexels licence (free to use), source: https://www.pexels.com/photo/meatballs-and-roasted-vegetables-on-a-plate-5419345/
- crispy-tofu-protein-bowls.webp — Photo by Alesia Kozik, Pexels licence (free to use), source: https://www.pexels.com/photo/close-up-photo-of-a-bowl-with-chickpeas-and-tofu-6631967/
- air-fryer-egg-bites.webp — Photo by Pexels contributor (see source page), Pexels licence (free to use), source: https://www.pexels.com/photo/a-close-up-shot-of-a-frittata-in-a-skillet-5639249/
- greek-yogurt-chicken-wraps.webp — Photo by Pexels contributor (see source page), Pexels licence (free to use), source: https://www.pexels.com/photo/white-ceramic-round-plate-with-chicken-wrap-sandwich-9624298/
- air-fryer-chickpeas-snack.webp — Photo by Pexels contributor (see source page), Pexels licence (free to use), source: https://www.pexels.com/photo/close-up-of-peas-in-bowl-16208459/
- sheet-pan-style-air-fryer-fajitas.webp — Photo by Kevin Kay Agno, Pexels licence (free to use), source: https://www.pexels.com/photo/grilled-chicken-fajita-with-colorful-peppers-33332968/
- protein-overnight-oats.webp — Photo by Pexels contributor (see source page), Pexels licence (free to use), source: https://www.pexels.com/photo/variety-of-fresh-berries-7752365/
- air-fryer-steak-bites.webp — Photo by Terje Sollie, Pexels licence (free to use), source: https://www.pexels.com/photo/sliced-steak-on-plate-299348/

## Ranking plan (SEO)
### Target keyword per recipe (long-tail, dish + modifier)
- Juicy Air Fryer Chicken Breast → `air fryer chicken breast`
- Air Fryer Garlic Parmesan Chicken Bites → `air fryer garlic parmesan chicken bites`
- High-Protein Chicken Meal Prep Bowls → `high protein chicken meal prep bowls`
- Crispy Air Fryer Salmon Bites → `air fryer salmon bites`
- Air Fryer Turkey Meatballs for Meal Prep → `air fryer turkey meatballs meal prep`
- Crispy Air Fryer Tofu Protein Bowls → `crispy air fryer tofu protein bowl`
- High-Protein Air Fryer Egg Bites → `high protein air fryer egg bites`
- Greek Yogurt Chicken Wraps → `greek yogurt chicken wraps high protein`
- Crispy Air Fryer Chickpeas → `crispy air fryer chickpeas snack`
- Air Fryer Chicken Fajita Bowls → `air fryer chicken fajita bowls`
- High-Protein Overnight Oats → `high protein overnight oats`
- Air Fryer Steak Bites with Garlic Butter → `air fryer steak bites garlic butter`

### On-page SEO already applied
Keyword-targeted titles/H1s, meta descriptions, canonical + Open Graph + Twitter
cards, Recipe + FAQ + Breadcrumb schema, descriptive image alt text, compressed
WebP images, clean slugs, category pillar pages linking to recipes (and recipes
linking to related recipes), sitemap.xml, robots.txt, RSS feed, fast static
mobile-first pages, author/About E-E-A-T pages. No keyword stuffing, all recipe
text written originally for this site.

### Google Search Console steps (after deploy + domain)
1. Add the property in Search Console; verify via DNS or HTML tag.
2. Submit sitemap.xml. Request indexing for homepage + category pages first.
3. Check Coverage/Pages weekly; fix any excluded pages.
4. Watch Queries report; expand recipes that get impressions but few clicks
   (improve title/meta), and write new recipes for related queries.

### Publishing cadence to 30–50 posts
- 12 recipes live at launch. Add 3 recipes/week (Mon/Wed/Fri) → 30 posts in
  about 6 weeks, 50 posts in about 13 weeks.
- Each new recipe: one target long-tail keyword, internal links to 2–3 related
  recipes + its category pillar, one Pinterest pin, FAQ section, schema.
- Rotate clusters: air fryer chicken → meal prep bowls → breakfasts → seafood →
  vegetarian protein → snacks.

### Internal linking & backlink routine
- Every new recipe links to its category pillar and 2–3 older related recipes;
  update one older recipe to link back to the new one.
- Pinterest: 1 pin/day (boards listed above), linking to recipe pages.
- Share each recipe once on relevant social profiles; answer comments.
- Earn backlinks honestly: guest posts on food blogs, recipe roundup outreach,
  and being listed in air-fryer/meal-prep resource pages. No paid link schemes.
- air-fryer-cod-fillets.webp — Pexels licence (free to use), source: https://www.pexels.com/photo/38995738/
