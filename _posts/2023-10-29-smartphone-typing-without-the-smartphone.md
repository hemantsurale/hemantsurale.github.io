---
layout: post
title: Smartphone typing without the smartphone
date: 2023-10-29 10:00:00-0400
description: STAR turns the sides of your index fingers into an AR keyboard you type on with both thumbs, reusing smartphone skills. It reached 21.9 WPM after 30 minutes.
tags: ar text-entry typing
categories: papers
thumbnail: /assets/img/publication_preview/STARUIST23.jpg
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: UIST '23
  authors: Taejun Kim, Amy Karlson, Aakar Gupta, Tovi Grossman, Jason Wu, Parastoo Abtahi, Christopher Collins, Michael Glueck, Hemant Bhaskar Surale
  affiliation: Reality Labs Research, Meta; University of Toronto; KAIST; Carnegie Mellon University
  venue_full: "UIST '23: ACM Symposium on User Interface Software and Technology, San Francisco, CA, USA"
  links:
    - { label: PDF, url: "https://arxiv.org/pdf/2511.21143" }
    - { label: ACM DL, url: "https://doi.org/10.1145/3586183.3606803" }
    - { label: All publications, url: "/publications/#kim2023star", local: true }
tldr: STAR lets you type in AR the way you type on a phone, with both thumbs on a keyboard overlaid on the sides of your index fingers. After 30 minutes, people typed 21.9 WPM, 56% of their smartphone speed, with 0.3% uncorrected errors.
glance:
  - { value: "21.9 WPM", label: "after 30 minutes, 10 participants" }
  - { value: "56%", label: "of their smartphone speed (39.4 WPM)" }
  - { value: "0.3%", label: "uncorrected errors in the last block" }
  - { value: "1.9×", label: "longer between keys than on a phone" }
abstract: >-
  While text entry is an essential and frequent task in Augmented Reality (AR) applications, devising an efficient and easy-to-use text entry method for AR remains an open challenge. This research presents STAR, a smartphone-analogous AR text entry technique that leverages a user's familiarity with smartphone two-thumb typing. With STAR, a user performs thumb typing on a virtual QWERTY keyboard that is overlain on the skin of their hands. During an evaluation study of STAR, participants achieved a mean typing speed of 21.9 WPM (i.e., 56% of their smartphone typing speed), and a mean error rate of 0.3% after 30 minutes of practice. We further analyze the major factors implicated in the performance gap between STAR and smartphone typing, and discuss ways this gap could be narrowed.
jump:
  - { id: see-it-work, label: See it work }
  - { id: how-star-works, label: How STAR works }
  - { id: what-we-found, label: Findings }
  - { id: what-this-means, label: What this means }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  wpm:
    title: Typing speed by block
    unit: WPM
    max: 42
    note: Ten phrases per block, 10 participants. Speed rose significantly across STAR blocks (F(4,36) = 10.996, p < .001); Block 1 was slower than Blocks 4 and 5. The smartphone value averages the blocks before and after STAR (39.9 and 39.0 WPM).
    bars:
      - { label: "STAR, block 1", value: 17.4 }
      - { label: "STAR, block 2", value: 18.5 }
      - { label: "STAR, block 3", value: 19.9 }
      - { label: "STAR, block 4", value: 21.8 }
      - { label: "STAR, block 5", value: 21.9, tone: accent }
      - { label: Smartphone, value: 39.4, tone: alt }
  iki:
    title: Time between keys (inter-key interval)
    unit: ms
    max: 900
    note: IKI fell significantly across STAR blocks (F(4,36) = 12.703, p < .001). In Block 5, STAR took 1.9 times as long per key as the smartphone, which matches the speed ratio.
    bars:
      - { label: "STAR, block 1", value: 805 }
      - { label: "STAR, block 2", value: 697 }
      - { label: "STAR, block 3", value: 676 }
      - { label: "STAR, block 4", value: 617 }
      - { label: "STAR, block 5", value: 585, tone: accent }
      - { label: Smartphone, value: 315, tone: alt }
cite:
  text: >-
    Taejun Kim, Amy Karlson, Aakar Gupta, Tovi Grossman, Jason Wu, Parastoo Abtahi, Christopher Collins, Michael Glueck, and Hemant Bhaskar Surale. 2023. STAR: Smartphone-analogous Typing in Augmented Reality. In <em>Proceedings of the 36th Annual ACM Symposium on User Interface Software and Technology (UIST '23)</em>, San Francisco, CA, USA. ACM, 13 pages. <a href="https://doi.org/10.1145/3586183.3606803">https://doi.org/10.1145/3586183.3606803</a>
  bibtex: |
    @inproceedings{kim2023star,
      title     = {STAR: Smartphone-analogous Typing in Augmented Reality},
      author    = {Kim, Taejun and Karlson, Amy and Gupta, Aakar and Grossman, Tovi and Wu, Jason and Abtahi, Parastoo and Collins, Christopher and Glueck, Michael and Surale, Hemant Bhaskar},
      booktitle = {Proceedings of the 36th Annual ACM Symposium on User Interface Software and Technology},
      series    = {UIST '23},
      location  = {San Francisco, CA, USA},
      pages     = {1--13},
      year      = {2023},
      publisher = {ACM},
      doi       = {10.1145/3586183.3606803}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 540px; height: auto; }
  .qp-fig svg.qp-plane { flex: 1 1 220px; max-width: 300px; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-thumb { stroke: #2e9e6a; stroke-width: 2.5; }
  .qp-fig .qp-joint { fill: #2e9e6a; }
  .qp-fig .qp-tape { stroke: #8e6fd1; stroke-width: 3; fill: none; }
  .qp-fig .qp-arc { stroke: #e07b39; stroke-width: 2.5; }
  .qp-fig .qp-key { stroke: var(--global-text-color); stroke-width: 1.2; fill: none; }
  .qp-fig .qp-key-hit { stroke: var(--global-theme-color); stroke-width: 2; fill: var(--global-theme-color); fill-opacity: 0.2; }
  .qp-fig .qp-sugg { stroke: var(--global-theme-color); stroke-width: 1.2; fill: none; }
  .qp-fig .qp-skin { stroke: var(--global-text-color-light); stroke-width: 1.5; fill: none; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.8; }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; opacity: 0.6; }
  .qp-fig .t-thumb { fill: #2e9e6a; }
  .qp-fig .t-tape { fill: #8e6fd1; }
  .qp-fig .t-arc { fill: #e07b39; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">Two-thumb typing on a phone is a fast skill most people already have, while bare-hand text entry in AR usually asks for something new. STAR keeps what transfers from the phone: hold your hands as if gripping one, and tap with both thumbs on a keyboard overlaid on the sides of your index fingers.</p>

{% include demos/smartphone-typing-without-the-smartphone.html %}

Ten participants (2 women, 8 men, mean age 25) transcribed phrases from the MacKenzie and Soukoreff set, seated and facing a plain wall: one smartphone block, five STAR blocks of ten phrases, then a final smartphone block, about two hours in all. STAR ran on a HoloLens 2, with capacitive tape on the thumb tips to sense taps. The work was led by Taejun Kim as a research intern at Reality Labs Research, Meta.

<details class="pp-more"><summary>What it looks like in the headset</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/smartphone-typing-without-the-smartphone/fig1-teaser.png' | relative_url }}" alt="Line drawings: on the left, a person types on a physical smartphone with both thumbs; on the right, a person wearing AR glasses holds their hands as if gripping a phone and types with both thumbs on a virtual keyboard overlaid on their fingers." loading="lazy"><figcaption>(a) Two-thumb typing on a physical smartphone. (b) STAR: the same typing on a virtual keyboard overlaid on your hands in AR.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/smartphone-typing-without-the-smartphone/fig6-interaction-sequence.png' | relative_url }}" alt="Photos of a user wearing a HoloLens 2 making a knuckle posture, a headset view of a virtual keyboard with word suggestions there and three over the user's thumbs, the user releasing the posture, and a close-up labeling the visualized thumb tip and projection arc." loading="lazy"><figcaption>(a) Make the knuckle posture, (b) type with both thumbs, (c) release to leave typing mode; (d) the visualized thumb tip and projection arc.</figcaption></figure>
</div>
</div></details>

## How STAR works

STAR keeps the grip, the QWERTY layout, the thumb movements and a physical surface under the thumbs. Your own skin takes the place of the touchscreen, so every tap lands on something you can feel.

<div class="qp-fig">
<svg viewBox="0 0 440 335" role="img" aria-label="Side view of one STAR keystroke. The thumb is drawn as three tracked joints above a row of keys, g, h, j, k, l, overlaid on the side of the index finger. The thumb tip hovers straight above k, but an orange projection arc curves down to j, the highlighted key where the curved tap will land. A ring of capacitive tape on the thumb tip detects the touch, and the key with the closest center registers.">
  <text class="qp-small qp-muted" x="20" y="26">side view of one tap</text>
  <text class="qp-small t-thumb" x="40" y="70">tracked thumb: all three joints drawn</text>
  <polyline class="qp-thumb" points="56,170 150,104 284,114"/>
  <circle class="qp-joint" cx="56" cy="170" r="6"/>
  <circle class="qp-joint" cx="150" cy="104" r="6"/>
  <circle class="qp-joint" cx="284" cy="114" r="6"/>
  <circle class="qp-tape" cx="284" cy="114" r="11"/>
  <text class="qp-small t-tape" x="304" y="98">capacitive tape</text>
  <text class="qp-small t-tape" x="304" y="114">on the thumb tip</text>
  <text class="qp-small t-tape" x="304" y="130">detects the touch</text>
  <line class="qp-guide" x1="284" y1="129" x2="284" y2="218"/>
  <text class="qp-small qp-muted" x="296" y="180">straight below</text>
  <text class="qp-small qp-muted" x="296" y="196">the tip: k</text>
  <path class="qp-arc" d="M284,127 C284,178 252,208 222,219"/>
  <circle class="t-arc" cx="220" cy="220" r="3.5"/>
  <text class="qp-small t-arc" x="208" y="184" text-anchor="end">projection arc: where</text>
  <text class="qp-small t-arc" x="208" y="200" text-anchor="end">the curved tap lands</text>
  <rect class="qp-key" x="68" y="222" width="48" height="20" rx="3"/>
  <rect class="qp-key" x="132" y="222" width="48" height="20" rx="3"/>
  <rect class="qp-key-hit" x="196" y="222" width="48" height="20" rx="3"/>
  <rect class="qp-key" x="260" y="222" width="48" height="20" rx="3"/>
  <rect class="qp-key" x="324" y="222" width="48" height="20" rx="3"/>
  <text class="qp-small" x="92" y="237" text-anchor="middle">g</text>
  <text class="qp-small" x="156" y="237" text-anchor="middle">h</text>
  <text class="qp-small" x="220" y="237" text-anchor="middle">j</text>
  <text class="qp-small" x="284" y="237" text-anchor="middle">k</text>
  <text class="qp-small" x="348" y="237" text-anchor="middle">l</text>
  <rect class="qp-skin" x="48" y="250" width="344" height="24" rx="12"/>
  <text class="qp-small qp-muted" x="220" y="298" text-anchor="middle">side of the index finger, under the keys</text>
  <text class="qp-small" x="220" y="320" text-anchor="middle">a tap registers the key with the closest center</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 335" role="img" aria-label="Front view of the Enlarged STAR keyboard: a text field reading I am almost ther, two word suggestions, there and three, three rows of keys, and a space bar. Both thumbs, drawn as three joints each, hover over the highlighted keys e and i.">
  <text class="qp-small qp-muted" x="20" y="26">front view</text>
  <rect class="qp-frame" x="20" y="36" width="240" height="212" rx="10"/>
  <rect class="qp-key" x="36" y="50" width="208" height="22" rx="4"/>
  <text class="qp-small" x="44" y="66">I am almost ther|</text>
  <rect class="qp-sugg" x="36" y="80" width="100" height="20" rx="3"/>
  <text class="qp-small" x="86" y="94" text-anchor="middle">there</text>
  <rect class="qp-sugg" x="144" y="80" width="100" height="20" rx="3"/>
  <text class="qp-small" x="194" y="94" text-anchor="middle">three</text>
  <rect class="qp-key" x="36" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="57.3" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key-hit" x="78.7" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="100" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="121.3" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="142.7" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="164" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key-hit" x="185.3" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="206.7" y="110" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="228" y="110" width="16" height="20" rx="2"/>
  <text class="qp-small" x="44" y="124" text-anchor="middle">q</text>
  <text class="qp-small" x="65.3" y="124" text-anchor="middle">w</text>
  <text class="qp-small" x="86.7" y="124" text-anchor="middle">e</text>
  <text class="qp-small" x="108" y="124" text-anchor="middle">r</text>
  <text class="qp-small" x="129.3" y="124" text-anchor="middle">t</text>
  <text class="qp-small" x="150.7" y="124" text-anchor="middle">y</text>
  <text class="qp-small" x="172" y="124" text-anchor="middle">u</text>
  <text class="qp-small" x="193.3" y="124" text-anchor="middle">i</text>
  <text class="qp-small" x="214.7" y="124" text-anchor="middle">o</text>
  <text class="qp-small" x="236" y="124" text-anchor="middle">p</text>
  <rect class="qp-key" x="46.7" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="68" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="89.3" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="110.7" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="132" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="153.3" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="174.7" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="196" y="136" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="217.3" y="136" width="16" height="20" rx="2"/>
  <text class="qp-small" x="54.7" y="150" text-anchor="middle">a</text>
  <text class="qp-small" x="76" y="150" text-anchor="middle">s</text>
  <text class="qp-small" x="97.3" y="150" text-anchor="middle">d</text>
  <text class="qp-small" x="118.7" y="150" text-anchor="middle">f</text>
  <text class="qp-small" x="140" y="150" text-anchor="middle">g</text>
  <text class="qp-small" x="161.3" y="150" text-anchor="middle">h</text>
  <text class="qp-small" x="182.7" y="150" text-anchor="middle">j</text>
  <text class="qp-small" x="204" y="150" text-anchor="middle">k</text>
  <text class="qp-small" x="225.3" y="150" text-anchor="middle">l</text>
  <rect class="qp-key" x="68" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="89.3" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="110.7" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="132" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="153.3" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="174.7" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="196" y="162" width="16" height="20" rx="2"/>
  <rect class="qp-key" x="217.3" y="162" width="26.7" height="20" rx="2"/>
  <text class="qp-small" x="76" y="176" text-anchor="middle">z</text>
  <text class="qp-small" x="97.3" y="176" text-anchor="middle">x</text>
  <text class="qp-small" x="118.7" y="176" text-anchor="middle">c</text>
  <text class="qp-small" x="140" y="176" text-anchor="middle">v</text>
  <text class="qp-small" x="161.3" y="176" text-anchor="middle">b</text>
  <text class="qp-small" x="182.7" y="176" text-anchor="middle">n</text>
  <text class="qp-small" x="204" y="176" text-anchor="middle">m</text>
  <text class="qp-small" x="230.7" y="176" text-anchor="middle">&#8592;</text>
  <rect class="qp-key" x="90" y="188" width="100" height="18" rx="2"/>
  <polyline class="qp-thumb" points="44,238 60,180 86.7,128"/>
  <circle class="qp-joint" cx="44" cy="238" r="4.5"/>
  <circle class="qp-joint" cx="60" cy="180" r="4.5"/>
  <circle class="qp-joint" cx="86.7" cy="128" r="3.5"/>
  <polyline class="qp-thumb" points="236,238 220,180 193.3,128"/>
  <circle class="qp-joint" cx="236" cy="238" r="4.5"/>
  <circle class="qp-joint" cx="220" cy="180" r="4.5"/>
  <circle class="qp-joint" cx="193.3" cy="128" r="3.5"/>
  <text class="qp-small" x="20" y="270">6 mm keys with 2 mm gaps</text>
  <text class="qp-small" x="20" y="288">two word suggestions on top</text>
  <text class="qp-small" x="20" y="306">opens with the knuckle posture,</text>
  <text class="qp-small" x="20" y="324">stays put, closes on release</text>
</svg>
</div>
<div class="caption">One tap, seen from the side. The headset tracks all three thumb joints, and the projection arc shows where the curving thumb will land, which is not always the key straight below the tip. Capacitive tape on the thumb tip detects the touch, and the key with the closest center registers. The front view shows the Enlarged keyboard with its two word suggestions.</div>

- **Open and close.** Making the "knuckle posture" opens the keyboard over your hands, and releasing it closes the keyboard, so the mode switch is explicit and false activations are avoided.
- **See your thumbs.** STAR draws all three tracked thumb joints and a projection arc to the key it will hit. With only the thumb tip shown, people often hit the key next to the one they aimed at, because the tip moves in an arc rather than straight down.
- **Finish words.** A decoder combines where each tap landed (a bivariate Gaussian around each key) with word frequencies and offers the two most likely words above the keyboard.

<details class="pp-more"><summary>How we arrived at this design</summary><div class="pp-more-body">
<p><b>Elicitation.</b> Over video calls, 29 people (19 women, 10 men, mean age 38) typed "The quick brown fox jumps over the lazy dog" on an imaginary phone in their hands. 27 of them used both thumbs, and 26 of those 27 kept their hands in contact. Three postures emerged: the Nested Finger Surface (n = 20), the Index Finger Surface (n = 6) and the Single Palm Surface (n = 2).</p>
<p><b>Typing surface.</b> In a HoloLens 2 prototype, the Nested Finger Surface was uneven, because one hand sits behind the other, and taps were unstable. The flatter Index Finger Surface gave more consistent presses, so we chose it even though fewer people had proposed it.</p>
<p><b>Positioning and size.</b> A keyboard that followed the hands still shook with tracking jitter, even with a 1-euro filter, so we fixed it where the knuckle posture was made (Stationary). The phone's own layout (5.5 mm keys, 1 mm apart) was too small for about ±1 mm of jitter; after trying 6, 7 and 8 mm keys with 2, 3 and 4 mm gaps, we chose 6 mm keys with 2 mm gaps.</p>
<p><b>System.</b> A Unity app on a HoloLens 2 (52° diagonal field of view), whose hand tracking had about 90 ms latency and ±1 mm jitter. Tracking alone could not tell exactly when a thumb touched the finger, so for the study capacitive tape on each thumb tip was read by an Arduino and relayed through a PC to the headset: a tap started when the reading rose above 250 and ended when it fell below 200.</p>
<figure><img src="{{ '/assets/img/blog/smartphone-typing-without-the-smartphone/fig4-design-parameters.png' | relative_url }}" alt="Three design parameters. (a) Typing surface: Nested Finger Surface and Index Finger Surface hand postures with the typing area highlighted. (b) Positioning: Hands-following and Stationary keyboards. (c) Size: the Original 64 mm wide smartphone layout with 5.5 mm keys and the Enlarged 78 mm wide layout with 6 mm keys." loading="lazy" style="width:100%;height:auto;border-radius:6px"><figcaption class="caption">The design parameters we explored: (a) typing surface, (b) keyboard positioning and (c) keyboard size. The bold options (Index Finger Surface, Stationary, Enlarged) became STAR.</figcaption></figure>
</div></details>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-speed">About 22 WPM after 30 minutes</h3></div>
<p>Typing speed rose from 17.4 WPM in Block 1 to 21.9 WPM in Block 5, 56% of participants' smartphone speed of 39.4 WPM. In the last block, the fastest participant reached 25.0 WPM and the slowest 16.4 WPM.</p>
{% include pp/bars.html chart=page.charts.wpm %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-errors">Errors stayed at smartphone levels</h3></div>
<p>People fixed mistakes about as often as on a phone, and none of the error measures changed significantly across STAR blocks.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">0.2% vs 0.5%</span><span class="pp-l">uncorrected errors, STAR vs phone</span></div>
<div class="pp-stat"><span class="pp-v">8.5% vs 8.3%</span><span class="pp-l">corrected errors, counting backspaced ones</span></div>
<div class="pp-stat"><span class="pp-v">3 vs 2.6</span><span class="pp-l">backspace presses on average</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-timing">The gap is in the time between keys</h3></div>
<p>In Block 5, STAR took 585 ms between keys versus 315 ms on the phone. Each press also lasted longer, 139 ms on average across blocks versus 84 ms, although a tap on a finger was presumed to take about as long as one on a touchscreen.</p>
{% include pp/bars.html chart=page.charts.iki %}
<div class="pp-pair">
<div class="pp-stat is-bad"><span class="pp-v">139 ms</span><span class="pp-l">per key press with STAR</span></div>
<div class="pp-stat"><span class="pp-v">84 ms</span><span class="pp-l">per key press on the phone</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-tracking">Hand tracking was the main brake</h3></div>
<p>Half of the participants said they had to keep checking the visualized thumb to avoid mistakes. P6: "the [visualized] thumb couldn't follow my speed when I moved my finger quickly from one key to another". We suspect people waited for the lagging thumb marker to confirm the right key. The fixed keyboard also cost muscle memory: on a phone the keys move with your hands, and three participants asked for a keyboard that follows them, the design we had dropped because tracking was too unstable.</p>
<div class="pp-pair">
<div class="pp-stat is-bad"><span class="pp-v">~90 ms</span><span class="pp-l">tracking latency of the headset</span></div>
<div class="pp-stat is-bad"><span class="pp-v">±1 mm</span><span class="pp-l">tracking jitter, holding still</span></div>
<div class="pp-stat"><span class="pp-v">3 of 10</span><span class="pp-l">asked for a keyboard that follows the hands</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the paper's plots and tracking measurements</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/smartphone-typing-without-the-smartphone/fig8-speed-iki-kpd.png' | relative_url }}" alt="Three line plots over STAR blocks 1 to 5 with a dashed smartphone baseline: text entry speed rises from 17.4 to 21.9 WPM against 39.4; inter-key interval falls from 805 to 585 ms against 315; key press duration stays between 148 and 132 ms against 84." loading="lazy"><figcaption>Speed, inter-key interval and key press duration across the five STAR blocks, with the smartphone as a dashed line.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/smartphone-typing-without-the-smartphone/fig5-tracking-latency-jitter.png' | relative_url }}" alt="Two plots of HoloLens 2 thumb tracking. Left: measured and tracked position over 1.2 seconds of a 200 mm movement, with the tracked curve lagging behind. Right: tracked position on the X, Y, and Z axes over 5 seconds of holding still, jittering within about plus or minus 1 mm." loading="lazy"><figcaption>HoloLens 2 thumb tracking: (a) lag during a roughly 200 mm movement, (b) jitter while held still.</figcaption></figure>
</div>
</div></details>

## What this means

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">For designers</p><ul><li><b>Reuse a skill people have</b>: the grip, the QWERTY layout, the thumb movements and a surface to press.</li><li><b>Show the whole thumb</b>: all three joints and a projection arc, since a tapping tip moves in an arc.</li><li><b>Make the mode explicit</b>: a posture opens the keyboard, releasing it closes it.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">To close the gap</p><ul><li><b>Better hand tracking</b> from headsets.</li><li><b>Tap sensing that leaves the thumbs free</b>, such as rings, smartwatches or bracelets.</li><li><b>A keyboard that follows the hands</b>, once tracking is stable enough.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Still open</p><ul><li>How fast STAR is with ideal tracking.</li><li>Typing while standing, walking or lying down.</li><li>One-handed STAR, such as gesture typing, and keyboards sized to each person's hands.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>STAR was not fully bare-hand in our study: capacitive tape on the thumb tips sensed the taps. A real deployment needs robust hand tracking and tap sensing, which is hard from the headset alone because parts of the hand can be hidden from its cameras. We tested only in a lab, seated, in front of a plain wall. Because we used the headset's own tracking rather than motion capture, STAR's performance with ideal tracking is unknown; varying latency and jitter systematically could show how much precision phone-level typing needs. We studied two-thumb typing with one keyboard size.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/smartphone-typing-without-the-smartphone.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Taejun Kim at taejun.kim [at] kaist.ac.kr or Hemant Bhaskar Surale at hemant.surale [at] gmail.com. More on text entry in XR: <a href="{{ '/blog/2024/typing-in-mid-air-with-a-ring/' | relative_url }}">typing in mid-air with a ring</a> and <a href="{{ '/blog/2024/one-swipe-decoder-for-many-xr-keyboards/' | relative_url }}">one swipe decoder for many XR keyboards</a>.</p>

<p class="caption">Figures from the paper © 2023 the authors, publication rights licensed to ACM, reproduced by the authors.</p>
