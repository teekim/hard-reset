# Hard Reset — 90-day training & diet tracker

Single-page PWA, no framework, no build step. `index.html` + `css/app.css` + `js/app.js`.
Owner: Rafael. Trains Tue/Thu/Sat at 20:00–21:15, Push/Pull/Legs. Current plan started
2026-11-26 (restart). Body: 186 cm, ~80.4 kg, ~14.3% BF, lean mass ~68.9 kg (26 Nov 2026). No natto or neba-neba foods.

## Run

```
npm install          # jsdom only, for tests
npm start            # serves at http://localhost:5173
npm test             # boots the real page in jsdom and drives it like a thumb
```

Phone: serve or host it, open in Safari, Share → Add to Home Screen. `manifest.json` + `sw.js`
give it an icon, full-screen mode and offline shell.

## Non-negotiable rules for changes

1. **Run `npm test` before and after every change.** It executes the real page; stubbed unit
   tests missed real render crashes twice in this project's history (TDZ errors, negative
   array index). If a test needs updating, update it — never delete it.
2. **Never change the storage key** (`hardreset-v4`) or the state shape without a migration.
   The user's log lives on his phone; a breaking change erases 90 days of data.
3. **Never write to `state.pb` / `state.hist` from a Return session** (`returnMode` guard).
4. **Dark theme only.** `color-scheme: dark only` is deliberate — the UI turned white in
   daylight before this was pinned. Do not add a light theme.
   The look is black steel with red neon (`--neon`), set by the owner on 30 Nov: black surfaces, red glow on
   the frame (top bar, dock, section bars, Start buttons). Session accents still colour the day. No navy.
5. **One write per burst.** `save()` batches; `flush(true)` forces. Storage is rate-limited —
   a write per tap gets rejected. `SETTLE`/`MIN_GAP` in app.js are tuned; leave them.
6. All text the user reads is plain, direct, no hype. Match the existing motivation lines.

## Architecture (js/app.js, top to bottom)

| Section | What it owns |
|---|---|
| schedule constants | `START` (from `state.opt.start`), `DAYS=90`, phases, `DELOAD_WEEK=9` |
| exercise data | `PUSH/PULL/LEGS/REST/RETURN` — `E(name,sets,reps[3 phases],group,muscles[],cue)` |
| `SESSION`, `sessionFor(d)` | weekday → session, overridable per day via `state.d[k].override`. A session done a day early (yesterday overridden to today's session, with sets ticked) turns today into recovery (`movedEarly`). The switcher row states the plan and keeps the six options behind Change (`swOpen`) |
| week by week | `WEEKS` (13 entries: title, description, `rir`, `plus`, technique flags) → `weekPlan(i)`. `sessionFor(d)` = `weekAdjust(baseSessionFor(d), dayIndex(d))`: it returns the session with that week's set counts and a `tech[]` list per exercise (deload included), so every caller sees the same numbers. Week 1 is the plain plan. `renderWeeks()` draws the roadmap on Plan; the week card is the first row of `#work` |
| women's plan | `state.opt.sex==='f'` (absent = men, so no migration). `isF()`, `W_PLAN` → `womenSessions()`: same days and session keys, glute/leg-biased split built only from existing lifts. Always go through `sessMap()` / `byKey()`, never the `_M` tables. `sexK(name)` scales starting loads, `targets()` gives kcal/protein (men fixed 2450/2050/175; women Mifflin-St Jeor from weight and height, age taken as 30, 15% under maintenance, floors 1400/1300), `nums()` swaps the men's numbers in translated text, `portion()` scales grams in meal lines. `PHOTO_F` holds 32 pictures of a fictional model (neon shoes marked UVX, the owner's event brand) for all 35 names; `VIDEO_F` is still empty, so her player shows the photo. A missing entry falls back to the pictogram, never to the owner's photos. Switch: `#sexSw` at the bottom of Plan. Body tab: `miles()`/`stages()`/`goalBf()` pick `MILESTONES_F`/`STAGES_F` (24→19%, goal 20%, never lower) and the FFMI note uses 17/19 with 18 as the mark; the figure itself is still the male schematic |
| dog training | Fifth tab (`data-tab="dog"`, `#dogRoot`, `renderDog()`), placed just before `renderAll`. A separate 90-day obedience plan for the owner's Shiba, Tequila, who already knows the basics: `DOG_DRILL` (12 cues), `DOG_WEEKS` (13 weeks × 3 drills with that week's goal), `DOG_HABITS` (walk, two short sessions), `DOG_RULES`. Own log in `state.dog={start,name,d:{[ymd]:[bool×5]}}`, written only through `dogWrite()` and only on a tick, so it never touches the lifting log; `resetAll()` keeps it and restore carries it. Today only, no day navigation. Strings are registered in all three languages where they are written (`D3(en,es,ja)`); `{dog}` is replaced by the name via `dogText()`. `#dogGo` starts a 5 min dock timer. `DOG_PHOTO` (drill key → file) holds one AI picture per drill, generated from two photos on Tequila's own Instagram (@uvxteki) and hotlinked like the others; `onerror` removes it. Recall advice keeps the long line on: do not write anything that suggests off-lead near roads |
| scroll neon | `#neonRail` (end of app.js): a rail on the right edge that glows and throws sparks while the page scrolls. No pointer events, hidden in the player, off with reduced motion |
| `WARM`, `DAILY`, `mealsFor()`, `GYM` | warm-ups; habits (sub-text may be a function of (isTrain, phase)); meals come from slot pools `TB/TL/TD/TS` (training) and `RB/RL/RD/RS` (rest), indexed by the day's position in the plan. Pool sizes are coprime, so all 90 days differ; keep new items within ~30 kcal of their slot so any combination scores the same. Sunday dinner is the free meal; gym 20:00 |
| food mode, swaps, shopping | `foodIsTrain(d)` decides the menu and targets, not the session: a lifting day with no sets and no session started drops to rest-day food from 21:00 (`foodAuto`), and `r.food` ('rest'/'train') pins it by hand from the `.row.fmode` card on Food. The session itself is never changed, so a skipped day still counts as missed for make-ups. `mealPools(train,dow)` + `r.swap={'t2':3}` (t/r menu + slot → option index) power the Swap button; a logged meal cannot be swapped. `SHOP` (regex → item, category, g/ml/pc/use) and `shopParse(line)` read the English meal lines; `shopList(from,7)` adds up the next 7 days (portions scale for the women's plan) and `renderShop()` draws the folded list under Food. Ticks live in localStorage (`hr-shop-<ymd>`), not in state. A new meal line must parse to at least one item (a test walks every pool) |
| food icons | `FOOD_ICON` (37 line icons; each fruit, each meat and the main vegetables have their own (leaf covers spinach, salad, greens, asparagus, courgette) on a 24 grid, same stroke as the tab icons) and `FOOD_KEY` (words in the English meal line → icon; match the key, never the translation). `FOOD_COL` colours each by kind of food (reds meat, blue fish, yellow egg, amber carbs, green vegetables, purple/pink fruit, pale blue dairy) as stroke plus a faint fill. `foodKeys(line)` returns up to five in the order written, `foodIcons(line)` draws them under the meal title on Food. A new meal must match at least one keyword (a test walks all 90 days); watch lookalikes: rice cakes, salad chicken, tuna steak |
| `MCOL` | one colour per muscle group — rows (`--mg`), player chips, load bars, heatmap, today strip. Never reuse the session accents for this |
| `LOADS`, `suggest()`, `verdict()` | per-exercise bodyweight ratios; double progression up/hold/deload; `easingIn()` 85% after a Return |
| load-outs | The owner's gym: 20 kg bar (`BAR_KG`), plates 25/15/10/5/2.5 (`PLATES`), dumbbells in 2 kg steps. `loadStep(u)` rounds suggestions to loadable weights (bar and plate-loaded 5 kg, dumbbells 2 kg, pin stacks 2.5), `incFor(name)` is the real jump, `gearText(name,w)` spells the load-out (bar + plates per side, which dumbbells, pin) and `gearLine()` puts it under each row's sets and in the player. Barbell totals always include the bar |
| trend / `calorieCall()` | least-squares weight slope → ±150 kcal advice. Targets 0.25–0.70 kg/wk |
| state + persistence | dual-layer (host `window.storage` + localStorage), newer-copy-wins by `savedAt`, loss-detection marker, rolling backup key |
| render | `renderPunch()` (90-day grid), `renderDay()` (Today tab), `renderRing()`, `renderWeightChart()`, `renderLifts()` |
| tabs | five `.tab[data-tab]` panels in index.html; `showTab()`; last tab remembered in localStorage; swipe on Today changes day |
| live workout | `#startCta` → `gymStart()` + `openPlayer()`. `renderPlayer()` is a full-screen one-exercise-at-a-time view; `tickSet()` is shared with the row pips; `commitLoad()` logs weight/reps and fires `celebratePR()` on a new PB; rest shows as `.pl-rest` overlay driven by the same timer; header shows one segment per set (`.pl-segs`) and a live m:ss clock (`plElapsed`); `#plUp` is the one-line up-next card and opens `openQueue()` (the whole session, tap to jump); gestures in `bindPlayerSwipe()`: left/right = next/previous exercise (works over the rest overlay), up from the bottom = queue, down = close it; `finishWorkout()` → summary sheet (`#summary`) with volume, PRs, vs-last |
| session clock | `runningGym()` + `tickSession()` (one 1 s interval) drive every `.sess-clock` and the `#sessPill` in the top bar; a session left running over 5 h is ignored |
| session review | `logTick()` (called by `tickSet`) writes `r.ev=[[sec since gym start, exercise, set],…]` while a session runs. `sessionReview(r,ex)` turns it into gaps, score (50% sets done, 30% rest vs plan, 20% no stall), `reviewTips()`/`tipText()`; `reviewHTML()` draws the timeline and gap charts in the finish summary; `.row.lastrev` shows last time's focus on the next same session; `renderReviews()`/`showReview(k)` on Plan. A gap includes the set itself (`SET_TIME`) — say so wherever it is shown |
| anatomy | `anatHalf(w,h)` draws the LEFT half of a tall front/back figure (arm, torso, regions keyed by muscle group) and everything mirrors it. `ANAT` is the default build. Three users: `silhouette(f)` (Body ladder: waist/hips narrow and regions fade in by stage), `anatFigure(view,fillFor)` (Plan heatmap), `muscleFig(group)` (small marker beside muscle names in rows, player and queue; back view for back/post/calves). Change a muscle shape once here |
| heatmap / milestones | `renderHeat()` (front + back `anatFigure` on Plan, sets this week vs `HEAT_TARGET`), `renderMilestones()` |
| pictograms | `PICTO` (42 stick-figure SVGs, 48×48, body/gear/head strokes), `ALIAS` name→key, `picto(name,cls)`. Rows, warm-ups, player and library all use it. Draw new ones in the same system; check them on a contact sheet before shipping |
| photos | `PHOTO` (exercise name → file on `PHOTO_BASE`), `hero(name)` in the player, `.lib-photo` in the library, `openPhoto()` lightbox. AI-generated images of the owner, hotlinked from Higgsfield; `onerror` falls back to the pictogram. Motivation only, never the form reference. Move them into `img/` when the files are available |
| warm-up photos | `WARM_PHOTO` (warm-up name → file, 15 pictures of the owner; the three bike/rower names share one) and `warmPhoto(name)`; `renderWarm()` puts it in `.warm-ph` with the pictogram behind as the fallback. In the women's plan only her own pictures qualify, so most warm-ups show the pictogram |
| clips | `VIDEO` (exercise name → 5 s MAGI-2 clip made from that exercise's photo). `hero()` plays it muted, looping and inline in the player with the photo as poster; tap pauses. The library shows it with controls and `preload="none"`. `onerror` drops back to the photo, then the pictogram. Motivation only: AI motion is not a form reference |
| backdrops | `#bg` (empty industrial gym, `BG_ROOM`) behind the whole app and a picture behind the hero ring (`paintBackdrops`: the day's first lift, or `BG_RACK` on rest days). Hotlinked like the photos and shown only after they load; without them the CSS gradients carry the look |
| music | `state.opt.spotify` holds one cleaned `open.spotify.com` link (set at the bottom of Plan, `cleanSpotify`). `musicBtn()` renders a real `<a target=_blank>` on Today (`#musicToday`) and in the player header so iOS hands it to the Spotify app; with no link it leads to the setting. No Spotify API, no login. `MOTI` adds two audio-only motivation searches (Spotify, YouTube Music) under the Today button; audio cannot be pulled out of YouTube videos, so these open the music apps |
| library / random | `BUILDS` (what each movement does for the physique), `allExercises()`, `renderLibrary()` on Plan (built once). `RANDOM_POOL` + `shuffleWorkout(seed)` → `randomSession(names)`; a day's shuffle is stored in `state.d[k].randomEx` with `override:'random'` so it is stable until re-shuffled |
| physique ladder | `renderPhysique()` + `silhouette(f)` on Body: the anatomy figure morphing across `STAGES` (bf %), each stage dated from `projection()`. Schematic only — never present it as a photo or a prediction of his body |
| missed / make-up / Return | `missedSessions()`, `suggestedMakeup()`, `daysSinceLift()`, `needsReturn()` (≥10 days) |
| timer | `restFor()`: 30 s core, 60 s everything else between sets, `NEXT_REST` 90 s after the last set of an exercise while a session runs (owner's choice — do not lengthen); `#tmMinus`/`#tmPlus` nudge a running countdown by 15 s from the dock; spoken 3-2-1 then "Go. Next!" in the deepest male voice the phone offers (`coachVoice()`, pitch 0.6), soft haptics, `Voice` toggle |
| frame | `heightCm()` (`state.opt.height`, default 186) + `renderFrame()` → BMI, lean mass, FFMI under the weigh-in inputs |
| resets | session / day / all, `restartFromToday()` |

State shape (`state`): `{ d:{[ymd]:{daily[],sets{},meals[],warm{},load{},open{},gym{},ev[],steps,override,randomEx,food,swap{}}}, w:{}, bf:{}, pb:{}, last:{}, hist:{}, opt:{start,warm,warmShut,voice,lang,nnShut,height,spotify,sex}, dog:{start,name,d}, savedAt }`

## Languages

English is the source and the key; Spanish is `I18N.es` and Japanese is `I18N.ja` (about 650 entries each, both on line 5 plus the small `Object.assign` blocks). Every new string needs both. Wrap anything the user reads in `t()`.
State keys — exercise names, dates — stay English; only display is translated. Static HTML uses `data-t="English text"`.
Sentences built from numbers branch on `LANG==='ja'` / `LANG==='es'` in place. Never name a local variable `t` in a function that
renders text (it shadows the translator — this broke the coach panel once). After adding strings, run the leak
scan idea in the tests: render with `opt.lang:'es'` and look for English.

## Layout rules

- Today / Plan / Body / Food tabs, plus Dog (its own plan, see dog training). Each tab has one bold element (session ring, 90 grid, weight chart); keep everything else quiet.
- Timer + tab bar are fixed in `#dock`. Idle, the timer is one row (time, label, `#tmMore`, Start); presets, Voice and Reset show only with `#timer.open`. While the timer runs it is one row too: time, label, −15, +15, Pause. Do not add more.
- Warm-up header: `#warmTog` (title, done count, chevron) folds the list via `state.opt.warmShut` and folds itself when every item is ticked; the `#warmSw` switch beside it turns warm-ups on or off. Keep both. Each warm-up row (`.row.warm-row`) opens and closes like an exercise row: the first undone one is open, tapping `.warm-head` toggles it (in memory only, `warmOpen`), and the open row shows the big photo, the how-to and the Start button.
- Today header carries the `#journey` strip (day N of 90, three phase segments). Library groups on Plan are folded `button.lib-g` + `.lib-set`.
- Do not reintroduce tracked-out all-caps labels on small text; display caps are only for `.disp` headings.
- Every exercise row is rendered inside `#work` and must keep its ids/classes (`.pip`, `.load input`, `.stp`, `.exhead`) — tests and the swipe guard depend on them.
- Set ticking goes through `tickSet()` only, so the player and the row pips can never disagree.
- The heatmap uses a fixed warm colour, not the day accent — it is a weekly view, not a daily one.
- `touch-action:manipulation` is set app-wide to stop iOS double-tap zoom — do not remove it.
- Radii: `--r` 12px cards, `--r-sm` 9px controls, `--r-xs` 7px small, 999px chips. No hard corners anywhere.
- The exercise list is collapsed except the next exercise to do (`.row.ex.next`). Row head: photo thumbnail (`thumb()`, tap = open the player there), name, target, technique chips, progress bar; swipe right ticks the next set, left unticks the last. The day-swipe ignores `.exhead` for that reason.
- The player fits one screen: `.pl-body` is a flex column and `.pl-hero` takes whatever height is left, with the photo in `object-fit:contain`. The clip is sized in exact pixels by `fitVideo()` from its own width and height (iPhone Safari ignores object-fit on video and cropped the head); the photo shows until the clip has a size (`.vidready`). The cue shows two lines and opens on tap (`.pl-cue.open`). Check 390×844 and 375×667 after any change to the player.
- Exercise rows are three visual rows: head (name + target + primary muscle), set pips with the planned kg under each, log row. Muscle chips are hidden in rows (`.row.ex .muscles{display:none}`) and only shown in the player.

## Known gaps / next ideas (in priority order)

- Export log as CSV.
- Native wrapper (Capacitor) if a store listing is ever wanted — the PWA is sufficient today.

## Test harness

`test/harness.js` boots the page with a pinned clock (`now:[y,m,d,h]`), fake host store (`db`),
fake localStorage (`ls`) and an optional `seed` state. `test/run.js` is the suite. Pattern:

```js
const A = boot({ now:[2026,8,25,18], seed }); await sleep(1500);
A.click(A.d.querySelector('#work .pip')); await sleep(SETTLE);
check('label', JSON.parse(A.db['hardreset-v4']).d['2026-08-25'].sets[0][0] === true);
```
