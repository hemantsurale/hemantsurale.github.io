---
layout: post
title: Switch menu modes with a glance
date: 2023-05-30 10:00:00-0400
description: On tablets, a glance at a menu item can replace the hand's trip to the menu, and a gaze-and-drag variant cut mode-switching time by almost half.
tags: gaze touch mode-switching
categories: papers
thumbnail: /assets/img/publication_preview/ETRA23.jpeg
related_posts: false
paper_post: true
paper:
  kind: Short paper
  venue: ETRA '23
  authors: Yanfei Hu Fleischhauer, Hemant Surale, Florian Alt, Ken Pfeuffer
  affiliation: LMU Munich; University of Waterloo; Bundeswehr University Munich; Aarhus University
  venue_full: "ETRA '23: 2023 Symposium on Eye Tracking Research and Applications, Tübingen, Germany"
  links:
    - { label: PDF, url: /assets/pdf/GazeModeSwitching.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3588015.3588409" }
    - { label: All publications, url: "/publications/#hu2023gaze", local: true }
tldr: On a tablet, a glance at a menu item can replace the hand's trip to the menu. It took a little longer than reaching (1,236 ms with dwell vs 1,003 ms by hand), but most people preferred it, and a variant that starts the stroke with the confirming touch cut a switch to 519 ms.
glance:
  - { value: "18", label: "participants, with pen and with touch" }
  - { value: "1,003 ms", label: "hand baseline, fastest in the main study" }
  - { value: "16 of 18", label: "ranked a gaze technique first" }
  - { value: "519 ms", label: "GazeTap* in a follow-up, 46.6% faster than the hand" }
abstract: >-
  In design work, a common task is the interaction with menus to change the drawing mode. Done frequently, this can become a tedious and fatiguing task, especially for tablets where users physically employ a stylus or finger touch. As our eyes are naturally involved in visual search and acquisition of desired menu items, we propose gaze to shortcut the physical movement. We investigate gaze-based mode-switching for menus in tablets by a novel mode-switching methodology, assessing a gaze-only (dwell-time) and multimodal (gaze and tap) technique, compared to hand-based interaction. The results suggest that users can efficiently alternate between manual and eye input when interacting with the menu; both gaze-based techniques have lower physical demand and individual speed-error trade-offs. This led to a novel technique that substantially reduces time by unifying mode-selection and mode-application. Our work points to new roles for our eyes to efficiently short-cut menu actions during the workflow.
jump:
  - { id: try-the-task, label: The task }
  - { id: how-we-measured-a-switch, label: Measuring a switch }
  - { id: what-we-found, label: Findings }
  - { id: what-this-means, label: What this means }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  sel:
    title: Menu selection time, main study
    unit: ms
    max: 1400
    note: Means of pen and touch, 18 participants. The hand baseline was significantly faster than Dwell (p < .001) and GazeTap (p < .006).
    bars:
      - { label: Hand (baseline), value: 1003, display: "1,003", tone: best }
      - { label: Dwell, value: 1236, display: "1,236" }
      - { label: GazeTap, value: 1246, display: "1,246", tone: worst }
  err:
    title: Combined error rate, main study
    unit: "%"
    max: 3.5
    note: Dwell had significantly fewer errors than GazeTap (p < .003). Values as printed in the paper's Figure 7.
    bars:
      - { label: "Dwell, pen", value: 1.23, tone: best }
      - { label: "Dwell, touch", value: 1.18, tone: best }
      - { label: "GazeTap, pen", value: 2.61, tone: worst }
      - { label: "GazeTap, touch", value: 2.86, tone: worst }
      - { label: "Hand, pen", value: 1.61 }
      - { label: "Hand, touch", value: 2.08 }
  fu:
    title: Menu selection time, follow-up (N = 6)
    unit: ms
    max: 1400
    note: GazeTap* was 46.6% faster than the hand baseline and 59.8% faster than Dwell (both p < .001). Values as printed in the paper's Figure 9a.
    bars:
      - { label: "GazeTap*, pen", value: 525, tone: best }
      - { label: "GazeTap*, touch", value: 513, tone: best }
      - { label: "Hand, pen", value: 999 }
      - { label: "Hand, touch", value: 947 }
      - { label: "Dwell, pen", value: 1319, display: "1,319" }
      - { label: "Dwell, touch", value: 1267, display: "1,267" }
cite:
  text: >-
    Yanfei Hu Fleischhauer, Hemant Surale, Florian Alt, and Ken Pfeuffer. 2023. Gaze-based Mode-Switching to Enhance Interaction with Menus on Tablets. In <em>2023 Symposium on Eye Tracking Research and Applications (ETRA ’23)</em>, Tübingen, Germany. ACM, 8 pages. <a href="https://doi.org/10.1145/3588015.3588409">https://doi.org/10.1145/3588015.3588409</a>
  bibtex: |
    @inproceedings{hu2023gaze,
      title     = {Gaze-based Mode-Switching to Enhance Interaction with Menus on Tablets},
      author    = {Hu Fleischhauer, Yanfei and Surale, Hemant Bhaskar and Alt, Florian and Pfeuffer, Ken},
      booktitle = {2023 Symposium on Eye Tracking Research and Applications},
      series    = {ETRA '23},
      location  = {Tübingen, Germany},
      numpages  = {8},
      pages     = {1--8},
      year      = {2023},
      publisher = {ACM},
      doi       = {10.1145/3588015.3588409}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 520px; height: auto; }
  .qp-fig svg.qp-side { flex: 1 1 220px; max-width: 300px; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; opacity: 0.7; }
  .qp-fig .qp-item { fill: none; stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-item-on { fill: var(--global-theme-color); stroke: none; }
  .qp-fig .qp-target { fill: none; stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-need { fill: none; stroke: var(--global-theme-color); stroke-width: 1.5; }
  .qp-fig .qp-hand { stroke: #2e9e6a; stroke-width: 2.5; }
  .qp-fig .qp-hand-ring { fill: none; stroke: #2e9e6a; stroke-width: 1.5; }
  .qp-fig .qp-pen { fill: #2e9e6a; }
  .qp-fig .qp-gaze { fill: none; stroke: #e07b39; stroke-width: 2.5; }
  .qp-fig .qp-gaze-thin { fill: none; stroke: #e07b39; stroke-width: 1; opacity: 0.5; }
  .qp-fig .qp-new { stroke: var(--global-theme-color); stroke-width: 2.5; }
  .qp-fig .t-hand { fill: #2e9e6a; }
  .qp-fig .t-gaze { fill: #e07b39; }
  .qp-fig .t-accent { fill: var(--global-theme-color); }
  .qp-fig .qp-seg { fill: none; stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-seg-mode { fill: none; stroke: var(--global-theme-color); stroke-width: 1.8; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.8; }
  .qp-fig .qp-bracket { stroke: var(--global-text-color); stroke-width: 1.5; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## Try the task

<p class="pp-lede">Changing modes on a tablet usually means moving the pen or finger up to a menu and back. We let the eyes make that trip instead: look at the menu item, then confirm by dwelling on it or with a tap wherever the hand already is.</p>

{% include demos/switch-modes-with-a-glance.html %}

18 participants (9 female, 9 male, all right-handed) used a Microsoft Surface Pro 4 tilted at 60°, with a Tobii 4c eye tracker below the screen, and did every technique with the pen and with finger touch. A follow-up with 6 participants tested GazeTap*. The work was led by Yanfei Hu Fleischhauer.

<details class="pp-more"><summary>Task, apparatus and participants</summary><div class="pp-more-body">
<p><b>Task.</b> Participants crossed rectangles with strokes, a task adapted from Dillon et al. and from our <a href="{{ '/blog/2017/two-fingers-beat-a-long-press/' | relative_url }}">touch mode-switching study</a>. Baseline blocks had five crossings and no menu selection. Compound blocks had the same five crossings, but before crossings 2 and 4 the participant selected the color mode that matched the outlined target. Menu items appeared at three positions along the top of the screen, and the crossing direction changed between blocks: 720 crossings per participant. Techniques and devices (3 × 2) were ordered by Latin square.</p>
<p><b>Apparatus.</b> Java and Processing on a Surface Pro 4 (12.3", 2736×1824 px) with a Surface Pen and a Tobii 4c eye tracker, with participants seated about 60 cm from the screen. Gaze techniques used an invisible 4×4 cm selection area around each menu item, and a post-hoc check put gaze accuracy at about 1 cm (about 0.954° of visual angle). The crossing targets sat on the right side of the screen so that the hands would not block the eye tracker.</p>
<p><b>Participants.</b> Aged 20 to 56 (M = 27.97). On a 1 to 5 scale they rated themselves moderately experienced with tablets (M = 3.77) and less experienced with gaze (M = 2.37) and pen input (M = 1.9). A session took 45 to 50 minutes.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/switch-modes-with-a-glance/fig1-setup.png' | relative_url }}" alt="A participant draws on a Microsoft Surface Pro 4 tablet, tilted at 60 degrees, with a pen. A Tobii 4c eye tracker sits along the bottom edge of the tablet. On screen, a red menu square is at the top left and a row of arrow targets is in the middle." loading="lazy"><figcaption>The setup: a Surface Pro 4 tilted at 60°, with a Tobii 4c eye tracker below the screen.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/switch-modes-with-a-glance/fig3-compound-block.png' | relative_url }}" alt="Four line drawings of a hand holding a pen: 1) crossing the first gray arrow target with a black stroke, 2) moving the pen to the green menu square at the top left, 3) crossing the second, red-outlined target with a red stroke, 4) crossing the third gray target with a black stroke." loading="lazy"><figcaption>The start of a compound block with the pen baseline: cross, switch mode at the menu, cross the next two targets.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/switch-modes-with-a-glance/fig5-gazetap.png' | relative_url }}" alt="Three-step illustration of GazeTap on a tilted tablet with a row of colored menu circles: 1) the user writes with the pen, 2) the user looks at the green menu item, which gets a gray highlight, 3) the user taps with the pen on the text and the green item is selected." loading="lazy"><figcaption>GazeTap: pen input on the canvas (1), gaze hovers on a menu item (2), and a tap with the pen confirms the switch (3).</figcaption></figure>
</div>
</div></details>

## How we measured a switch

A mode switch has three steps: find the menu item, move the hand to select it, and move the hand back to the workspace. The eyes already do the first step, so the gaze techniques let them do the selection as well. To measure what one switch costs inside a drawing workflow, rather than in an isolated selection task, we used the subtraction method: the mean cycle time of baseline blocks is subtracted from the mean cycle time of compound blocks.

<div class="qp-fig">
<svg viewBox="0 0 460 368" role="img" aria-label="Four ways to switch to a new mode on a tablet with a menu at the top and a row of crossing targets. Hand baseline: the pen travels up to the menu item and back. Dwell: the eyes rest on the menu item for 0.5 seconds while the pen stays put. GazeTap: the eyes look at the item and the pen taps in place. GazeTap star: the eyes look at the item, the pen touches down and keeps drawing through the next target in the new mode.">
  <g transform="translate(5,5)">
    <text class="qp-bold" x="110" y="16" text-anchor="middle">Hand (baseline)</text>
    <rect class="qp-frame" x="10" y="26" width="200" height="104" rx="8"/>
    <rect class="qp-item" x="24" y="36" width="14" height="14"/><rect class="qp-item-on" x="64" y="36" width="14" height="14"/><rect class="qp-item" x="124" y="36" width="14" height="14"/>
    <rect class="qp-target" x="60" y="96" width="16" height="14"/><rect class="qp-need" x="100" y="96" width="16" height="14"/><rect class="qp-target" x="140" y="96" width="16" height="14"/><rect class="qp-target" x="180" y="96" width="16" height="14"/>
    <line class="qp-hand" x1="48" y1="103" x2="86" y2="103"/>
    <path class="qp-hand" d="M86,97 C70,84 62,68 67,57"/>
    <polygon class="qp-pen" points="62,60 71,60 68,52"/>
    <path class="qp-hand" d="M76,56 C84,68 92,80 91,93"/>
    <polygon class="qp-pen" points="86,91 95,91 91,99"/>
    <circle class="qp-pen" cx="88" cy="103" r="3.5"/>
    <text class="qp-small" x="110" y="148" text-anchor="middle">the pen travels up and back</text>
  </g>
  <g transform="translate(235,5)">
    <text class="qp-bold" x="110" y="16" text-anchor="middle">Dwell</text>
    <rect class="qp-frame" x="10" y="26" width="200" height="104" rx="8"/>
    <rect class="qp-item" x="24" y="36" width="14" height="14"/><rect class="qp-item-on" x="64" y="36" width="14" height="14"/><rect class="qp-item" x="124" y="36" width="14" height="14"/>
    <circle class="qp-gaze-thin" cx="71" cy="43" r="12"/>
    <path class="qp-gaze" d="M71,31 A12,12 0 1 1 59,43"/>
    <text class="qp-small t-gaze" x="88" y="47">0.5 s</text>
    <rect class="qp-target" x="60" y="96" width="16" height="14"/><rect class="qp-need" x="100" y="96" width="16" height="14"/><rect class="qp-target" x="140" y="96" width="16" height="14"/><rect class="qp-target" x="180" y="96" width="16" height="14"/>
    <line class="qp-hand" x1="48" y1="103" x2="86" y2="103"/>
    <circle class="qp-pen" cx="88" cy="103" r="3.5"/>
    <text class="qp-small" x="110" y="148" text-anchor="middle">look at the item for 0.5 s</text>
  </g>
  <g transform="translate(5,180)">
    <text class="qp-bold" x="110" y="16" text-anchor="middle">GazeTap</text>
    <rect class="qp-frame" x="10" y="26" width="200" height="104" rx="8"/>
    <rect class="qp-item" x="24" y="36" width="14" height="14"/><rect class="qp-item-on" x="64" y="36" width="14" height="14"/><rect class="qp-item" x="124" y="36" width="14" height="14"/>
    <circle class="qp-gaze" cx="71" cy="43" r="12"/>
    <rect class="qp-target" x="60" y="96" width="16" height="14"/><rect class="qp-need" x="100" y="96" width="16" height="14"/><rect class="qp-target" x="140" y="96" width="16" height="14"/><rect class="qp-target" x="180" y="96" width="16" height="14"/>
    <line class="qp-hand" x1="48" y1="103" x2="86" y2="103"/>
    <circle class="qp-hand-ring" cx="88" cy="103" r="8"/>
    <circle class="qp-pen" cx="88" cy="103" r="3.5"/>
    <text class="qp-small t-hand" x="88" y="125" text-anchor="middle">tap</text>
    <text class="qp-small" x="110" y="148" text-anchor="middle">look at it, then tap in place</text>
  </g>
  <g transform="translate(235,180)">
    <text class="qp-bold" x="110" y="16" text-anchor="middle">GazeTap* (follow-up)</text>
    <rect class="qp-frame" x="10" y="26" width="200" height="104" rx="8"/>
    <rect class="qp-item" x="24" y="36" width="14" height="14"/><rect class="qp-item-on" x="64" y="36" width="14" height="14"/><rect class="qp-item" x="124" y="36" width="14" height="14"/>
    <circle class="qp-gaze" cx="71" cy="43" r="12"/>
    <rect class="qp-target" x="60" y="96" width="16" height="14"/><rect class="qp-need" x="100" y="96" width="16" height="14"/><rect class="qp-target" x="140" y="96" width="16" height="14"/><rect class="qp-target" x="180" y="96" width="16" height="14"/>
    <line class="qp-hand" x1="48" y1="103" x2="86" y2="103"/>
    <circle class="qp-hand-ring" cx="88" cy="103" r="8"/>
    <line class="qp-new" x1="88" y1="103" x2="130" y2="103"/>
    <circle class="qp-pen" cx="130" cy="103" r="3.5"/>
    <text class="qp-small t-hand" x="110" y="125" text-anchor="middle">touch down + drag</text>
    <text class="qp-small" x="110" y="148" text-anchor="middle">look, touch down, keep drawing</text>
  </g>
  <circle class="qp-gaze" cx="95" cy="352" r="6"/>
  <text class="qp-small" x="106" y="356">gaze</text>
  <line class="qp-hand" x1="150" y1="352" x2="172" y2="352"/>
  <text class="qp-small" x="178" y="356">pen or finger</text>
  <rect class="qp-item-on" x="270" y="346" width="12" height="12"/>
  <text class="qp-small" x="288" y="356">selected mode</text>
</svg>
<svg class="qp-side" viewBox="0 0 280 368" role="img" aria-label="The subtraction method. A baseline block cycle has two crossings. A compound block cycle has a menu selection followed by the same two crossings. The extra time of the compound cycle is the menu selection time.">
  <text class="qp-bold" x="140" y="22" text-anchor="middle">Measuring one switch</text>
  <text class="qp-small qp-muted" x="140" y="40" text-anchor="middle">the subtraction method, one cycle each</text>
  <text class="qp-small qp-muted" x="20" y="74">baseline block</text>
  <rect class="qp-seg" x="20" y="82" width="70" height="24" rx="4"/>
  <text class="qp-small" x="55" y="98" text-anchor="middle">cross</text>
  <rect class="qp-seg" x="95" y="82" width="70" height="24" rx="4"/>
  <text class="qp-small" x="130" y="98" text-anchor="middle">cross</text>
  <text class="qp-small qp-muted" x="20" y="146">compound block</text>
  <rect class="qp-seg-mode" x="20" y="154" width="90" height="24" rx="4"/>
  <text class="qp-small t-accent" x="65" y="170" text-anchor="middle">select mode</text>
  <rect class="qp-seg" x="115" y="154" width="70" height="24" rx="4"/>
  <text class="qp-small" x="150" y="170" text-anchor="middle">cross</text>
  <rect class="qp-seg" x="190" y="154" width="70" height="24" rx="4"/>
  <text class="qp-small" x="225" y="170" text-anchor="middle">cross</text>
  <line class="qp-guide" x1="165" y1="110" x2="165" y2="150"/>
  <line class="qp-guide" x1="165" y1="182" x2="165" y2="212"/>
  <line class="qp-guide" x1="260" y1="182" x2="260" y2="212"/>
  <line class="qp-bracket" x1="165" y1="206" x2="260" y2="206"/>
  <line class="qp-bracket" x1="165" y1="200" x2="165" y2="212"/>
  <line class="qp-bracket" x1="260" y1="200" x2="260" y2="212"/>
  <text class="qp-small qp-bold" x="210" y="230" text-anchor="middle">menu selection time</text>
  <text class="qp-small qp-muted" x="140" y="268" text-anchor="middle">Same crossings, with and</text>
  <text class="qp-small qp-muted" x="140" y="286" text-anchor="middle">without a menu selection.</text>
  <text class="qp-small qp-muted" x="140" y="304" text-anchor="middle">The difference in mean cycle</text>
  <text class="qp-small qp-muted" x="140" y="322" text-anchor="middle">time is the cost of one switch.</text>
</svg>
</div>
<div class="caption">Four ways to switch to the next mode before crossing the outlined target. With the hand baseline, the pen travels to the menu and back. With Dwell, resting the eyes on the item for 0.5 s selects it. With GazeTap, the user looks at the item and taps wherever the pen already is. GazeTap* (follow-up study) turns that touch into the start of the next stroke. The second panel shows how the subtraction method isolates the time of one mode switch.</div>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-effort">Gaze spares the hand, at some cost to the eyes</h3></div>
<p>After about 30 seconds of training per technique, every participant used gaze for quick menu switches during hand-controlled drawing, in every trial. Hand fatigue was rated significantly lower for Dwell and GazeTap than for the hand baseline; eye fatigue was rated higher for Dwell. Ratings from 1 to 5:</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">4.2 vs 3.1</span><span class="pp-l">hand comfort, Dwell vs hand, with pen</span></div>
<div class="pp-stat is-good"><span class="pp-v">3.2 vs 2.3</span><span class="pp-l">hand comfort, Dwell vs hand, with touch</span></div>
<div class="pp-stat is-bad"><span class="pp-v">3.0 vs 3.9</span><span class="pp-l">eye comfort, Dwell vs hand, with pen</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-time">Skipping the hand trip cost about a quarter of a second</h3></div>
<p>Looking took longer than reaching: 233 ms more with Dwell and 243 ms more with GazeTap than with the hand baseline.</p>
{% include pp/bars.html chart=page.charts.sel %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-errors">Dwell was the more accurate gaze technique</h3></div>
<p>Dwell caused significantly fewer errors than GazeTap, and Dwell and the hand baseline were rated easier to use and faster than GazeTap. GazeTap also had more out-of-target errors than both.</p>
{% include pp/bars.html chart=page.charts.err %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-preference">Most people still preferred gaze</h3></div>
<p>16 of 18 participants ranked a gaze technique first. P16: "Gaze dwell is very intuitive, as you automatically look at the colour square". Those who preferred the hand found the coordination hard: "I thought it is difficult to switch between two modalities" (P9).</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">9</span><span class="pp-l">ranked Dwell first (5 pen, 4 touch)</span></div>
<div class="pp-stat is-good"><span class="pp-v">7</span><span class="pp-l">ranked GazeTap first (5 pen, 2 touch)</span></div>
<div class="pp-stat"><span class="pp-v">2</span><span class="pp-l">ranked the hand first (both pen)</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">5</span><h3 id="finding-gazetap-star">Keep drawing after the touch, and switching gets much faster</h3></div>
<p>GazeTap* joins selecting a mode and applying it: look at the item, touch down to switch, and keep dragging to draw the line. In a 6-person follow-up it took about 519 ms per switch. Errors went up (6.94% with pen and 10.28% with touch, versus about 4% for the others), although post-hoc tests found no significant differences. Gaze data suggests why: the eyes were still on the menu when the stroke began, so people started drawing eyes-free.</p>
{% include pp/bars.html chart=page.charts.fu %}
</div>
</div>

<details class="pp-more"><summary>See the paper's charts, by device and menu position</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/switch-modes-with-a-glance/fig6-selection-time.png' | relative_url }}" alt="Bar chart of mean menu selection time in milliseconds for Dwell, GazeTap, and Baseline with pen and touch, for all positions and for menu positions 1, 2, and 3. Across all positions: Dwell 1239 and 1233, GazeTap 1211 and 1281, Baseline 1013 and 993." loading="lazy"><figcaption>Main study: menu selection time by technique, device and menu position, with 95% confidence intervals.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/switch-modes-with-a-glance/fig9-followup.png' | relative_url }}" alt="Three bar charts for the follow-up study. (a) Mean menu selection time: Dwell pen 1319, Dwell touch 1267, GazeTap* pen 525, GazeTap* touch 513, Pen 999, Touch 947 ms. (b) Combined error rate: 4.47, 4.17, 6.94, 10.28, 4.32, and 4.14 percent. (c) Stacked error proportions by crossing, mode, and out-of-target errors." loading="lazy"><figcaption>Follow-up (N = 6) with GazeTap*: selection time (a), combined error rate (b) and error types (c).</figcaption></figure>
</div>
</div></details>

## What this means

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Use gaze when</p><ul><li><b>Hand effort matters</b>: both gaze techniques lowered hand fatigue, and 16 of 18 people preferred one.</li><li><b>Dwell</b> is the safer gaze option: fewer errors than GazeTap, and rated easier to use.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Try next</p><ul><li><b>Merge selection and stroke</b>, as GazeTap* does: one touch picks the mode and starts drawing.</li><li><b>Rapid, short ink strokes</b>, or strokes that need not start at a precise spot, suit it best.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Watch out for</p><ul><li><b>Eye fatigue</b>, rated higher with Dwell than with the hand.</li><li><b>Eyes-free stroke starts</b> with GazeTap*, which raised errors.</li><li><b>Small menu items</b>: gaze needs large targets; we used a 4×4 cm selection area.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>We ran both studies in a lab. On the move, hands may be less steady, which could make gaze shortcuts more useful, but eye tracking may be less precise. Participants were students and employees of the local university; other groups, such as older users, may benefit more from reduced physical effort. The follow-up study was small (N = 6) and has limited statistical power. Our menu targets were large by the standards of regular menus, though typical for gaze interfaces; nested menus could address this.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/switch-modes-with-a-glance.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Yanfei Hu Fleischhauer at yanfei.hu [at] campus.lmu.de or Hemant Bhaskar Surale at hemant.surale [at] gmail.com. The crossing task and the subtraction method come from our earlier touch study: <a href="{{ '/blog/2017/two-fingers-beat-a-long-press/' | relative_url }}">two fingers beat a long press</a>.</p>

<p class="caption">Figures from the paper © 2023 ACM, reproduced by the authors.</p>
