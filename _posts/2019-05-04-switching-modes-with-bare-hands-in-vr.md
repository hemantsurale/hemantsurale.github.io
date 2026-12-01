---
layout: post
title: Switching modes with bare hands in VR
date: 2019-05-04 10:00:00-0400
description: We compared eleven bare hand mode-switching techniques in VR. The non-dominant hand works well, and a subtle middle finger pinch matches a controller button.
tags: vr hand-input mode-switching
categories: papers
thumbnail: /assets/img/publication_preview/CHI19.jpg
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: CHI '19 · Best Paper Honorable Mention
  authors: Hemant Bhaskar Surale, Fabrice Matulic, Daniel Vogel
  affiliation: Cheriton School of Computer Science, University of Waterloo, Canada; Preferred Networks Inc., Japan
  venue_full: ACM CHI Conference on Human Factors in Computing Systems, Glasgow, Scotland, UK
  links:
    - { label: PDF, url: /assets/pdf/Vrmode.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3290605.3300426" }
    - { label: All publications, url: "/publications/#surale2019experimental", local: true }
tldr: In VR, holding a mode with the non-dominant hand was fast and accurate, while big dominant hand postures were slow and error prone. A subtle middle finger pinch (233 ms) was as fast as a controller button (226 ms).
glance:
  - { value: "28", label: "participants in two experiments" }
  - { value: "11", label: "bare hand mode-switching techniques" }
  - { value: "233 ms", label: "middle finger pinch, as fast as a button" }
  - { value: "955 ms", label: "dominant pointing, the slowest" }
abstract: >-
  We present an empirical comparison of eleven bare hand, mid-air mode-switching techniques suitable for virtual reality in two experiments. The first evaluates seven techniques spanning dominant and non-dominant hand actions. Techniques represent common classes of actions selected by a methodical examination of 56 examples of prior art. The standard "subtraction method" protocol is adapted for 3D interfaces, with two baseline selection methods, bare hand pinch and device controller button. A second experiment with four techniques explores more subtle dominant-hand techniques and the effect of using a dominant hand device for selection. Results provide guidance to practitioners when choosing bare hand, mid-air mode-switching techniques, and for researchers when designing new mode-switching methods in VR.
jump:
  - { id: try-the-task, label: The task }
  - { id: how-we-isolated-a-switch, label: Measuring a switch }
  - { id: what-we-found, label: Findings }
  - { id: what-to-use, label: What to use }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  exp1:
    title: Mode-switch time, Experiment 1
    unit: ms
    max: 1000
    note: 16 participants. The controller was faster than all three dominant postures (p < .001) and than head touch and hand into view (p < .05); the non-dominant palm and fist did not differ significantly from it. ND = non-dominant, D = dominant.
    bars:
      - { label: ND controller, value: 331, tone: best }
      - { label: ND palm, value: 459 }
      - { label: ND fist, value: 513 }
      - { label: ND touch head, value: 528 }
      - { label: D palm, value: 729 }
      - { label: ND hand into view, value: 793 }
      - { label: D fist, value: 846 }
      - { label: D point, value: 955, tone: worst }
  err1:
    title: Overall error rate, Experiment 1
    unit: "%"
    max: 20
    note: The un-moded baseline task had 8% errors. The controller was lower than all three dominant postures (p < .001), and dominant pointing was higher than every non-dominant bare hand technique.
    bars:
      - { label: ND controller, value: 5.3, tone: best }
      - { label: ND touch head, value: 7.8 }
      - { label: ND palm, value: 8.0, display: "8.0" }
      - { label: ND hand into view, value: 9.2 }
      - { label: ND fist, value: 9.5 }
      - { label: D palm, value: 13.6 }
      - { label: D fist, value: 15.3 }
      - { label: D point, value: 18.3, tone: worst }
  exp2:
    title: Mode-switch time, Experiment 2
    unit: ms
    max: 700
    note: 12 participants. * = lines drawn with a controller trigger in the dominant hand. The middle finger pinch did not differ significantly from the controller and was faster than the oriented pinch (p < .001).
    bars:
      - { label: ND controller*, value: 226, tone: best }
      - { label: D middle finger pinch, value: 233, tone: best }
      - { label: ND palm*, value: 467 }
      - { label: D oriented pinch, value: 669, tone: worst }
cite:
  text: >-
    Hemant Bhaskar Surale, Fabrice Matulic, and Daniel Vogel. 2019. Experimental Analysis of Barehand Mid-air Mode-Switching Techniques in Virtual Reality. In <em>Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems (CHI '19)</em>, Glasgow, Scotland, UK. ACM, Paper 196, 1-14. <a href="https://doi.org/10.1145/3290605.3300426">https://doi.org/10.1145/3290605.3300426</a>
  bibtex: |
    @inproceedings{surale2019experimental,
      title     = {Experimental Analysis of Barehand Mid-air Mode-Switching Techniques in Virtual Reality},
      author    = {Surale, Hemant Bhaskar and Matulic, Fabrice and Vogel, Daniel},
      booktitle = {Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems},
      series    = {CHI '19},
      location  = {Glasgow, Scotland, UK},
      articleno = {196},
      pages     = {1--14},
      year      = {2019},
      publisher = {ACM},
      doi       = {10.1145/3290605.3300426}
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
  .qp-fig .qp-modehand { stroke: #8e6fd1; stroke-width: 6; }
  .qp-fig .qp-relaxed { stroke: #8e6fd1; stroke-width: 1.5; stroke-dasharray: 4 4; opacity: 0.7; }
  .qp-fig .qp-pinch { stroke: #2e9e6a; stroke-width: 2.5; }
  .qp-fig .qp-moded { stroke: #e05a5a; stroke-width: 4; }
  .qp-fig .qp-default { stroke: var(--global-theme-color); stroke-width: 4; }
  .qp-fig .t-modehand { fill: #8e6fd1; }
  .qp-fig .t-pinch { fill: #2e9e6a; }
  .qp-fig .t-moded { fill: #e05a5a; }
  .qp-fig .t-default { fill: var(--global-theme-color); }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.7; }
  .qp-fig .qp-bar { fill: var(--global-text-color-light); opacity: 0.35; }
  .qp-fig .qp-extra { fill: #e07b39; }
  .qp-fig .t-extra { fill: #e07b39; }
  .qp-fig .qp-stage { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; }
  .qp-fig .qp-stage-hi { stroke: #e07b39; stroke-width: 1.5; fill: none; }
  .qp-fig .qp-arrow { stroke: var(--global-text-color-light); stroke-width: 1.5; }
  .qp-fig .qp-arrowhead { fill: var(--global-text-color-light); stroke: none; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## Try the task

<p class="pp-lede">In VR, the same hand movement can draw, select or move things depending on the mode, so people switch modes constantly. With bare hands there is no button to press, so we measured how fast and how reliably eleven hand actions can do the job, using the method from our <a href="{{ '/blog/2017/two-fingers-beat-a-long-press/' | relative_url }}">touchscreen study</a> adapted to 3D.</p>

{% include demos/switching-modes-with-bare-hands-in-vr.html %}

Participants stood in an HTC Vive and connected five pairs of spheres, pinching to start and end each line; red pairs had to be drawn in the other mode. 16 people tried eight techniques in Experiment 1 (720 lines each), and 12 more tried four in Experiment 2 (360 lines each).

<details class="pp-more"><summary>How we sensed the hand postures</summary><div class="pp-more-body">
<p>A LEAP Motion on the headset tracked the hands. Its built-in recognizer often confused fist, palm and pinch during rapid switching, so we trained a simple per-user classifier on fingertip features (almost 99% accurate in a 6-person pilot) and taped force-sensitive resistors to the thumb and to the side of the headset to detect pinches and head touches. In Experiment 2, two more force sensors on the index and middle fingertips detected the middle finger pinch.</p>
<figure><img src="{{ '/assets/img/blog/switching-modes-with-bare-hands-in-vr/fig1-techniques.png' | relative_url }}" alt="Line drawings of a person wearing a VR headset performing seven hand postures, with the posture highlighted: non-dominant fist, non-dominant palm, non-dominant hand raised into view, non-dominant hand touching the head, dominant fist, dominant palm, and dominant pointing." loading="lazy" style="width:100%;height:auto;border-radius:6px"><figcaption class="caption">The seven bare hand techniques in Experiment 1.</figcaption></figure>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/switching-modes-with-bare-hands-in-vr/fig2-line-drawing-task.png' | relative_url }}" alt="Illustrations and VR screenshots of the line drawing task. Top: a participant connects two blue spheres with a blue line using a pinch. Bottom: in the compound task, red sphere pairs are connected with a red line while the other hand holds an open palm." loading="lazy"><figcaption>(a) Baseline: every pair blue, drawn with a pinch. (b) Compound: red pairs drawn with the technique (here, a non-dominant palm).</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/switching-modes-with-bare-hands-in-vr/fig6-subtle-pinches.png' | relative_url }}" alt="Line drawings of two dominant hand techniques: rotating the wrist while pinching, and pinching the thumb with the middle finger instead of the index finger." loading="lazy"><figcaption>Experiment 2's subtle dominant techniques: (a) oriented pinch, wrist rotated more than 45°; (b) middle finger pinch.</figcaption></figure>
</div>
</div></details>

## How we isolated a switch

A thumb-index pinch starts and stops each line, and a held posture (with either hand) selects the mode, read at the instant the pinch starts the line. Every line also includes the time to move to the next start sphere, so we compare full cycles of two lines: switch in, draw, switch out, draw, against two lines drawn in the default mode. The extra time is the cost of the switch.

<div class="qp-fig">
<svg viewBox="0 0 440 335" role="img" aria-label="Timeline of one compound cycle. The mode hand holds a posture, the pinch starts a line and the system reads the mode, producing a red moded line. The posture is released, the next pinch produces a blue default line. Below, a bar for the baseline full cycle is shorter than the bar for the compound full cycle; the difference is the mode-switch time.">
  <line class="qp-guide" x1="150" y1="58" x2="150" y2="198"/>
  <line class="qp-guide" x1="290" y1="58" x2="290" y2="198"/>
  <text class="qp-small qp-muted" x="150" y="48" text-anchor="middle">mode read</text>
  <text class="qp-small qp-muted" x="290" y="48" text-anchor="middle">mode read</text>
  <text class="qp-bold t-modehand" x="12" y="94">Mode hand</text>
  <text class="qp-small t-modehand" x="158" y="76">hold posture</text>
  <line class="qp-modehand" x1="118" y1="90" x2="245" y2="90"/>
  <line class="qp-relaxed" x1="252" y1="90" x2="420" y2="90"/>
  <text class="qp-small qp-muted" x="300" y="76">relaxed</text>
  <text class="qp-bold t-pinch" x="12" y="146">Pinch</text>
  <polyline class="qp-pinch" points="110,152 150,152 150,130 220,130 220,152 290,152 290,130 360,130 360,152 420,152"/>
  <text class="qp-small t-pinch" x="185" y="123" text-anchor="middle">pinched</text>
  <text class="qp-small t-pinch" x="325" y="123" text-anchor="middle">pinched</text>
  <text class="qp-bold" x="12" y="196">Line</text>
  <line class="qp-moded" x1="150" y1="192" x2="220" y2="192"/>
  <line class="qp-default" x1="290" y1="192" x2="360" y2="192"/>
  <text class="qp-small t-moded" x="185" y="212" text-anchor="middle">moded (red)</text>
  <text class="qp-small t-default" x="325" y="212" text-anchor="middle">default (blue)</text>
  <text class="qp-bold" x="12" y="256">Baseline</text>
  <rect class="qp-bar" x="110" y="244" width="220" height="14" rx="3"/>
  <text class="qp-small qp-muted" x="118" y="276">full cycle, default mode only</text>
  <text class="qp-bold" x="12" y="304">Compound</text>
  <rect class="qp-bar" x="110" y="292" width="220" height="14" rx="3"/>
  <rect class="qp-extra" x="330" y="292" width="70" height="14" rx="3"/>
  <text class="qp-small t-extra" x="365" y="326" text-anchor="middle">mode-switch time</text>
</svg>
<svg class="qp-narrow" viewBox="0 0 280 335" role="img" aria-label="Funnel showing how techniques were chosen. 40 bare hand actions from 56 papers and manuals are filtered by three criteria, independent, kinesthetic and unconstrained, into 29 actions in 6 classes. The most popular action per class gives Experiment 1, with seven bare hand techniques and a controller. Experiment 2 adds subtle pinches and a controller trigger.">
  <rect class="qp-stage" x="20" y="30" width="240" height="50" rx="8"/>
  <text class="qp-bold" x="140" y="52" text-anchor="middle">40 bare hand actions</text>
  <text class="qp-small qp-muted" x="140" y="70" text-anchor="middle">from 56 papers and device manuals</text>
  <line class="qp-arrow" x1="140" y1="82" x2="140" y2="124"/>
  <path class="qp-arrowhead" d="M134,122 L146,122 L140,130 Z"/>
  <text class="qp-small" x="150" y="96">independent,</text>
  <text class="qp-small" x="150" y="110">kinesthetic,</text>
  <text class="qp-small" x="150" y="124">unconstrained</text>
  <rect class="qp-stage" x="40" y="132" width="200" height="40" rx="8"/>
  <text class="qp-bold" x="140" y="157" text-anchor="middle">29 actions in 6 classes</text>
  <line class="qp-arrow" x1="140" y1="174" x2="140" y2="206"/>
  <path class="qp-arrowhead" d="M134,204 L146,204 L140,212 Z"/>
  <text class="qp-small" x="150" y="189">most popular</text>
  <text class="qp-small" x="150" y="203">per class</text>
  <rect class="qp-stage-hi" x="50" y="214" width="180" height="46" rx="8"/>
  <text class="qp-bold" x="140" y="234" text-anchor="middle">Experiment 1</text>
  <text class="qp-small qp-muted" x="140" y="251" text-anchor="middle">7 bare hand + controller</text>
  <line class="qp-arrow" x1="140" y1="262" x2="140" y2="270"/>
  <path class="qp-arrowhead" d="M134,268 L146,268 L140,276 Z"/>
  <rect class="qp-stage-hi" x="30" y="278" width="220" height="46" rx="8"/>
  <text class="qp-bold" x="140" y="298" text-anchor="middle">Experiment 2</text>
  <text class="qp-small qp-muted" x="140" y="315" text-anchor="middle">subtle pinches, controller trigger</text>
</svg>
</div>
<div class="caption">Left: a compound cycle draws one moded and one default line; its extra time over a baseline cycle is the mode-switch time. Right: how the techniques were chosen.</div>

To choose the techniques, we collected 40 bare hand actions from 56 publications and device manuals and kept those that are **independent** (recognizable in a single sensor frame, so no dwell or drawn gestures), **kinesthetic** (held for as long as the mode is needed) and **unconstrained** (the dominant hand can still reach anywhere). That left 29 actions in six classes: pinch, extend finger, close hand, open hand, raise hand and touch body. We tested the most popular action from each.

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-nondominant">The non-dominant hand is fast and accurate</h3></div>
<p>Holding a palm or fist with the non-dominant hand was not significantly slower than holding a controller button, and their error rates were close to the 8% of the un-moded baseline task. Even so, almost half of the participants picked the controller as their favorite.</p>
{% include pp/bars.html chart=page.charts.exp1 %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-dominant">Big dominant hand postures cause errors, and pointing is the worst</h3></div>
<p>Pointing also had the highest mode-in error rate (7.6%): people often failed to enter the mode. We chose fist, palm and point because they look very different from a pinch, but switching quickly between such different postures seemed to confuse people: "I feel Index, Fist, and Pinch are all same" (P7).</p>
{% include pp/bars.html chart=page.charts.err1 %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-subtle">A subtle pinch fixes the dominant hand</h3></div>
<p>Pinching with the middle finger instead of the index switches the mode and starts the line in one action. It matched the controller and 42% of participants liked it. Its only significant error difference was a higher end error rate (5.0%, against 0.6% for the non-dominant palm with a controller trigger), and its 9.5% overall error rate hints at some cost compared with a controller.</p>
{% include pp/bars.html chart=page.charts.exp2 %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-trigger">A pinch works as well as a controller button</h3></div>
<p>Keeping the non-dominant technique fixed, swapping the pinch trigger (Experiment 1) for a controller in the dominant hand (Experiment 2) made no significant difference to mode-switch time. Plain line drawing was significantly faster with the pinch.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">331 vs 226 ms</span><span class="pp-l">ND controller, pinch vs controller trigger (p = .07)</span></div>
<div class="pp-stat"><span class="pp-v">459 vs 467 ms</span><span class="pp-l">ND palm, pinch vs controller trigger (p = .94)</span></div>
<div class="pp-stat is-good"><span class="pp-v">41 ms</span><span class="pp-l">faster baseline drawing with a pinch (ND controller pair)</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the paper's charts, with 95% confidence intervals</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/switching-modes-with-bare-hands-in-vr/fig3-mode-switch-time-exp1.png' | relative_url }}" alt="Bar chart of mode-switch time by technique in Experiment 1. Dominant pointing and dominant fist are the slowest, around 850 to 950 ms, and the non-dominant controller is the fastest, around 330 ms." loading="lazy"><figcaption>Mode-switch time by technique, Experiment 1.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/switching-modes-with-bare-hands-in-vr/fig7-mode-switch-time-exp2.png' | relative_url }}" alt="Bar chart of mode-switch time by technique in Experiment 2. Oriented pinch is slowest at about 670 ms, middle finger pinch and the non-dominant controller are both about 230 ms, and non-dominant palm is about 470 ms." loading="lazy"><figcaption>Mode-switch time by technique, Experiment 2. An asterisk marks a controller in the dominant hand.</figcaption></figure>
</div>
</div></details>

## What to use

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Use</p><ul><li><b>Non-dominant actions</b>, such as raising a palm or touching the head, for accuracy-focused tasks.</li><li><b>A pinch</b> as the manipulation trigger: a practical alternative to a controller button.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Consider</p><ul><li><b>A subtle dominant pinch</b>, like the middle finger pinch, if the dominant hand must switch modes.</li><li><b>Slower dominant postures</b> (fist, palm) for infrequent switches where accuracy matters less, such as panning. A mix may work best, since the non-dominant hand may tire over long sessions.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Pointing</b> for frequent mode switching: the slowest and most error-prone technique, although it is a common mid-air action.</li><li><b>Rapid switches between very different dominant postures</b>, like pinch, fist and point.</li></ul></div>
</div>

<div class="pp-note"><p><b>Compared with touch.</b> Except for a few dominant techniques, these bare hand switch times are comparable to most touch techniques in our <a href="{{ '/blog/2017/two-fingers-beat-a-long-press/' | relative_url }}">touchscreen study</a>, where two fingers took 222 ms and a long press 1,244 ms.</p></div>

## Limitations

<div class="pp-note"><p>We focused on absolute, single-point input for direct manipulation, and did not consider non-hand input such as feet, voice or gaze. To make sensing reliable, we added force sensors and a per-user posture classifier instead of relying only on the hand tracker. Sessions took under an hour, so fatigue over longer use, especially for non-dominant techniques, is untested. More subtle gestures, such as single-hand microgestures, remain to be tested.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/switching-modes-with-bare-hands-in-vr.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Hemant Bhaskar Surale at hemant.surale [at] gmail.com. This study follows our <a href="{{ '/blog/2017/two-fingers-beat-a-long-press/' | relative_url }}">touchscreen mode-switching study</a>, and both are chapters of Hemant's <a href="{{ '/blog/2020/what-a-mode-switch-costs/' | relative_url }}">PhD thesis</a>.</p>

<p class="caption">Figures from the paper © 2019 ACM, reproduced by the authors.</p>
