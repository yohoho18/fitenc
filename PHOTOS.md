# Adding Photos

All website photos live in `public/images/`. Drop a file in the right place,
then commit and push. Vercel rebuilds and the photo appears. No code changes
are needed. Until a photo exists, the site shows a neat placeholder (in
`npm run dev` the placeholder also shows the exact path to use).

Accepted formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.
Tip: resize to about 2000px on the long side and keep files under ~500 KB.

## Fixed photo slots

| Where on the site      | File (any accepted extension)                  | Shape          |
| ---------------------- | ---------------------------------------------- | -------------- |
| Hero background        | `public/images/hero/hero.jpg`                   | Wide landscape |
| About section          | `public/images/about/about.jpg`                 | Portrait 4:5   |
| Program cards          | `public/images/programs/strength.jpg`           | 4:3            |
|                        | `public/images/programs/hiit.jpg`               |                |
|                        | `public/images/programs/personal-training.jpg`  |                |
|                        | `public/images/programs/group-classes.jpg`      |                |
|                        | `public/images/programs/mobility.jpg`           |                |
|                        | `public/images/programs/nutrition.jpg`          |                |
| Coaches                | `public/images/trainers/trainer-1.jpg` … `-4`   | Portrait 4:5   |
| Facilities             | `public/images/facilities/free-weights.jpg`     | 16:9           |
|                        | `public/images/facilities/training-floor.jpg`   |                |
|                        | `public/images/facilities/functional-studio.jpg`|                |
|                        | `public/images/facilities/locker-rooms.jpg`     |                |

Coach names and roles are edited in `components/trainers.tsx`.

## Gallery albums (events, ceremonies, competitions)

Each folder inside `public/images/gallery/` becomes one album. Newest first.

```
public/images/gallery/
  2026-12-annual-fitness-challenge/
    01.jpg
    02.jpg
    album.json        (optional)
  2026-10-dashain-celebration/
    01.jpg
```

- Start the folder name with the date (`YYYY-MM` or `YYYY-MM-DD`) so albums
  sort correctly. The rest of the name becomes the title
  ("Annual Fitness Challenge").
- Photos are shown in filename order (`01.jpg`, `02.jpg`, …).
- The homepage shows the latest photos; `/gallery` shows every album with
  filters and a full-screen viewer.

Optional `album.json` to set a custom title, description, or photo captions:

```json
{
  "title": "Annual Fitness Challenge 2026",
  "date": "2026-12-14",
  "description": "Members competed in deadlift, row, and sled events.",
  "captions": { "01.jpg": "Members cheering during the deadlift event" }
}
```

## Current photos are temporary stock

Every photo currently in `public/images/` (except `logo.png`) is a free
Unsplash stock photo (Unsplash License: free for commercial use, no
attribution required) used as a stand-in. Replace them with real Encore
Fitness photos before launch, especially:

- `trainers/trainer-1.jpg` … `trainer-4.jpg`: these must show your real coaches.
- `gallery/training-highlights/`: replace with real member and event photos.
- `facilities/locker-rooms.jpg` is still missing (the card shows an icon).

To replace a photo, overwrite the file with the same name.
