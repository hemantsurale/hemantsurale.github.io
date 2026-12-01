---
layout: post
title: Keyboard shortcuts without pressing a key
date: 2021-11-03 10:00:00-0400
description: Typealike turns 36 hand postures on, beside, or below a laptop keyboard into commands, recognized by the built-in webcam and a mirror reflector.
tags: gestures laptop deep-learning
categories: papers
thumbnail: /assets/img/publication_preview/ISS21.png
related_posts: false
paper_post: true
paper:
  kind: Journal article
  venue: ISS '21 (PACM HCI)
  authors: Nalin Chhibber, Hemant Surale, Fabrice Matulic, Daniel Vogel
  affiliation: School of Computer Science, University of Waterloo; Preferred Networks Inc.
  venue_full: Proceedings of the ACM on Human-Computer Interaction, Vol. 5, ISS, Article 486 (presented at ACM ISS 2021). Best Paper Honorable Mention Award.
  links:
    - { label: PDF, url: /assets/pdf/Typealike.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3486952" }
    - { label: Project page, url: "https://typealike.github.io/" }
    - { label: Code, url: "https://github.com/typealike" }
    - { label: Dataset, url: "https://www.kaggle.com/nalinc/typealike" }
    - { label: All publications, url: "/publications/#chhibber2021typealike", local: true }
tldr: Typealike turns hand postures made on, beside or below a laptop keyboard into commands, seen by the built-in webcam through a mirror. A posture took 1,139 ms on average, against 1,738 ms for a keyboard shortcut.
glance:
  - { value: "36", label: "hand postures on, beside or below the keyboard" }
  - { value: "97.4%", label: "recognizer accuracy on people it had not seen" }
  - { value: "1,139 ms", label: "per posture, vs 1,738 ms per shortcut" }
  - { value: "350K", label: "labeled hand images (nearly), released" }
abstract: >-
  We propose a style of hand postures to trigger commands on a laptop. The key idea is to perform hand-postures while keeping the hands on, beside, or below the keyboard, to align with natural laptop usage. 36 hand-posture variations are explored considering three resting locations, left or right hand, open or closed hand, and three wrist rotation angles. A 30-participant formative study measures posture preferences and generates a dataset of nearly 350K images under different lighting conditions and backgrounds. A deep learning recognizer achieves over 97% accuracy when classifying all 36 postures with 2 additional non-posture classes for typing and non-typing. A second experiment with 20 participants validates the recognizer under real-time usage and compares posture invocation time with keyboard shortcuts. Results find low error rates and fast formation time, indicating postures are close to current typing and pointing postures. Finally, practical use case demonstrations are presented, and further extensions discussed.
jump:
  - { id: try-a-posture, label: Try it }
  - { id: how-typealike-sees-your-hands, label: How it works }
  - { id: what-we-found, label: Findings }
  - { id: design-implications, label: Design implications }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  time:
    title: Task completion time
    unit: ms
    max: 1900
    note: Means over the last four of five blocks, 20 participants. Postures were significantly faster (F(1,19) = 142.3, p < .001).
    bars:
      - { label: Posture, value: 1139, display: "1,139", tone: best }
      - { label: Keyboard shortcut, value: 1738, display: "1,738" }
  tin:
    title: Into the command (Transition-In time)
    unit: ms
    max: 1900
    note: From the prompt to the first recognized posture or the first key press.
    bars:
      - { label: "From typing, shortcut", value: 1803, display: "1,803", tone: alt }
      - { label: "From typing, posture", value: 1165, display: "1,165", tone: accent }
      - { label: "From clicking, shortcut", value: 1739, display: "1,739", tone: alt }
      - { label: "From clicking, posture", value: 1178, display: "1,178", tone: accent }
  tout:
    title: On to the next task (Transition-Out time)
    unit: ms
    max: 1900
    note: From the last input to the next prompt. Going back to typing after a shortcut was almost as fast as never leaving it.
    bars:
      - { label: "To typing, shortcut", value: 105, tone: alt }
      - { label: "To typing, posture", value: 1148, display: "1,148", tone: accent }
      - { label: "To clicking, shortcut", value: 1464, display: "1,464", tone: alt }
      - { label: "To clicking, posture", value: 1384, display: "1,384", tone: accent }
  wrist:
    title: Posture time by wrist rotation
    unit: ms
    max: 1300
    note: 90° was significantly faster than 0° and 180° (p < .001); 0° and 180° did not differ.
    bars:
      - { label: "0° (palm)", value: 1189.5, display: "1,189.5" }
      - { label: "90° (side)", value: 1056.5, display: "1,056.5", tone: best }
      - { label: "180° (back)", value: 1179, display: "1,179" }
cite:
  text: >-
    Nalin Chhibber, Hemant Surale, Fabrice Matulic, and Daniel Vogel. 2021. Typealike: Near-Keyboard Hand Postures for Expanded Laptop Interaction. <em>Proceedings of the ACM on Human-Computer Interaction</em> 5, ISS, Article 486 (November 2021), 20 pages. <a href="https://doi.org/10.1145/3486952">https://doi.org/10.1145/3486952</a>
  bibtex: |
    @article{chhibber2021typealike,
      title     = {Typealike: Near-Keyboard Hand Postures for Expanded Laptop Interaction},
      author    = {Chhibber, Nalin and Surale, Hemant Bhaskar and Matulic, Fabrice and Vogel, Daniel},
      journal   = {Proceedings of the ACM on Human-Computer Interaction},
      volume    = {5},
      number    = {ISS},
      articleno = {486},
      numpages  = {20},
      month     = nov,
      year      = {2021},
      publisher = {ACM},
      doi       = {10.1145/3486952}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 540px; height: auto; }
  .qp-fig svg.qp-narrow { flex: 1 1 220px; max-width: 300px; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-box { fill: var(--global-bg-color); stroke-width: 1.5; }
  .qp-fig .b-theme { stroke: var(--global-theme-color); }
  .qp-fig .b-app { stroke: #e07b39; }
  .qp-fig .b-muted { stroke: var(--global-text-color-light); }
  .qp-fig .t-theme { fill: var(--global-theme-color); }
  .qp-fig .t-app { fill: #e07b39; }
  .qp-fig .t-hand { fill: #2e9e6a; }
  .qp-fig .qp-dev { fill: none; stroke: var(--global-text-color); stroke-width: 1.5; }
  .qp-fig .qp-screen { stroke: var(--global-text-color-light); stroke-width: 5; }
  .qp-fig .qp-mirror { stroke: #e07b39; stroke-width: 3; }
  .qp-fig .qp-cam { fill: var(--global-theme-color); }
  .qp-fig .qp-cone { fill: var(--global-theme-color); fill-opacity: 0.15; stroke: none; }
  .qp-fig .qp-cone-edge { stroke: var(--global-theme-color); stroke-width: 1; stroke-dasharray: 4 3; }
  .qp-fig .qp-hand { stroke: #2e9e6a; stroke-width: 2; }
  .qp-fig .qp-hand-fill { fill: #2e9e6a; fill-opacity: 0.18; }
  .qp-fig .qp-link { stroke: var(--global-text-color-light); stroke-width: 1; opacity: 0.8; }
  .qp-fig .qp-arrow { stroke: var(--global-text-color-light); stroke-width: 1.5; }
  .qp-fig .qp-head { fill: var(--global-text-color-light); }
  .qp-fig .qp-chip { fill: var(--global-bg-color); stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-chip-on { fill: #e07b39; fill-opacity: 0.18; stroke: #e07b39; stroke-width: 2; }
  .qp-fig .qp-rule { stroke: var(--global-text-color-light); stroke-width: 1; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## Try a posture

<p class="pp-lede">Keyboard shortcuts mean finding and pressing the right keys. Typealike recognizes simple hand postures made on, beside or below a laptop keyboard instead, using only the built-in webcam and a mirror reflector, so no key is pressed.</p>

{% include demos/shortcuts-without-pressing-a-key.html %}

We ran two studies on a 2018 15-inch MacBook Pro. First, 30 people performed and rated all 36 postures, which gave nearly 350K labeled images for training; then 20 new people used the live recognizer and compared postures with keyboard shortcuts. The work was led by Nalin Chhibber.

<details class="pp-more"><summary>How the two studies ran</summary><div class="pp-more-body">
<p><b>Experiment 1: preferences and a dataset.</b> 30 participants (10 female, 20 male, aged 19 to 31) did short game-like trials of up to 6 seconds: type a five-letter word, press a shortcut (Shift, Ctrl or Alt plus a letter), click a button with the touchpad, or hold a prompted posture. The prompt wiggled slightly and participants mimicked it, which added variety to the images. Twenty participants used a green keyboard cover so the background could be replaced later, and the lighting changed per block. That made 216 trials per participant, about 25 minutes, followed by comfort and preference ratings for every posture. We fine-tuned a ResNet-50 pre-trained on ImageNet on 38 classes and tested it on 10 random splits of 24 training and 6 validation participants, so the model was always evaluated on people it had never seen.</p>
<p><b>Experiment 2: postures versus shortcuts.</b> 20 new participants (8 female, 12 male, aged 23 to 33) did the same tasks without the green cover, under normal room lighting, with the recognizer running live at 30 FPS. A posture trial ended as soon as the correct posture was recognized. Each of five blocks had 36 posture trials and 36 shortcut trials, alternating with typing or clicking trials: 720 trials per participant. The first block was slower for postures, so we analyzed the last four.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/shortcuts-without-pressing-a-key/fig3-apparatus.png' | relative_url }}" alt="Line drawing of a laptop with a mirror clipped over the webcam and a shaded capture volume over the keyboard, next to two camera frames looking down at hands on the keyboard, one with a green keyboard cover." loading="lazy"><figcaption>Apparatus: (a) mirror reflector on the built-in camera; (b) approximate hand capture volume; (c) camera view; (d) camera view with the green keyboard cover.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/shortcuts-without-pressing-a-key/fig1-teaser.png' | relative_url }}" alt="Five line drawings of a laptop keyboard and touchpad with a hand posture highlighted: (a) open left hand on its side beside the keyboard, decrease volume; (b) open left hand flat on the keyboard, open snipping tool; (c) closed right hand below the keyboard, turn car left; (d) open right hand flat on the keyboard, turn right page; (e) open right hand on its side beside the keyboard, increase volume." loading="lazy"><figcaption>The paper's example postures and commands, used in the demo above.</figcaption></figure>
</div>
</div></details>

## How Typealike sees your hands

Earlier techniques recognize a hand posture at the moment a key is pressed, so the key press marks when to look. Typealike drops the key press. A mirror turns the built-in webcam down toward the keyboard, and a classifier labels every frame. So that ordinary typing is not mistaken for a command, it also learns two non-posture classes: typing, and non-typing (clicking, resting, or no hands in view).

<div class="qp-fig">
<svg viewBox="0 0 440 330" role="img" aria-label="Side view of a laptop. A mirror reflector on the built-in webcam at the top of the screen redirects the camera view down onto the keyboard and touchpad, where a hand rests. Each camera frame, 1280 by 720 at 30 frames per second, goes to a ResNet-50 classifier pre-trained on ImageNet, which outputs one of 38 classes: 36 postures, typing, or non-typing. A recognized posture maps to a command such as volume down. No key press is needed, and recognition takes about 20 ms.">
  <text class="qp-small qp-muted" x="16" y="24">side view</text>
  <polygon class="qp-cone" points="37,92 62,244 202,244"/>
  <line class="qp-cone-edge" x1="37" y1="92" x2="62" y2="244"/>
  <line class="qp-cone-edge" x1="37" y1="92" x2="202" y2="244"/>
  <line class="qp-screen" x1="44" y1="246" x2="24" y2="84"/>
  <circle class="qp-cam" cx="28" cy="92" r="2.5"/>
  <line class="qp-mirror" x1="29" y1="84" x2="44" y2="99"/>
  <rect class="qp-dev" x="40" y="246" width="176" height="10" rx="3"/>
  <path class="qp-hand qp-hand-fill" d="M112,246 C113,238 124,233 140,232 L176,230 C186,229 193,228 201,227 L236,222 L236,239 L208,246 Z"/>
  <text class="qp-small t-hand" x="224" y="212" text-anchor="middle">hand</text>
  <text class="qp-small t-theme" x="105" y="200" text-anchor="middle">camera view</text>
  <text class="qp-small qp-muted" x="105" y="274" text-anchor="middle">keyboard</text>
  <text class="qp-small qp-muted" x="188" y="274" text-anchor="middle">touchpad</text>
  <text class="qp-small t-app" x="56" y="48">mirror on the</text>
  <text class="qp-small t-app" x="56" y="62">built-in webcam</text>
  <line class="qp-link" x1="54" y1="68" x2="40" y2="86"/>
  <line class="qp-arrow" x1="158" y1="56" x2="242" y2="56"/>
  <polygon class="qp-head" points="250,56 242,52 242,60"/>
  <rect class="qp-box b-muted" x="250" y="36" width="180" height="40" rx="6"/>
  <text class="qp-small" x="340" y="52" text-anchor="middle">camera frame</text>
  <text class="qp-small qp-muted" x="340" y="68" text-anchor="middle">1280×720, 30 FPS</text>
  <line class="qp-arrow" x1="340" y1="76" x2="340" y2="94"/>
  <polygon class="qp-head" points="340,100 336,92 344,92"/>
  <rect class="qp-box b-theme" x="250" y="100" width="180" height="40" rx="6"/>
  <text class="qp-small" x="340" y="116" text-anchor="middle">ResNet-50 classifier</text>
  <text class="qp-small qp-muted" x="340" y="132" text-anchor="middle">(ImageNet pre-trained)</text>
  <line class="qp-arrow" x1="340" y1="140" x2="340" y2="158"/>
  <polygon class="qp-head" points="340,164 336,156 344,156"/>
  <rect class="qp-box b-theme" x="250" y="164" width="180" height="56" rx="6"/>
  <text class="qp-small" x="340" y="180" text-anchor="middle">one of 38 classes:</text>
  <text class="qp-small" x="340" y="196" text-anchor="middle">36 postures, typing,</text>
  <text class="qp-small" x="340" y="212" text-anchor="middle">or non-typing</text>
  <line class="qp-arrow" x1="340" y1="220" x2="340" y2="238"/>
  <polygon class="qp-head" points="340,244 336,236 344,236"/>
  <rect class="qp-box b-app" x="250" y="244" width="180" height="40" rx="6"/>
  <text class="qp-small" x="340" y="260" text-anchor="middle">posture → command</text>
  <text class="qp-small qp-muted" x="340" y="276" text-anchor="middle">e.g. volume down</text>
  <text class="qp-small qp-muted" x="220" y="314" text-anchor="middle">no key press, about 20 ms to recognize</text>
</svg>
<svg class="qp-narrow" viewBox="0 0 280 330" role="img" aria-label="The posture space as four rows of options: hand (left or right), form (open or closed), wrist rotation (0, 90, or 180 degrees), and surface (on, beside, or below the keyboard). One choice per row gives 2 times 2 times 3 times 3, or 36 postures; adding typing and non-typing gives 38 classes. Highlighted: left, open, 90 degrees, beside, the volume-down posture.">
  <text class="qp-small qp-muted" x="16" y="24">one choice per row</text>
  <text class="qp-bold" x="16" y="54">hand</text>
  <text class="qp-small qp-muted" x="16" y="70">2 options</text>
  <rect class="qp-chip-on" x="90" y="43" width="52" height="26" rx="13"/>
  <text class="qp-small" x="116" y="60" text-anchor="middle">left</text>
  <rect class="qp-chip" x="150" y="43" width="52" height="26" rx="13"/>
  <text class="qp-small" x="176" y="60" text-anchor="middle">right</text>
  <text class="qp-bold" x="16" y="104">form</text>
  <text class="qp-small qp-muted" x="16" y="120">2 options</text>
  <rect class="qp-chip-on" x="90" y="93" width="52" height="26" rx="13"/>
  <text class="qp-small" x="116" y="110" text-anchor="middle">open</text>
  <rect class="qp-chip" x="150" y="93" width="52" height="26" rx="13"/>
  <text class="qp-small" x="176" y="110" text-anchor="middle">closed</text>
  <text class="qp-bold" x="16" y="154">wrist</text>
  <text class="qp-small qp-muted" x="16" y="170">3 options</text>
  <rect class="qp-chip" x="90" y="143" width="52" height="26" rx="13"/>
  <text class="qp-small" x="116" y="160" text-anchor="middle">0°</text>
  <rect class="qp-chip-on" x="150" y="143" width="52" height="26" rx="13"/>
  <text class="qp-small" x="176" y="160" text-anchor="middle">90°</text>
  <rect class="qp-chip" x="210" y="143" width="52" height="26" rx="13"/>
  <text class="qp-small" x="236" y="160" text-anchor="middle">180°</text>
  <text class="qp-bold" x="16" y="204">surface</text>
  <text class="qp-small qp-muted" x="16" y="220">3 options</text>
  <rect class="qp-chip" x="90" y="193" width="52" height="26" rx="13"/>
  <text class="qp-small" x="116" y="210" text-anchor="middle">on</text>
  <rect class="qp-chip-on" x="150" y="193" width="52" height="26" rx="13"/>
  <text class="qp-small" x="176" y="210" text-anchor="middle">beside</text>
  <rect class="qp-chip" x="210" y="193" width="52" height="26" rx="13"/>
  <text class="qp-small" x="236" y="210" text-anchor="middle">below</text>
  <text class="qp-small t-app" x="16" y="246">highlighted: volume down (Fig. 1a)</text>
  <line class="qp-rule" x1="16" y1="258" x2="264" y2="258"/>
  <text class="qp-bold" x="140" y="282" text-anchor="middle">2 × 2 × 3 × 3 = 36 postures</text>
  <text class="qp-small qp-muted" x="140" y="302" text-anchor="middle">+ typing and non-typing</text>
  <text class="qp-small qp-muted" x="140" y="318" text-anchor="middle">= 38 classes to recognize</text>
</svg>
</div>
<div class="caption">Left: the mirror points the webcam at the keyboard, and each frame is classified as one of 36 postures or as typing or non-typing. Right: a posture is one choice from each of four parameters; the highlighted one is the volume-down posture from the demo.</div>

Each posture is the dominant or non-dominant hand, open or closed, with the palm (0°), the side edge (90°) or the back of the hand (180°) on the surface, placed on the keyboard, beside it, or just below it. Every posture uses a slightly extended thumb so it looks distinct from typing, touchpad use and resting. The wrist stays on or near the laptop, which keeps the move from typing short, and postures can be formed in a relaxed way.

<details class="pp-more"><summary>See the posture parameters from the paper</summary><div class="pp-more-body">
<figure><img src="{{ '/assets/img/blog/shortcuts-without-pressing-a-key/fig2-posture-parameters.png' | relative_url }}" alt="Left: a laptop with colored regions marking the surfaces On (keyboard), Side (left and right of the keyboard), and Below (palm rest and touchpad). Right: line drawings of a closed hand and an open hand, each with the thumb extended, at 0, 90, and 180 degree wrist rotation." loading="lazy" style="width:100%;height:auto;border-radius:6px"><figcaption class="caption">(a) The surface where the posture is performed; (b, c) closed or open hand form at 0°, 90° or 180° wrist orientation. All postures use an extended thumb and can be performed with either hand.</figcaption></figure>
</div></details>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-recognition">Postures can be recognized without a key press</h3></div>
<p>Across 10 participant splits, the recognizer labeled 38 classes with 97.4% accuracy (error rate 2.6%, sd 0.9%). Most confusions involved the typing and non-typing classes, and some automatically labeled frames were wrong, so cleaning the labels could raise accuracy further. In live use, 6 posture trials timed out without a correct posture.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">97.4%</span><span class="pp-l">accuracy, tested on unseen people</span></div>
<div class="pp-stat"><span class="pp-v">20 ms</span><span class="pp-l">to recognize a frame</span></div>
<div class="pp-stat"><span class="pp-v">4% vs 3%</span><span class="pp-l">wrong posture vs wrong shortcut, live use</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-speed">A posture was faster than a shortcut</h3></div>
<p>From prompt to completion, postures took 1,139 ms on average and keyboard shortcuts 1,738 ms. The preceding task, typing or clicking, did not affect either.</p>
{% include pp/bars.html chart=page.charts.time %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-transitions">Faster into a command, slower back to typing</h3></div>
<p>Postures had a 600 ms faster Transition-In time, but a 490 ms slower Transition-Out time. The gap was largest when returning to typing: 105 ms after a shortcut versus 1,148 ms after a posture, which is no surprise since shortcuts are very close to typing.</p>
{% include pp/bars.html chart=page.charts.tin %}
{% include pp/bars.html chart=page.charts.tout %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-wrist">A 90° turn is fastest; a 180° turn is least comfortable</h3></div>
<p>Postures on the side of the hand were the fastest to form. Postures with a 180° rotation were rated lowest for comfort (below) and for preference (2.3, versus 3.5 for 90° and 3.6 for 0°), and postures below the keyboard were preferred over those beside it (3.4 versus 2.9).</p>
{% include pp/bars.html chart=page.charts.wrist %}
<div class="pp-pair">
<div class="pp-stat is-bad"><span class="pp-v">2.2</span><span class="pp-l">comfort at 180°, out of 5</span></div>
<div class="pp-stat"><span class="pp-v">3.7 / 3.8</span><span class="pp-l">comfort at 90° and 0°</span></div>
<div class="pp-stat is-good"><span class="pp-v">4.36</span><span class="pp-l">most comfortable: dominant open hand, 0°, on the keyboard</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the paper's charts for transitions and ratings</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/shortcuts-without-pressing-a-key/fig9-transitions.png' | relative_url }}" alt="Four bar charts comparing shortcut and posture. Transition-In from typing and from clicking: shortcuts about 1800 and 1740 ms, postures about 1165 and 1178 ms. Transition-Out to typing: shortcut about 105 ms, posture about 1148 ms. Transition-Out to clicking: shortcut about 1464 ms, posture about 1384 ms." loading="lazy"><figcaption>Transition-In time (top) and Transition-Out time (bottom), coming from or going to a typing or clicking task.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/shortcuts-without-pressing-a-key/fig6-ratings.png' | relative_url }}" alt="Bar charts of mean comfort and preference ratings on a 1 to 5 scale by orientation, form, hand, and surface. Ratings drop to about 2.2 for 180 degree orientation; other parameters stay between about 2.9 and 3.8." loading="lazy"><figcaption>Mean comfort and overall preference by orientation, form, hand and surface, with 95% CI.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Use postures for</p><ul><li><b>Quick commands with the non-dominant hand</b>, which was slightly faster, or as a general mode switch.</li><li><b>In-situ commands on local surfaces</b>: select text with the touchpad, form a posture to copy, pick a destination, form another to paste.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Reserve</p><ul><li><b>180° postures</b> for explicit, infrequent commands, such as locking the screen or closing all applications.</li><li><b>Two-handed postures</b>, such as both hands closed at 180° to lock the screen (demonstrated, not tested).</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>0° postures during text entry</b>: closest to typing, they can interfere with it and confuse the recognizer.</li><li><b>Treating postures as a shortcut replacement</b>: shortcuts have a larger vocabulary and stay close to typing.</li></ul></div>
</div>

<div class="pp-note"><p><b>What we built with it.</b> We demonstrated postures for system volume, page turning, switching to the eraser in a drawing application, opening a snipping tool, and steering in a racing game.</p></div>

## Limitations

<div class="pp-note"><p>Our tasks balanced typing, clicking, shortcuts and postures equally, while real tasks mix them in different proportions. Shortcuts were prompted at random from a limited set, which may have added mental overhead, since real shortcut use benefits from repetition and motor memory. All sessions took place indoors on the same laptop, and participants avoided tilting the screen in the first experiment. A real system would need more context to reject unintended postures, and could replace the mirror with an ultra wide-angle lens, a pop-out mirror or a rotating camera.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/shortcuts-without-pressing-a-key.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Nalin Chhibber at nalin.chhibber [at] uwaterloo.ca or Hemant Bhaskar Surale at hemant.surale [at] gmail.com. Press coverage: <a href="https://cs.uwaterloo.ca/news/computer-scientists-develop-typealike-system-to-expand-input-on-keyboard">Cheriton School of Computer Science</a>, <a href="https://www.sciencedaily.com/releases/2022/01/220105094430.htm">ScienceDaily</a>, <a href="https://newatlas.com/computers/typealike-webcam-computer-gesture-control/">New Atlas</a>.</p>

<p class="caption">Figures from the paper © 2021 ACM, reproduced by the authors.</p>
