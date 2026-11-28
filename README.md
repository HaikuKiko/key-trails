# Keytrails

**GPS walking tours for groups. A teacher (or any group leader) sets a route of places; each group
chooses where to go, and a place's tasks open only when the group is standing there. The photos,
writing and voice recordings they collect become a slideshow to present back in class.**

> **Showcase copy.** This repository shows the Keytrails code for my portfolio. It is built on a
> private shared toolkit (UI, live sessions, place and media kits) that is not included, so it will
> not build on its own. Day-to-day development happens in another repository.

**Live site:** [keytrails.com](https://keytrails.com) (opens the solo try-out: one phone, no account)

## About

Keytrails is in real use at a top UK English language school, where several teachers run it with
more than 30 students on walks around Brighton.

**Why it exists.** A city walk is one of the best lessons a language teacher can give: students have
to read signs, ask strangers questions and describe what they see. But it is hard to run. A group of
twenty spreads out, the teacher can't see who is doing what, paper worksheets come back half done,
and the photos and recordings stay on students' phones, so nothing gets presented back in class.
Safeguarding adds another layer when some students are under 18.

**What Keytrails does about it.**

- **Groups go at their own pace and choose their own route.** The teacher sets the places and how
  many each group must visit; each group plans its own way round, so they aren't all queuing at the
  same spot.
- **Being there is the point.** A place's tasks open only when the phone is actually standing there
  (with a code word on a sign as a fallback when GPS is weak), so students have to go, look and talk.
- **Real tasks, collected in one place.** Photos, short writing with a word target, and voice
  interviews with members of the public (with a consent script read out first) are saved as the group
  goes, not lost on a phone.
- **The teacher sees the whole class on one screen**: who has done which places, and for under-18
  groups, whether they are within sight of an adult.
- **The lesson ends with something to show.** Back in class, each group's work plays as a slideshow on
  the classroom screen, and can be saved as a video for the school's website.
- **No app to install and no student accounts.** Students scan a QR code in the phone's browser.
- **Try it alone first.** A solo try-out on one phone and a demo with pretend groups let a teacher see
  it before taking a class out.

## Screenshots

| Teacher's live screen | A group's phone at a stop | Places around you |
|---|---|---|
| ![Teacher screen](docs/screenshots/live-teacher.png) | ![Phone at a stop](docs/screenshots/live-phone-stop.png) | ![Places radar](docs/screenshots/student-places-around-you.png) |

| Arrival alert | Classroom slideshow | Demo: teacher + phone side by side |
|---|---|---|
| ![Arrival alert](docs/screenshots/arrival-alert.png) | ![Classroom screen](docs/screenshots/classroom-screen.png) | ![Demo](docs/screenshots/demo-brighton.png) |

## How it works

1. **The teacher starts a tour.** A join code and QR code appear. Each phone that joins is one group
   ("Team Owls").
2. **Groups choose their own route.** A radar shows "You" in the middle and each place around you with
   its direction and distance; open a place and an arrow shows which way to walk ("Walk north-east · 120 m").
3. **Arriving unlocks the tasks.** Within a place's radius the phone buzzes and beeps ("You're at the
   Pavilion! Tap to open it"). No GPS signal? A code word found on a sign opens it too.
4. **Tasks:** take a photo, write a few sentences (with a word target), or record a short interview
   with a member of the public, after reading out a consent script.
5. **Back in class**, the teacher opens *Tour results*: a dark classroom screen that plays each group's
   slideshow by itself, waits for recordings to finish, and can **save it as a video** (MP4 or WebM,
   with a consent check first).

There is also a **solo try-out** (one phone, no account, nothing leaves the phone) and a **demo**
where you can pretend to walk by tapping the map, to try it without going outside.

## Safety and privacy by design

The safety rules live in one place in the toolkit and are applied everywhere:

- Everyone counts as an adult unless the teacher marks a group **under 18**.
- Adult groups never send their location: the teacher only sees which places they have done.
- Under-18 groups share **only their newest place** with the supervising adults (no trail), which is
  deleted when the tour ends. They must stay within 100 m of an adult; if not, both the teacher's
  screen and the group's phone say so, and their places open only when an adult is near.
- Under-18 groups may talk to adults only, voice only (no video) unless the teacher allows it.
- Photos are resized and re-saved, which removes their location data; photos and recordings go to private storage that only the
  tour's teacher and groups can open.

## Stack

- **React Native + Expo (SDK 58), Expo Router**, TypeScript (strict), on the web through
  react-native-web. Works in any phone browser: no app to install.
- **Supabase**: Postgres with row-level security, anonymous sign-in, Realtime, RPC functions,
  private Storage buckets.
- **Browser APIs**: Geolocation, MediaRecorder (voice recordings and
  the slideshow video), Canvas, Vibration and Web Audio (arrival alert).
- **Leaflet + OpenStreetMap** for the teacher's map.
- **Cloudflare Workers** for hosting the static web build.

## What's in this repository

```
src/app/            pages: tour setup, live tour, demo, solo try-out, tour results, join
src/screens/        the group's phone and the teacher's screen (live and demo)
src/lib/tours.ts    tours, stops and tasks; which places a group can open; slides from the work
src/lib/tour-live.ts  live tours: saving work, loading results, ending a tour
src/data/tour-routes.ts  the Brighton trial route
supabase/updates/   the database changes for tours (places, private media, session events)
docs/screenshots/
```

Not included: the shared toolkit (`src/core`: UI, live sessions, place, media and safety kits).

## Status

In use since November 2026 by several teachers and more than 30 students, on a route through central
Brighton. Built and maintained by one developer (a teacher), alongside the school's other speaking
and writing tools, which share the same private toolkit.

Next: a route builder ("add a stop where I'm standing"), phones for helper adults, and video tasks.

## Licence

All rights reserved, © 2026 Gregory Ball. See [LICENSE](LICENSE).
