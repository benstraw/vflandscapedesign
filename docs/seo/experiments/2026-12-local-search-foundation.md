# Experiment: local search foundation (December 2026)

**Status:** baseline taken 2026-12-03; Search Console verified 2026-12-03; changes on branch `seo/foundation`, not yet live.
**Question:** with a sound technical base, a Google Business Profile and a steady trickle of reviews, how long does a brand-new one-person landscaping business take to show up in Google's local results ("Top Picks" / map pack) for its own towns?

## Baseline, 2026-12-03

### Site (live production, before this branch)
| Check | Result |
| --- | --- |
| Host | `https://www.vflandscapedesign.com/` serves the page. The bare domain answers with a **307 (temporary)** redirect to www. |
| Canonical tag | `https://vflandscapedesign.com` (the bare domain), which conflicts with the redirect |
| `og:url` | the bare domain |
| `robots.txt` | 404 |
| Sitemap | 404 (none) |
| Structured data | none |
| Pages | 1 (single page with anchors) |
| Owner named on the page | no ("founded with a simple belief") |
| Analytics | Vercel Web Analytics and Speed Insights |
| Search Console | not verified (Google showed "Try Google Search Console" on the `site:` query) |
| Google Business Profile | none found |
| Reviews | none found anywhere |
| Directory listings (Yelp, Houzz, Angi, BBB, Nextdoor) | none found |

### Google results (rendered in the browser, signed out, one search at a time, 20 s apart)
| Query | Result |
| --- | --- |
| `"Valley Forge Landscape Design"` | **#1** with sitelinks (Services, About, Service Area, Contact), indexed as the bare-domain URL. #2 and #3 are competitors' pages written to rank for this exact phrase (Melady Landscaping, Malvern Lawn Care). |
| `site:vflandscapedesign.com` | 1 result (the home page, bare-domain URL) |
| `landscape design malvern pa` | Not on page 1. The top is an AI Overview and "Top Picks" from Business Profiles: Burkholder Landscape (4.8, 118 reviews), CMG Landscaping (4.9, 362), Naturescapes. Then JC Landscaping, Yelp, Burkholder, DeLone, Houzz, LawnStarter. |
| `hardscaping main line pa` | Not on page 1. Local pack: Main Line Hardscapes and Masonry (5.0, 22), Mainline Lawn & Landscaping (4.9, 23), Mason's Landscaping (5.0, 94). Organic: town-and-service pages from Melady, Pierce L. Shallis, Main Line Gardens, Kleinberg, DeMichele. |

Not checked: map pack position from inside the service area (the browser runs from Los Angeles, so results lean on the town named in the query), Bing, AI answers. Depth checked: page 1 only.

### What the baseline says
1. Brand search already works. The site is indexed and ranks first for its exact name.
2. Every money query is won in the local box, and the local box is decided by Business Profiles and review counts. With neither, the site can't appear there whatever the page says.
3. Organic competitors rank with **one page per service per town** ("Mainline Hardscaping PA", "Hardscape Design Bryn Mawr, PA"). A single-page site has one URL to compete with.

## Changes

### Phase 1: technical foundation (branch `seo/foundation`)
- `site` set to `https://www.vflandscapedesign.com`; canonical and `og:url` now use www, matching the live host
- `robots.txt` and an auto-generated sitemap (`@astrojs/sitemap`)
- JSON-LD: `HomeAndConstructionBusiness` (name, phone, email, founder, Malvern locality without a street address, geo, towns and counties served, services) plus `WebSite`
- Title rewritten for the search people make (`Landscape Design & Hardscaping in Malvern, PA | Valley Forge Landscape Design`); description names towns and the phone number
- 1200x630 share image (`/og.jpg`), `og:site_name`, `og:locale`, image dimensions and alt text
- Owner named in About; service-area copy lists every town; the town list is real list markup; footer carries the phone number and service area
- Name, phone and area kept in one file (`src/data/business.ts`) so every mention matches the Business Profile

### Phase 2: off-site (needs Matt)
- Search Console domain property, verified by DNS TXT at OpenSRS; submit the sitemap
- Google Business Profile as a service-area business (address hidden), primary category Landscaper, secondary Landscape designer; same name, phone and site; service area set to the towns above; 10+ real project photos
- Ask every past and current client for a Google review; reply to each
- Consistent listings: Bing Places, Apple Business Connect, Yelp, Houzz, Nextdoor, Angi, BBB

### Phase 3: content (needs Matt's photos and project details)
- Service pages (`/hardscaping/`, `/landscape-design/`, ...) and town pages for the strongest towns, each with real projects from that town, not boilerplate
- Project gallery with captions naming the town and the work
- Image optimization (hero is 730 KB; move to Astro `<Image>` for WebP and responsive sizes)

## Measure
- Search Console: impressions, clicks and average position for non-brand queries; pages indexed
- Business Profile Performance: searches, map views, calls, website clicks
- Review count and average
- Re-run the four queries above with the same method; add the map pack checked from a Malvern location (Business Profile insights or a location-set rank check)

## Checks
- [ ] 2 weeks after Phase 1 goes live: www URL indexed as canonical, sitemap read, structured data valid in the Rich Results Test
- [ ] 4 weeks after the Business Profile is verified: profile searches and views, first reviews
- [ ] 12 weeks after the Business Profile: re-run the baseline queries; map pack position for "landscaper malvern pa" and "hardscaping malvern pa"
