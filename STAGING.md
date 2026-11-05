# Staging photos for Box and Bully Estates

Drop photos into the folders below. Hugo converts them to WebP + JPEG at 480/800/1200 px, so originals of 2000–3000 px wide are ideal. Lowercase file names, hyphens only.

## Parent dogs (studs and dams) — `assets/images/parents/`

One portrait per dog (4:5). The file name must match the `image:` path in `content/dogs/<name>.md`.

| Dog | Expected file |
| --- | --- |
| Lando | `assets/images/parents/lando.jpg` |
| Millie | `assets/images/parents/millie.jpg` |
| Harley | `assets/images/parents/harley.jpg` |
| Auggie | `assets/images/parents/auggie.jpg` |
| Murphy | `assets/images/parents/murphy.jpg` |
| Finley | `assets/images/parents/finley.jpg` |

To add a new dog: create `content/dogs/<slug>.md` with `image: "/images/parents/<slug>.jpg"` and drop the photo at that path.

## Latest litter (all sold) — `assets/images/litters/<litter-slug>/`

Each puppy gets its own photo and its own page, so the litter shows up in the **Went home** group on the Puppies page (which doubles as a gallery of the litter).

1. Pick a litter slug, e.g. `2025-fall` or `brindle-litter`. Create the folder `assets/images/litters/<litter-slug>/`.
2. Name each puppy photo `<puppy-slug>.jpg` inside that folder, e.g. `assets/images/litters/2025-fall/brindle-boy.jpg`.
3. Create one markdown file per puppy at `content/puppies/<puppy-slug>.md`. Track the litter and its naming theme with `litter` and `theme` (kennel naming theme for that litter):

```yaml
---
title: "Brindle Boy"            # call name
weight: 1
sex: "Male"
breed: "Boxer"
color: "Brindle"
status: "went-home"
litter: "millie-march-2025"     # dam-month-year (matches the folder slug)
theme: "B names"                # kennel naming theme for this litter
image: "/images/litters/millie-march-2025/brindle-boy.jpg"
image_alt: "Brindle Boxer puppy boy from the March 2025 litter"
note: "Now in his forever home. Thank you to his family."
---

Optional longer description.
```

If a puppy has a registered name distinct from its call name, add `registered_name: "..."` too. These fields are stored in front matter (tracked in the repo). They're not shown on the site by default; say the word and I'll surface `theme`/`litter` on the puppy page or cards.

Use `status: "went-home"` so they land in the **Went home** group. Set `weight` to control display order (lower = first).

## Notes

- If a photo is missing, the site shows a labeled placeholder box with the expected path, so you can stage in any order.
- Keep one photo per puppy for now; group shots can be added later as additional entries or a new gallery section.