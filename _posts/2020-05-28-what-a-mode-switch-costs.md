---
layout: post
title: What a mode switch costs, from touchscreens to VR
date: 2020-05-28 10:00:00-0400
description: My PhD thesis measures how fast and accurate bare-hand mode switches are on touchscreens and in VR, then uses the results to combine a tablet with hand gestures in VR.
tags: mode-switching touch vr
categories: thesis
thumbnail: /assets/img/publication_preview/Thesis2020.jpeg
related_posts: false
paper_post: true
paper:
  kind: PhD thesis
  venue: University of Waterloo, 2020
  authors: Hemant Surale
  affiliation: University of Waterloo; supervisor Daniel Vogel
  venue_full: <em>Barehand Mode Switching in Touch and Mid-Air Interfaces</em>. PhD thesis in Computer Science, Waterloo, Ontario, Canada
  links:
    - { label: PDF, url: /assets/pdf/Thesis.pdf, local: true }
    - { label: UWSpace, url: "https://uwspace.uwaterloo.ca/handle/10012/15950" }
    - { label: All publications, url: "/publications/#surale2020barehand", local: true }
tldr: How you switch modes can change its cost several-fold. On a tablet, two fingers took 222 ms and a long press 1,244 ms; in VR, a middle finger pinch took 233 ms and pointing 955 ms.
glance:
  - { value: "92", label: "participants across six studies" }
  - { value: "222 ms", label: "two fingers on a tablet, the fastest switch" }
  - { value: "233 ms", label: "middle finger pinch in VR, as fast as a button" }
  - { value: "11", label: "design dimensions for a tablet in VR" }
abstract: >-
  Raskin defines a mode as a distinct setting within an interface where the same user input will produce results different to those it would produce in other settings. Most interfaces have multiple modes in which input is mapped to different actions, and, mode-switching is simply the transition from one mode to another. In touch interfaces, the current mode can change how a single touch is interpreted: for example, it could draw a line, pan the canvas, select a shape, or enter a command. In Virtual Reality (VR), a hand gesture-based 3D modelling application may have different modes for object creation, selection, and transformation. Depending on the mode, the movement of the hand is interpreted differently. However, one of the crucial factors determining the effectiveness of an interface is user productivity. Mode-switching time of different input techniques, either in a touch interface or in a mid-air interface, affects user productivity. Moreover, when touch and mid-air interfaces like VR are combined, making informed decisions pertaining to the mode assignment gets even more complicated. This thesis provides an empirical investigation to characterize the mode switching phenomenon in barehand touch-based and mid-air interfaces. It explores the potential of using these input spaces together for a productivity application in VR. And, it concludes with a step towards defining and evaluating the multi-faceted mode concept, its characteristics and its utility, when designing user interfaces more generally.
jump:
  - { id: the-idea, label: The thesis }
  - { id: how-a-switch-is-timed, label: Timing a switch }
  - { id: what-i-found, label: Findings }
  - { id: design-implications, label: Design implications }
  - { id: limitations, label: Limitations }
  - { id: cite-this-paper, label: Cite }
charts:
  touch:
    title: Touch mode-switch time (Ch. 3)
    unit: ms
    max: 1300
    note: 36 participants, means over sitting and standing. Every pair differed significantly except knuckle and hard press.
    bars:
      - { label: Two fingers, value: 222, tone: best }
      - { label: Non-preferred hand, value: 311 }
      - { label: Thumb-on-finger, value: 408 }
      - { label: Knuckle, value: 500 }
      - { label: Hard press, value: 568 }
      - { label: Long press, value: 1244, display: "1,244", tone: worst }
  vr:
    title: Mid-air mode-switch time in VR (Ch. 4, Experiment 1)
    unit: ms
    max: 1000
    note: 16 participants. ND = non-dominant hand, D = dominant hand. The non-dominant palm and fist were not significantly different from the controller.
    bars:
      - { label: ND controller, value: 331, tone: best }
      - { label: ND palm, value: 459 }
      - { label: ND fist, value: 513 }
      - { label: ND touch head, value: 528 }
      - { label: D palm, value: 729 }
      - { label: ND hand into view, value: 793 }
      - { label: D fist, value: 846 }
      - { label: D point, value: 955, tone: worst }
cite:
  text: >-
    Hemant Surale. 2020. <em>Barehand Mode Switching in Touch and Mid-Air Interfaces</em>. PhD thesis. University of Waterloo, Waterloo, Ontario, Canada. <a href="https://uwspace.uwaterloo.ca/handle/10012/15950">https://uwspace.uwaterloo.ca/handle/10012/15950</a>
  bibtex: |
    @phdthesis{surale2020barehand,
      title   = {Barehand Mode Switching in Touch and Mid-Air Interfaces},
      author  = {Surale, Hemant},
      school  = {University of Waterloo},
      address = {Waterloo, Ontario, Canada},
      year    = {2020},
      url     = {https://uwspace.uwaterloo.ca/handle/10012/15950}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 540px; height: auto; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.8; }
  .qp-fig .qp-bracket { stroke: var(--global-text-color); stroke-width: 1.5; }
  .qp-fig .seg-default { fill: var(--global-text-color-light); fill-opacity: 0.22; stroke: var(--global-text-color-light); stroke-width: 1; }
  .qp-fig .seg-mode { fill: #e07b39; fill-opacity: 0.22; stroke: #e07b39; stroke-width: 1; }
  .qp-fig .seg-switch { fill: #8e6fd1; fill-opacity: 0.4; stroke: #8e6fd1; stroke-width: 1; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## The idea

<p class="pp-lede">Most interfaces have modes: the same touch or hand movement can draw, pan or select depending on the current mode, and anyone who has typed a password with CAPS LOCK on knows what a mode error feels like. My thesis measures how much a mode switch costs on touchscreens and with bare hands in VR, combines the two kinds of input in one VR application, and then asks what a mode is.</p>

{% include demos/what-a-mode-switch-costs.html %}

Chapters 3 to 5 are based on three CHI papers written with Fabrice Matulic, Aakar Gupta, Mark Hancock and Daniel Vogel.

<details class="pp-more"><summary>Chapter by chapter</summary><div class="pp-more-body">
<p><b>Chapter 1: Introduction.</b> Modes, mode errors (from CAPS LOCK to aviation accidents), the definitions of a mode I build on (MacKenzie and Raskin), and the research questions.</p>
<p><b>Chapter 2: Background.</b> Prior mode-switching studies for mouse and pen, touch and mid-air techniques that had not been compared formally, the subtraction method, and earlier uses of tablets, tabletops and props in mixed reality.</p>
<p><b>Chapter 3: Touch.</b> Long press, two-finger touch, a non-preferred-hand button, hard press, thumb-on-finger and knuckle, the last two sensed with extra hardware to simulate future sensors. The task, crossing five oriented rectangles while alternating between modes, is a near-replication of Li et al.'s pen study.</p>
<p><b>Chapter 4: Mid-air in VR.</b> Bare-hand actions from prior research and commercial systems, grouped into classes. Experiment 1 compared seven bare-hand techniques and a controller button while the dominant hand drew lines with a pinch; Experiment 2 tested two subtler dominant-hand pinches and whether a pinch works as well as a controller as the drawing trigger.</p>
<p><b>Chapter 5: Touch and mid-air together.</b> A formative study, 11 design dimensions (such as unimanual vs. bimanual, direct vs. indirect, physical vs. non-physical) and a vocabulary: two-finger drag to translate, five-finger drag to navigate, swipe-in to delete, tablet orientation to pick an axis, and the tablet as a knife to slice objects.</p>
<p><b>Chapter 6: Mode theory.</b> Switching is only one characteristic of a mode. Three abstract interfaces modelled on document editors (one canvas with buttons), web browsers (overlapping canvases with tabs) and code editors (multiple canvases as tiles), each with five ink colours as modes, plus an un-moded baseline. From the pilot and the literature I describe mode characteristics (switching, occupancy, frequency, pattern, errors, scaling, and chunking and phrasing) and propose a revised definition: "a user interface mode is an elastic psychomotor ability to progressively acquire a skill."</p>
<p><b>Chapter 7: Conclusion.</b> Switching between arbitrary modes instead of a fixed baseline (compound modes), other modalities and devices, more complex tasks such as active reading, and modes in aviation psychology.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/what-a-mode-switch-costs/fig4-1-nondominant-techniques.png' | relative_url }}" alt="Line drawings of a person wearing a VR headset and pinching with the right hand, while the left hand makes a fist, raises an open palm, moves into the field of view, or touches the side of the head." loading="lazy"><figcaption>Four non-dominant mode switches tested in VR: fist, palm, hand into view, touch head.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/what-a-mode-switch-costs/fig5-6-tablet-interactions.png' | relative_url }}" alt="Three sketches: hands holding a tablet that cuts through a box, a hand dragging five fingers on a tablet, and two hands holding a tablet up to the chin while speaking." loading="lazy"><figcaption>From the TabletInVR vocabulary: slice with the tablet, five fingers to navigate, speak to ask for help.</figcaption></figure>
</div>
</div></details>

## How a switch is timed

Switching modes can happen often, so even small differences in how long a switch takes add up. To time a switch on its own, Chapters 3 and 4 use the subtraction method, first used by Dillon et al. for the mouse and refined by Li et al. for pens. Participants do the same task in baseline blocks (default mode only) and in compound blocks (alternating modes); the mean cycle time of the two adjacent baseline blocks is subtracted from the compound cycle time.

<div class="qp-fig">
<svg viewBox="0 0 440 226" role="img" aria-label="Subtraction method. A baseline cycle is two crossing strokes in the default mode. A cycle with switching is: switch in, cross in the other mode, switch out, cross in the default mode. The cycle with switching is longer, and the difference between the two cycle times is the mode-switch time.">
  <text class="qp-bold" x="12" y="22">Timing a switch by subtraction (Ch. 3, 4)</text>
  <text x="12" y="71">baseline</text>
  <rect class="seg-default" x="100" y="54" width="110" height="24" rx="3"/>
  <text class="qp-small" x="155" y="70" text-anchor="middle">cross</text>
  <rect class="seg-default" x="210" y="54" width="110" height="24" rx="3"/>
  <text class="qp-small" x="265" y="70" text-anchor="middle">cross</text>
  <text x="12" y="121">with switch</text>
  <rect class="seg-switch" x="100" y="104" width="40" height="24" rx="3"/>
  <text class="qp-small" x="120" y="120" text-anchor="middle">in</text>
  <rect class="seg-mode" x="140" y="104" width="110" height="24" rx="3"/>
  <text class="qp-small" x="195" y="120" text-anchor="middle">cross</text>
  <rect class="seg-switch" x="250" y="104" width="40" height="24" rx="3"/>
  <text class="qp-small" x="270" y="120" text-anchor="middle">out</text>
  <rect class="seg-default" x="290" y="104" width="110" height="24" rx="3"/>
  <text class="qp-small" x="345" y="120" text-anchor="middle">cross</text>
  <line class="qp-guide" x1="320" y1="44" x2="320" y2="100"/>
  <line class="qp-guide" x1="320" y1="132" x2="320" y2="146"/>
  <line class="qp-guide" x1="400" y1="94" x2="400" y2="146"/>
  <path class="qp-bracket" d="M320,140 L320,148 L400,148 L400,140"/>
  <text class="qp-small" x="360" y="166" text-anchor="middle">mode-switch time</text>
  <text class="qp-small qp-muted" x="12" y="196">same strokes and targets; only the mode switches differ</text>
  <text class="qp-small qp-muted" x="12" y="214">averaged over error-free cycles and adjacent baseline blocks</text>
</svg>
</div>
<div class="caption">A cycle with a mode switch (purple: switching in and out; orange: a stroke in the other mode) is compared with the same strokes done without switching (grey).</div>

For touch, the switch happens between a touch-up and the next touch-down, while the hands are in the air. Because a switch means going in and coming back out, errors are also split into mode-in and mode-out errors.

## What I found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-touch">On touch, two fingers is fastest and long press is far slower</h3></div>
<p>Long press was more than five times slower than two fingers, and sitting or standing had no significant effect on switch time. Hard press was rated the least accurate, one of the most fatiguing and the hardest to learn. Touch was generally slower than Li et al.'s pen: their non-preferred hand and pressure times (139 and 284 ms) are roughly half of mine.</p>
{% include pp/bars.html chart=page.charts.touch %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-vr">In VR, the non-dominant hand wins unless the dominant action is subtle</h3></div>
<p>Error rates ranged from 5.3% (controller) to 18.3% (dominant pointing), with dominant-hand postures the most error prone. In the second experiment, a middle finger pinch (233 ms) was not significantly different from the controller (226 ms), while an oriented pinch took 669 ms.</p>
{% include pp/bars.html chart=page.charts.vr %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-pinch">A pinch can stand in for a controller button</h3></div>
<p>With the non-dominant mode switch held constant, switch times with a pinch trigger and with a controller trigger were not significantly different. Baseline drawing was significantly faster with a pinch, but only by about 41 ms. Most mid-air switch times were comparable to most touch techniques.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">331 vs 226 ms</span><span class="pp-l">ND controller, pinch vs controller trigger, not significant</span></div>
<div class="pp-stat"><span class="pp-v">459 vs 467 ms</span><span class="pp-l">ND palm, pinch vs controller trigger, not significant</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-tablet">A tablet and bare hands work together for 3D modeling</h3></div>
<p>In the TabletInVR prototype, participants built models such as a chair, a tree and houses in free exploration. Navigation and the menu on the back of the tablet were the hardest parts.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">6 of 6</span><span class="pp-l">replicated the target model</span></div>
<div class="pp-stat is-bad"><span class="pp-v">5 of 6</span><span class="pp-l">found navigation hard</span></div>
<div class="pp-stat is-bad"><span class="pp-v">4 of 6</span><span class="pp-l">struggled with the back-side menu</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">5</span><h3 id="finding-modes">Interface layout may change mode errors</h3></div>
<p>In the mode-theory pilot (12 online participants), the multiple-canvas layout had the fewest mode errors but the slowest responses. The differences in mode errors were not statistically significant, so this is a lead for future work.</p>
<div class="pp-pair">
<div class="pp-stat is-bad"><span class="pp-v">6.6%</span><span class="pp-l">mode errors, overlapping canvases (471 ms)</span></div>
<div class="pp-stat"><span class="pp-v">4.8%</span><span class="pp-l">single canvas (529 ms)</span></div>
<div class="pp-stat is-good"><span class="pp-v">below 1%</span><span class="pp-l">multiple canvases, but slowest (638 ms)</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the thesis charts, with 95% confidence intervals</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/what-a-mode-switch-costs/fig3-4-touch-switch-times.png' | relative_url }}" alt="Bar chart of mean mode-switch time by touch technique for sitting and standing. Long press is above 1100 ms in both poses; two-finger is lowest at about 200 to 250 ms." loading="lazy"><figcaption>Touch mode-switch time by technique and pose.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/what-a-mode-switch-costs/fig4-4-midair-switch-times.png' | relative_url }}" alt="Bar chart of mode-switch time for eight VR techniques. Dominant pointing is highest at about 955 ms and the non-dominant controller is lowest at about 331 ms." loading="lazy"><figcaption>Mid-air mode-switch time by technique, Experiment 1.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">On touchscreens</p><ul><li><b>Two fingers</b> when accuracy is not critical, <b>a non-preferred-hand button</b> otherwise; thumb-on-finger once sensors support it.</li><li>An example mapping: one finger draws, two fingers pan, thumb-on-finger selects, a knuckle opens a command menu.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">In VR</p><ul><li><b>Non-dominant actions</b>, such as raising a palm or touching the head, for accuracy-focused tasks.</li><li>If the dominant hand must switch, <b>a subtle variation of the pinch</b>, like the middle finger pinch.</li><li>When combining touch and mid-air input, use the design dimensions to work around limits, such as indirect input on the tablet screen when 3D tracking is unreliable.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Long press</b> in most cases, and be careful with pressure.</li><li><b>Pointing</b> for frequent mode switching: the slowest technique and the most errors, although it is a common mid-air action.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>The touch and mid-air studies used a single mode switched at a high, regular frequency in a synthetic task, always to and from a common baseline. Some techniques relied on extra sensors, and results could change with other sensing. The TabletInVR evaluation was qualitative, with six participants, all men. The mode-theory study is a pilot with 12 online participants, and its results might change with a wider participant pool.</p></div>

## Cite this thesis {#cite-this-paper}

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Hemant Bhaskar Surale at hemant.surale [at] gmail.com.</p>

<p class="caption">Figures are from the thesis (© 2020 Hemant Surale) and are reproduced here by the author. Chapters 3 to 5 include material published by ACM.</p>
