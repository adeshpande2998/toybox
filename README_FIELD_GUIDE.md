# Toy Box Game: field guide

One folder = the whole app. Nothing is ever sent anywhere by the app. Data stays on each tablet until you export it.

## 1. One-time setup (needs wifi, do it at home)

1. **Put the folder online once.** Easiest: drag the whole folder onto Netlify Drop (app.netlify.com/drop) and note the web address it gives you. GitHub Pages also works. The address only serves the app and the prompt audio. No participant data ever goes there. Keep the address private (anyone with it could open the game).
2. **On every tablet, on wifi, in Chrome:** open that address. Wait until the ID screen appears, then choose Chrome's menu → *Install app* / *Add to Home screen*. Open the app from the new home-screen icon once.
3. **Check:** tap *Researcher* (bottom of the ID screen), PIN, then look at the top line: it should say `persistent: yes`. Tap *Check audio files* to see which recordings are present.
4. **Test it offline:** switch the tablet to airplane mode, close the app, reopen it from the icon. It must open. Run `?demo=1` (add it to the address in a Chrome tab, not the icon) for a 5-minute dry run.

## 2. Before fieldwork

- **Change the researcher PIN** (default 2468): ask Claude, or edit `researcherPin` near the top of `index.html`.
- **Calibrate the noise:** with a sound-level meter at the headphones, the full-volume noise (65 dB condition) should read 65 dB, and the low one is exactly 20 dB quieter. If not, change `noise.rms` in `index.html`; keep tablet volume fixed.
- **Noise type** (`noise.type`): `changing` (see 3i) or a steady white / pink / brown noise.
- **Spoken clips:** the clips are in `prompts/mr/`, `prompts/hi/` and `prompts/en/` (listed in `prompts/README.txt`). They are computer voices, not recordings of a person. The tablet's own voice is never used: where a clip is missing, the Listen button is hidden and explanations show the caption only. Each rating row records whether a clip was played (`played_how`).
- **Translations:** Marathi and Hindi are first drafts and need a native-speaker check. Send the translator the `mr` and `hi` blocks in `index.html` (they are labelled). This now includes the new executive-function instructions (keys starting `ef`, `cb`, `hf`).
- After ANY change: bump `APP_VERSION` in `index.html` and `CACHE` in `sw.js` (same date string), re-upload, then open the app once on wifi on every tablet.

## 3. Running a session

Session flow: ID screen → **welcome cards (hello, about an hour, breaks, ₹250 thank-you, the three parts with the most that can be earned in each)** → headphones (sample noise; too loud → Call the researcher) → colour check (all four taps, then a score and one retry) → **PART 1: executive-function battery (the "number game" (digit span) and Hearts & Flowers, in random order; blocks numbered 1–4; guided practice before each; one block picked by lottery for ₹1 per correct answer) → short break → PART 2: picture game:** five animated placard cards (balls in boxes, two kinds of box, groups of 10, your job, look-and-decide) → "remember one section is picked" → 20 practice pictures → ready screen → 16 sections of 25 pictures (a section intro with the big per-answer amount, then for memory and noise sections a second screen with the extra rule and a one-question check the first time; rest/"End of section!" breaks that keep the headphones on; **no feedback of any kind after a section**; the bar at the top fills with the pictures done in that section) → "picture game finished 🎉" → **PART 3: listening exercise** (24 prompts rated 1–5; not paid, part of the study) → thank-you screen with a visible *Researcher: Next* button. The participant never sees her earnings on the tablet. There is no longer a hold screen between Part 2 and Part 3.

1. ID screen: one **5-digit participant ID** = centre (1 digit) + group (2 digits) + participant (2 digits), e.g. **50101** = centre 5, group 01, participant 01. The screen shows how it reads the ID. Pick the language → *Start*.
2. The participant does everything on her own, including the rating exercise. Language can be switched on most screens with the buttons at the top. Back is top left and Listen is top right. The *Call the researcher* button appears from the headphones screen on (not on the welcome cards).
3. (No researcher step between the picture game and the rating exercise any more.)
4. The final screen thanks the participant (🎉) and asks her to call the researcher. Run the outtake form with her first. Then tap **Researcher: Next** → PIN: the **payout screen** (researcher only) shows the total: visit fee (₹250) + the one executive-function block picked by chance (₹1 per correct answer) + the one information-task section picked by chance (its rate per correct answer, plus the memory bonus), with the correct count per section underneath for explaining. Pay from it, enter the amount in the outtake form (`payment_given_lab`), and tap **Researcher: save session file (.zip)**. Do not show the payout screen to the participant.
5. *Researcher* → PIN → *Start next participant*.

**If a tablet crashes or the page reloads:** open the app, enter the same ID. It offers *Resume this session*. It continues from the last answered picture. (A memory number that was on screen is shown again and that memory row is marked `resumed=1`; exclude or flag those in analysis.) If the crash happened inside Corsi, the number game or Hearts & Flowers, that task restarts from its beginning with the same sequences; `attempt` in `ef_corsi.csv` / `ef_digit.csv` / `ef_hf.csv` counts the restarts and the scores in `sessions.csv` use the latest attempt only.

**Stopping early:** *Stop session* (small link, top right). The visit fee is paid, and the draws are made among the blocks and sections played; the thank-you screen appears and the payout is available behind the PIN as above.


## 3-test. Testing the prototype block by block

Open the app with **`?dev=1`** (add `&demo=1` for short sections, or tap the **Short** button in the bar). A dark bar at the bottom has a **Jump to…** dropdown: Start (welcome, headphones, colour check) · Memory and attention games (whole, Corsi, digit span, hearts, flowers, mixed, break) · Picture game learning (intro cards, checks, practice, ready screen) · each of the 16 sections · rest break · After the pictures (hold, rating intro, rating prompts, thank-you, payout) · Tools (researcher panel, ID screen). You can jump straight from the ID screen; it starts a throw-away session (ID 999xx, flagged `dev=1`). When a game block is opened on its own, it ends on a *Block finished → Next block* screen that goes to the next block in the list. Data from dev sessions goes to the `dev/` folder on Dropbox.

## 3a. How information is shown (new)

No walls of text. Every information screen is a short **card**: one idea, large text and an emoji, with a **Next** button, dots showing how many cards there are, and **Back** to step through them. The important lines (the visit fee, how pay is decided, the rules of each game) are shown in a large highlighted box. Cards are used for the welcome, the memory/attention-games intro, each game's instructions, the picture-game intro and the rating exercise intro. Section intros are one short screen with the section's special rule and its pay line in large text. All card texts are `w1`–`w7`, `ef1`–`ef3`, `pi1`–`pi7` (plus the existing instruction strings) in `index.html`; edit them there, and the Marathi and Hindi blocks need a native-speaker check.

## 3b. Self-paced learning and help (v2026-11-30.2)

The participant learns each task by doing it, and can get more help without the researcher. The same pattern is used twice:

1. **Part 1, memory and attention games (stress → EF).** For each game (Corsi, digit span, hearts, flowers, mixed): short instruction → **guided practice with feedback** (this is the interactive demo) → *"Did the practice make sense?"* screen.
2. **Short break** (self-paced, no timer; she may take off the headphones). Then **Part 2, picture game (EF → information acquisition):** instruction screens → two comprehension checks → **guided practice pictures with feedback** → the same *"Did the practice make sense?"* screen → the 16 sections.
3. The *"Did the practice make sense?"* screen offers: **Listen to the explanation** (short animated scenes with narration, specific to that task: block order forward/reverse, hearts, flowers, mixed, or the picture task and how to answer), **Practise again**, **Call the researcher**, or **I'm ready to start**. After the explanation ends she lands back on this screen, so she can listen again, practise again, call you, or go on.
- **Call the researcher** (only on the *Did the practice make sense?* screens, and on the headphones screen for "too loud"; deliberately not on cards, the colour check, explanations or trials): shows "please knock on the table"; only your PIN returns her to the screen she was on, so you can walk her through it again.
- **🔊 Listen** is only on the rating practice and rating screens (see 3i); the other instruction screens have no Listen button. **← Back** (top left) is on the colour check, EF instruction screens (one step at a time), practice intro, comprehension checks, the first section intro and the rating prompts (Back on a rating deletes the previous answer so there are no duplicates). There is **no Back during data collection** (test rounds, test trials, number recall, sections).
- *Practise again* repeats the same practice (Corsi: three new random sequences of length 2, 3 and 4; hearts/flowers: a new random trial list; picture task: the same practice pictures). Rows carry `practice_round` (Corsi, picture task) or `practice_attempt` (hearts and flowers) so repeats are visible.
- Everything she does is logged in `help.csv` (listen, back, explanation start, practice again, ready, researcher call and resume) and counted in `sessions.csv` (`help_listens`, `help_explanations`, `help_practice_again`, `help_researcher_calls`), a measure of how much help each participant needed.
- **Audio:** the explanations are spoken by clips in `prompts/<lang>/`; see 3i.
- The animations are small SVG scenes in the app (no GIF files), so they work offline and can be paused.

## 3f. Shorter practice and new rating exercise (v2026-12-22.4)
- Picture practice is **10** pictures (was 20).
- Rating exercise: intro cards, then a **worked example** (four suggestions; a finger taps 1, 2, 4, 5), then **two practice suggestions** she answers herself. An answer at the far end of the scale gets one reminder and a second try; 3 is always accepted. Practice answers go to `help.csv` (screen `rating_practice`), not `ratings.csv`.
- She rates **16** suggestions (10 before v2026-12-31.4), the same for everyone, in random order: cards 2.5, 2.6, 3.2, 3.5, 6.1, 6.5, 9.2 and 11.1, each in its concrete and "why" version (`RATING_CARDS` in `index.html`).
- The rating suggestions use the official Marathi and Hindi wording (`PROMPT_TR` in `index.html`, v2026-12-22.7). Urdu was supplied too but the app has no Urdu.
- "Why" prompts use the short wording ("Why do we need electricity?"). Check against the PAP.
- After practice, a screen says those were just practice, there is no right or wrong answer, and shows the 1–5 scale again (v2026-12-22.5).
- The ethics application (v9) still says 20 practice pictures, 24 prompts and no feedback in the rating exercise.

## 4. Executive-function battery (new)

Purpose: person-level measures of the stress → executive-function link, collected before the information-acquisition task. About 10 minutes, unpaid, tasks in random (seeded) order.

- **Corsi blocks** (visuospatial working memory). **SWITCHED OFF since v2026-12-31.4** (see 3k); the code is still there. Nine blocks light up one at a time; the participant taps them in the same order (forward only; the backward half was dropped on 29 Dec 2026). Three practice rounds (spans 2, 3 and 4) with feedback per direction (green *Correct!* / red *Not this time*). The squares are called the *square game* on screen so "block" only ever means a payment block. Test spans start at 2 and go up to 9, two rounds per span; a direction ends when both rounds at a span are wrong. Scores: span (longest span passed), number correct, total score (span × number correct).
- **Digit span, forward ("number game")** (verbal short-term memory; added 29 Dec 2026). Digits appear one per second; after a 1-second pause she types them in the same order. Two practice rounds (2 and 3 digits) with feedback, then 10 test rounds without feedback, starting at 3 digits. Adaptive: one digit longer after a correct round, one shorter after two misses in a row at the same length (between 2 and 9). OK works only when every box is filled, so she guesses if unsure. Procedure after Woods et al. 2011 (https://doi.org/10.1080/13803395.2010.493149), but on screen with a keypad instead of spoken. Scores in `sessions.csv`: `digit_mean_span` (**main score**: the length she gets right about half the time), `digit_max_span`, `digit_two_error_span` (the traditional span), `digit_n_correct`.
- **Hearts & Flowers** (inhibition and cognitive flexibility; Davidson et al. 2006). 20 hearts, 20 flowers, 40 mixed. Hearts block: tap the button on the SAME side as the picture. Flowers block: tap the OPPOSITE side. Mixed block: both rules alternate. Practice with feedback before each block; under 75% correct repeats the practice once, then the participant is told to call the researcher. Scores are accuracy-based because reaction-time difference scores are unreliable.
  - Inhibition cost = hearts accuracy − flowers accuracy.
  - Mixing cost = pure-block accuracy − accuracy on repeat trials in the mixed block.
  - Switch cost = repeat − switch trials inside the mixed block.
  - RT versions are also given (correct trials, RT ≥ 200 ms).
  - **Main score (planned): speed and accuracy combined in the mixed block** = z(`hf_acc_mixed`) − z(`hf_rt_mixed`), the balanced integration score (https://doi.org/10.3758/s13428-018-1076-x). It needs the whole sample's mean and SD, so compute it in the analysis, not on the tablet.
- Stimuli are grey, amber and dark grey (never red or blue), so they do not interfere with the colour check or the main task.
- Knobs in `CONFIG.ef`: `corsi.directions` (add `'backward'` to bring that half back), `corsi.maxSpan`, `digit.rounds`, `digit.startSpan`, `digit.showMs` / `gapMs`, `hf.nCongruent / nIncongruent / nMixed`, `hf.respWindowMs`, `hf.minPracticeAcc`.
- **Ethics:** this adds two tasks and about 10 minutes, so it needs a v10 amendment. Corsi and Hearts & Flowers involve no deception. Payment is now a lottery (visit fee + one random EF block + one random section), so v10 must describe it and say participants are told this on the tablet before starting.

## 5. Getting the data off the tablets

**Dropbox upload (new).** The ID screen has an *Upload to Dropbox* button (it shows how many sessions are not yet uploaded). One-time per tablet, on wifi: *Researcher* → PIN → *Link Dropbox* → *Open Dropbox*, sign in and Allow, then type the code Dropbox shows into the app and tap *Finish linking*. After that, tapping *Upload to Dropbox* on any wifi connection sends each new or changed session as a zip into the Dropbox app folder (`toybox_`). Dev and demo sessions go to `dev/` and `demo/` sub-folders. The Dropbox app has write-only access to its own folder, and the tablet keeps a refresh token (not the Dropbox password). An upload never changes the *Exported* flag: keep exporting zips as a backup, and only delete sessions from a tablet after you have checked them in Dropbox. The ethics and data-management text must say that coded session data is uploaded to Dropbox (the app key is in `DROPBOX_APP_KEY` in `index.html`).

- Each saved zip goes to the tablet's *Downloads* folder. The Researcher panel lists every session on the tablet with an *Exported* column (red NO = not yet exported) and can export *all not-yet-exported* sessions as one zip.
- At home: copy the zips off (USB cable, or upload from the tablet over your home wifi to your own cloud storage).
- **Only delete sessions from a tablet after the zip is safely copied elsewhere.** The panel's delete button only removes sessions already exported. Do **not** clear Chrome's site data or uninstall the app. That erases unexported data.

Each zip contains: `trials.csv` (one row per picture), `memory.csv`, `ratings.csv`, `ef_corsi.csv` (one row per Corsi round, practice and test), `ef_digit.csv` (one row per number-game round), `ef_hf.csv` (one row per Hearts & Flowers trial, practice and test), `checks.csv` (colour and comprehension checks), `sections_and_payment.csv` (per-section accuracy and pay), `sessions.csv` (one row per session, now including the executive-function scores: `corsi_forward_span`, `corsi_backward_span`, `hf_inhibition_acc_cost`, `hf_mixing_acc_cost`, `hf_switch_acc_cost`, and the RT versions), and `session.json` (everything). Open the memory and digit-span CSVs with digits imported as *text*, or leading zeros (e.g. 012) are lost in Excel.

## 6. Notes for the ethics description (v9, to become v10)

- The app now stores an optional **tablet label** (a study code you type in the Researcher panel). Leave blank if you want no device-level code at all.
- No device identifiers, user-agent or audio are stored. The researcher PIN is not saved in the data.
- Practice includes comprehension checks on the box row and on the question, with the explanation shown after a wrong answer and "call the researcher" after two wrong tries.
- The payout screen is researcher-only (PIN). It shows the visit fee, the EF block and the section picked (seeded by the session seed, so reproducible), and each pay component; a reference table lists every section's correct count. The participant is told before the EF games and on the practice screen that one block/section is picked by chance and that she is paid at the end of the visit. Draws happen only among fully completed sections (all played if none is complete). `sessions.csv` has `total_payment, payment_showup, payment_ef, ef_block_paid, payment_section, section_paid_position`; `sections_and_payment.csv` has `selected_for_pay, paid_total`.
- Sections have 25 pictures. In memory sections the pictures are split into two blocks (12 and 13) with one number each. There is no feedback after a section; practice pictures still show right/wrong.
- **v10:** executive-function battery (Corsi blocks, Hearts & Flowers) added before the practice, about 10 minutes, unpaid.


## 3c. What changed on 30 Nov (v2026-11-30.6 to .11)

- **Buttons:** Listen top right, Back top left; Call the researcher only on the ready screens (end of each instruction block) and on the headphones screen.
- **Welcome:** 😌 for breaks, 🙏 "₹250 as a thank-you for coming today", one card per part with the maximum earnable: Part 1 up to `payPerCorrect × nMixed` (₹40), Part 2 up to `trialsPerSection × payHigh + wmBlocks × wmBonus` (₹110), total ₹400. These are computed from `CONFIG`, so they change if you change trial counts or rates. (In `?demo=1` the numbers are smaller.)
- **Colour check:** the participant completes all four taps; any mistake shows "You got 3 of 4. Try again!" and one retry; a second imperfect round ends the session.
- **Part 1:** blocks numbered in the order met; "Block k starting now!", "Rule change!", "End of block k!" cards; animated squares/finger and heart/flower intros; ready screen order *Practise again* → *Listen to an explanation instead* → Call → Go.
- **Part 2:** the picture-game intro is the five toybox placards (SVG, animated) plus a look-and-decide card; the quiz before practice was removed; section intro = pay screen first, then (memory, noise, changing pictures) a second screen with the extra rule: memory shows ₹5 per remembered number in big type, noise a headphone card, changing pictures an animated strip. **Memory and noise sections start with one picture-based check the first time they appear** (`checks.csv`: `wm_quiz`, `sound_quiz`; a second miss tells her to call the researcher).
- **Part 3:** intro cards (study note first, a think-and-pick animation), a "Let's start!" screen, then one screen per prompt: the prompt text, a grown-up-speaking picture, Play again, and the 1–5 scale with *Very easy to tell* / *Very hard to tell* inside buttons 1 and 5.
- **Not done yet:** Marathi/Hindi for all new strings (they fall back to English); audio recordings for the new help screens; a picture-based "did you understand" check after the practice pictures (the old two-question text check is in the code, `screenChecks`, but no longer used).

## 3d. What changed on 22 Dec (v2026-12-22.2)

- **Part 2 story simplified** (first set of instruction cards, 15 screens, including one showing that a box is picked again for every picture, from the same or a new group): a teacher asks a child to sort 1500 red and 1500 blue balls into 30 boxes; the child makes 15 of each type; the teacher makes 3 groups of 10 (7/3, 5/5, 3/7 more red/more blue); one group, then one box, is picked. New "the three groups are different" screen, redrawn pictures, and ₹1 and ₹4 shown side by side. This replaces the placard description in 3c. The second set of cards, quiz, practice and sections are unchanged.

## 3e. Updating a tablet or phone (v2026-12-22.3)

When a newer version is online, the ID screen shows **Update available** with an **Install update** button. It needs wifi or data. Saved sessions stay on the device, but an unfinished session cannot be resumed on the new version (the app asks first). Finish or export sessions before updating, and avoid pushing changes during fieldwork days.

## 3g. Section order and noise wording (v2026-12-29.1)

- **Baseline is balanced over the session.** The 16 sections are still in random order, but each half (sections 1-8 and 9-16) now always has one ₹1 and one ₹4 baseline section, at random positions. The other 12 sections fall anywhere. Before this version it was a plain shuffle, so all four baseline sections could land in one half.
- **Noise is continuous** for the whole noise section (45 or 65 dB). This is the intended design. The headphones screen, and the Marathi and Hindi noise-section notes, now say so (they still described short noises). The Marathi and Hindi wording is a draft. Ethics v9 still describes 1-2 second bursts on about 1 picture in 3, so v10 must change it.

## 3h. Number game and new number rules (v2026-12-29.2)

- **Number game (digit span forward) added** to Part 1, straight after the square game. **Corsi backward removed.** Hearts and flowers blocks now have 20 test trials each (were 16); the mixed block stays at 40. Part 1 still has five paid blocks, and the most she can earn in total is still ₹400.
- **Numbers to remember** (number game and memory sections) now follow the same rules: digits 1–9 only, no digit repeated, neighbouring digits at least 3 apart. Before, memory numbers were fully random and could be easy (777, 123).
- Marathi and Hindi for the number game are drafts and need a native-speaker check. New recording needed: `help_digit_1`.
- **Ethics v10** must describe the number game and drop Corsi backward.

## 3i. Changing question, changing sound, shuffled games (v2026-12-29.6)
- **Changing-question sections replace the changing-groups sections** (`cond` = `rule`). The question above the box is "Which colour has MORE balls?" or "Which colour has FEWER balls?". The changes come at random places in both doses; the only difference is how many: 6 (low) or 12 (high) in 25 pictures (`doses.rule`). In every other section the question is always MORE.
- **What is made salient:** a change of the question. In practice it gets its own red "The question has changed!" screen (before / now); the last change in the short practice is not announced, as in the game. A change of the group of boxes is now only a small "new group" label on the strip in practice, and nothing in the paid sections.
- **Practice groups** change after 3, 3 and 4 pictures (they used to change on almost every picture).
- **Buttons** now say Red / Blue (they said More red / More blue).
- **Practice:** 10 pictures, 5 asking for MORE and then 5 asking for FEWER, with feedback. The short practice before the main game has 4 pictures with the question changing. One quiz question is about FEWER.
- **The group** (strip at the top) changes after every 8 pictures in every section (runs of 8, 8 and 9; it used to leave the last picture with a group of its own).
- **Sound:** both doses use a non-speech sound that keeps switching between bands of noise and tones. Each piece lasts a random 0.5 to 1.5 seconds, the same way in both doses, so only loudness differs (45 or 65 dB). `noise.type: 'changing'`. Calibrate with a sound-level meter averaged over about 30 seconds.
- **Part 1:** the three games come in a fully random order (six orders). Hearts, flowers and mixed keep their order.
- **New columns in `trials.csv`:** `rule` (what the question asked for), `rule_switch` (1 = the question changed on this picture), `correct_red` (the right answer to the question asked), `noise_seed`. `red_majority` still says which colour has more balls.
- **Fixed:** a quick double tap on Next in practice skipped a picture.

## 3j. Marathi and Hindi (v2026-12-30.2)
- Every participant screen now has Marathi and Hindi, including the words inside the pictures (`pic...` strings). Only the researcher screens are in English.
- The lines from the translation sheet, the older lines reworded to match it, and the picture words and the corrections are four `Object.assign(STRINGS.mr / STRINGS.hi, ...)` blocks just above `makeT`. A later block overrides an earlier one.
- The welcome card says "The games take about 1 hour" (it said "The session lasts about 1 hour").
- Hindi speaks to the participant in a gender-neutral way (आपको क्या करना है?, not करेंगे or करेंगी). Keep it so in new lines.

## 3i. Spoken explanations (v2026-12-31.1)

- **Clips:** 23 per language (Marathi, Hindi, English): 11 for the explanations and 12 for the suggestions (10 rated, 2 practice). Computer voices from AI4Bharat Indic-TTS (open, MIT licence), man's voice, all at the same loudness. Ethics v10 must say these are computer voices.
- **Which explanation plays:** hearts and flowers explains only the block she is on. The picture game has two explanations: the game itself (after the first cards), and the number, the sound and the changing question (after the second cards). After the practice she can hear both.
- **Listen button:** shown only on screens that have a clip. A clip stops when the screen changes, and a second tap restarts it. Plays in the rating practice are logged in `help.csv` (`<suggestion>:listen:file`).
- **Changing a line:** change the text in `index.html` AND make a new clip with the same file name, then bump the version. Otherwise the voice and the screen say different things.
- **v2026-12-31.2:** "This is normal" removed from the changing-sound line in Marathi and English (already gone in Hindi); two typos corrected in the official suggestions (Hindi 2.5: करें; Marathi 11.1: प्राण्याचा), after Hindi 11.1 (ऐसे जानवर) in .1. The printed field cards may still have the old spellings.

## 3j. When the app sends her to the researcher (v2026-12-31.3)

- After two wrong answers to the same quiz question, and after two hearts-and-flowers practices under 75% correct, the only way on is the researcher's PIN. Before this version she could tap Continue.
- Explain with the printed help card for that topic, then enter the PIN; the app goes on to the next step.
- `help.csv` logs these as `sent_to_researcher` (screen `quiz_...` or `hf_practice_...`). When she asks for help herself it is still `call_researcher`, so `help_researcher_calls` in `sessions.csv` counts only her own calls.

## 3k. Sixteen suggestions, no square game (v2026-12-31.4)

- **Rating exercise:** 16 suggestions instead of 10. Cards 2.6, 3.2 and 6.5 are added to 2.5, 3.5, 6.1, 9.2 and 11.1. Six new clips per language, same voice and loudness.
- **The square game (Corsi) is switched off.** Part 1 is the number game and Hearts & Flowers, in random order. There are four paid blocks, numbered 1-4; the most she can earn is still ₹400. The `corsi_...` columns and `ef_corsi.csv` no longer appear, and `ef_attempts_corsi` is empty.
- **To bring it back:** add `'corsi'` to `CONFIG.ef.games`, change "two games" back to "three games" in the texts (`wp1`, `ef1`, `brkText`, in all three languages), and add `help_corsi_fwd_1` to `HELP` in `sw.js`.
- **Fixed:** a session stopped after the number game, before any other game or picture, was skipped by *Upload to Dropbox* and by *Export all NOT yet exported*. Both now include it.
