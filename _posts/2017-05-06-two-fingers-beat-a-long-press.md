---
layout: post
title: Two fingers beat a long press
date: 2017-05-06 10:00:00-0400
description: We measured six ways to switch modes on a touchscreen. Two fingers was fastest, long press was more than five times slower, and hard press was rated least accurate.
tags: touch mode-switching tablets
categories: papers
thumbnail: /assets/img/publication_preview/CHI17.jpg
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: CHI '17
  authors: Hemant Bhaskar Surale, Fabrice Matulic, Daniel Vogel
  affiliation: Cheriton School of Computer Science, University of Waterloo
  venue_full: ACM CHI Conference on Human Factors in Computing Systems, Denver, CO, USA
  links:
    - { label: PDF, url: /assets/pdf/Touchmode.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3025453.3025865" }
    - { label: All publications, url: "/publications/#surale2017experimental", local: true }
tldr: On a tablet, switching modes with a second finger took 222 ms. A long press took 1,244 ms, more than five times as long.
glance:
  - { value: "36", label: "participants, half sitting and half standing" }
  - { value: "6", label: "touch mode-switching techniques" }
  - { value: "222 ms", label: "two fingers, the fastest switch" }
  - { value: "1,244 ms", label: "long press, the slowest" }
abstract: >-
  This paper presents the results of a 36 participant empirical comparison of touch mode-switching. Six techniques are evaluated, spanning current and future techniques: long press, non-dominant hand, two-fingers, hard press, knuckle, and thumb-on-finger. Two poses are controlled for: seated with the tablet on a desk and standing with the tablet held on the forearm. Findings indicate pose has no effect on mode switching time and little effect on error rate; using two-fingers is fastest while long press is much slower; non-preferred hand and thumb-on-finger also rate highly in subjective scores. The experiment protocol is based on Li et al.'s pen mode-switching study, enabling a comparison of touch and pen mode switching. Among the common techniques, the non-dominant hand is faster than pressure with touch, whereas no significant difference had been found for pen. Our work addresses the lack of empirical evidence comparing touch mode-switching techniques and provides guidance to practitioners when choosing techniques and to researchers when designing new mode-switching methods.
jump:
  - { id: try-the-task, label: The task }
  - { id: how-we-measured-a-switch, label: Measuring a switch }
  - { id: what-we-found, label: Findings }
  - { id: what-to-use, label: What to use }
  - { id: limitations, label: Limitations }
  - { id: study-blueprint, label: Study blueprint }
  - { id: cite-this-paper, label: Cite }
charts:
  mst:
    title: Mode-switch time by technique
    unit: ms
    max: 1300
    note: Means over sitting and standing. Every pair differed significantly (p < .0001) except knuckle and hard press.
    bars:
      - { label: Two fingers, value: 222, tone: best }
      - { label: Non-preferred hand, value: 311 }
      - { label: Thumb-on-finger, value: 408 }
      - { label: Knuckle, value: 500 }
      - { label: Hard press, value: 568 }
      - { label: Long press, value: 1244, display: "1,244", tone: worst }
  oot:
    title: Out-of-target errors
    unit: "%"
    max: 7
    note: Thumb-on-finger was significantly lower than knuckle, the non-preferred hand and two fingers; hard press was lower than two fingers. All six techniques fell between 1.0% and 6.3%.
    bars:
      - { label: Thumb-on-finger, value: 1.0, display: "1.0", tone: best }
      - { label: Hard press, value: 2.5 }
      - { label: Knuckle, value: 2.6 }
      - { label: Non-preferred hand, value: 5.0, display: "5.0" }
      - { label: Two fingers, value: 5.9 }
  pen:
    title: Touch (ours) vs pen (Li et al., CHI '05), mode-switch time
    unit: ms
    max: 600
    note: The same task and protocol, so the numbers are directly comparable. Touch took roughly twice as long.
    bars:
      - { label: "Non-preferred hand, pen", value: 139, tone: alt }
      - { label: "Non-preferred hand, touch", value: 311, tone: accent }
      - { label: "Pressure, pen", value: 284, tone: alt }
      - { label: "Hard press, touch", value: 568, tone: accent }
cite:
  text: >-
    Hemant Bhaskar Surale, Fabrice Matulic, and Daniel Vogel. 2017. Experimental Analysis of Mode Switching Techniques in Touch-based User Interfaces. In <em>Proceedings of the 2017 CHI Conference on Human Factors in Computing Systems (CHI '17)</em>, Denver, CO, USA. ACM, 3267–3280. <a href="https://doi.org/10.1145/3025453.3025865">https://doi.org/10.1145/3025453.3025865</a>
  bibtex: |
    @inproceedings{surale2017experimental,
      title     = {Experimental Analysis of Mode Switching Techniques in Touch-based User Interfaces},
      author    = {Surale, Hemant Bhaskar and Matulic, Fabrice and Vogel, Daniel},
      booktitle = {Proceedings of the 2017 CHI Conference on Human Factors in Computing Systems},
      series    = {CHI '17},
      location  = {Denver, Colorado, USA},
      pages     = {3267--3280},
      year      = {2017},
      publisher = {ACM},
      doi       = {10.1145/3025453.3025865}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 540px; height: auto; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-sq-default { fill: #9a9a9a; }
  .qp-fig .qp-sq-mode { fill: #e05a5a; }
  .qp-fig .qp-sq-arrow { stroke: #ffffff; stroke-width: 2; }
  .qp-fig .qp-bracket { stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-axis { stroke: var(--global-text-color-light); stroke-width: 1; }
  .qp-fig .qp-bar { fill: var(--global-text-color-light); opacity: 0.35; }
  .qp-fig .qp-extra { fill: #e07b39; }
  .qp-fig .t-extra { fill: #e07b39; }
  .qp-fig .t-mode { fill: #e05a5a; }
  .qp-fig .qp-before { fill: #8e6fd1; }
  .qp-fig .qp-after { fill: #2e9e6a; }
  .qp-fig .t-before { fill: #8e6fd1; }
  .qp-fig .t-after { fill: #2e9e6a; }
  .qp-fig .qp-touch { stroke: var(--global-text-color); stroke-width: 1.5; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## Try the task

<p class="pp-lede">Touch interfaces need modes: the same stroke might draw, pan, select or open a menu. We asked 36 people to switch modes on a tablet with six techniques, using the task from Li et al.'s pen study so that touch and pen could be compared directly.</p>

{% include demos/two-fingers-beat-a-long-press.html %}

Each participant made 1,080 crossings with every technique in turn. Half sat with the tablet flat on a desk; half stood and held it on the forearm.

<details class="pp-more"><summary>How we sensed the techniques tablets cannot detect yet</summary><div class="pp-more-body">
<p>A Google Nexus 10 tablet (2560 × 1600 px, 300 PPI) ran the task. Hard press, knuckle and thumb-on-finger are not sensed by current tablets, so we simulated future sensors: a MYO EMG armband with a per-user classifier for hard press (almost 99% accurate in a 5-person pilot), an accelerometer on the back of the hand for knuckle, and a force-sensitive resistor on the index finger for thumb-on-finger. The non-preferred hand button sat wherever the other hand could reach it.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/two-fingers-beat-a-long-press/fig2-hardware.png' | relative_url }}" alt="Photos of a hand wearing sensors: an accelerometer on the back of the hand for knuckle touches, and a force sensor on the index finger for thumb-on-finger." loading="lazy"><figcaption>(a) Knuckle sensed with an accelerometer; (b) thumb-on-finger with a pressure sensor.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/two-fingers-beat-a-long-press/fig1-nonpref-button.png' | relative_url }}" alt="Two illustrations of hands on a tablet. Sitting, the other hand presses a green button at the bottom-left corner; standing, the hand holding the tablet presses a button at the top-right corner." loading="lazy"><figcaption>The non-preferred hand button (green): bottom corner when sitting, top corner when standing.</figcaption></figure>
</div>
</div></details>

## How we measured a switch

A mode switch is buried inside an ordinary stroke. To isolate it we used the subtraction method: every task is split into cycles of two crossings. In the compound task a cycle has one moded and one normal crossing; in the baseline task both are normal. The extra time a compound cycle takes is the cost of the switch.

<div class="qp-fig">
<svg viewBox="0 22 440 264" role="img" aria-label="Five square targets in a row, grey, red, grey, red, grey. A bracket marks cycle 1 over the first square and full cycles over squares two and three, and four and five. Below, a baseline full cycle bar is shorter than a compound full cycle bar; the extra part is the mode-switch time.">
  <path class="qp-bracket" d="M40,58 L40,50 L84,50 L84,58"/>
  <path class="qp-bracket" d="M120,58 L120,50 L244,50 L244,58"/>
  <path class="qp-bracket" d="M280,58 L280,50 L404,50 L404,58"/>
  <text class="qp-small qp-muted" x="62" y="40" text-anchor="middle">cycle 1</text>
  <text class="qp-small" x="182" y="40" text-anchor="middle">full cycle</text>
  <text class="qp-small" x="342" y="40" text-anchor="middle">full cycle</text>
  <rect class="qp-sq-default" x="40" y="66" width="44" height="44" rx="3"/>
  <rect class="qp-sq-mode" x="120" y="66" width="44" height="44" rx="3"/>
  <rect class="qp-sq-default" x="200" y="66" width="44" height="44" rx="3"/>
  <rect class="qp-sq-mode" x="280" y="66" width="44" height="44" rx="3"/>
  <rect class="qp-sq-default" x="360" y="66" width="44" height="44" rx="3"/>
  <path class="qp-sq-arrow" d="M74,88 L50,88 M58,80 L50,88 L58,96"/>
  <path class="qp-sq-arrow" d="M154,88 L130,88 M138,80 L130,88 L138,96"/>
  <path class="qp-sq-arrow" d="M234,88 L210,88 M218,80 L210,88 L218,96"/>
  <path class="qp-sq-arrow" d="M314,88 L290,88 M298,80 L290,88 L298,96"/>
  <path class="qp-sq-arrow" d="M394,88 L370,88 M378,80 L370,88 L378,96"/>
  <text class="qp-small qp-muted" x="62" y="130" text-anchor="middle">default</text>
  <text class="qp-small t-mode" x="142" y="130" text-anchor="middle">mode</text>
  <text class="qp-small qp-muted" x="222" y="130" text-anchor="middle">default</text>
  <text class="qp-small t-mode" x="302" y="130" text-anchor="middle">mode</text>
  <text class="qp-small qp-muted" x="382" y="130" text-anchor="middle">default</text>
  <text class="qp-bold" x="12" y="186">Baseline</text>
  <rect class="qp-bar" x="110" y="174" width="220" height="14" rx="3"/>
  <text class="qp-small qp-muted" x="118" y="206">full cycle, all targets grey</text>
  <text class="qp-bold" x="12" y="240">Compound</text>
  <rect class="qp-bar" x="110" y="228" width="220" height="14" rx="3"/>
  <rect class="qp-extra" x="330" y="228" width="80" height="14" rx="3"/>
  <text class="qp-small qp-muted" x="118" y="260">full cycle, switch in and out</text>
  <text class="qp-small t-extra" x="370" y="262" text-anchor="middle">mode-switch</text>
  <text class="qp-small t-extra" x="370" y="278" text-anchor="middle">time</text>
</svg>
<svg viewBox="0 0 440 300" role="img" aria-label="Timeline centered on the moment the finger touches down. Non-preferred hand, thumb-on-finger, and knuckle add time before touch down: 164, 179, and 223 ms. Two fingers and hard press engage just after touch down: 26 and 45 ms. Long press requires holding still for 500 ms after touch down.">
  <line class="qp-touch" x1="250" y1="44" x2="250" y2="258"/>
  <text class="qp-small" x="250" y="34" text-anchor="middle">touch down</text>
  <text class="qp-bold" x="12" y="74">Non-preferred</text>
  <rect class="qp-before" x="194" y="64" width="56" height="10" rx="2"/>
  <text class="qp-small t-before" x="188" y="74" text-anchor="end">164 ms</text>
  <text class="qp-bold" x="12" y="109">Thumb-on-finger</text>
  <rect class="qp-before" x="189" y="99" width="61" height="10" rx="2"/>
  <text class="qp-small t-before" x="183" y="109" text-anchor="end">179 ms</text>
  <text class="qp-bold" x="12" y="144">Knuckle</text>
  <rect class="qp-before" x="174" y="134" width="76" height="10" rx="2"/>
  <text class="qp-small t-before" x="168" y="144" text-anchor="end">223 ms</text>
  <text class="qp-bold" x="12" y="179">Two fingers</text>
  <rect class="qp-after" x="250" y="169" width="9" height="10" rx="2"/>
  <text class="qp-small t-after" x="266" y="179">26 ms</text>
  <text class="qp-bold" x="12" y="214">Hard press</text>
  <rect class="qp-after" x="250" y="204" width="15" height="10" rx="2"/>
  <text class="qp-small t-after" x="272" y="214">45 ms</text>
  <text class="qp-bold" x="12" y="249">Long press</text>
  <rect class="qp-after" x="250" y="239" width="170" height="10" rx="2"/>
  <text class="qp-small t-after" x="335" y="232" text-anchor="middle">hold still 500 ms</text>
  <line class="qp-axis" x1="140" y1="272" x2="430" y2="272"/>
  <text class="qp-small t-before" x="195" y="290" text-anchor="middle">engaged before touching</text>
  <text class="qp-small t-after" x="340" y="290" text-anchor="middle">engaged after touching</text>
</svg>
</div>
<div class="caption">Left: the extra time of a compound cycle over a baseline cycle is the mode-switch time. Right: when each technique engages the mode, from the paper's keystroke-level analysis (bars to scale).</div>

The right-hand diagram explains why the techniques differ. The non-preferred hand, thumb-on-finger and knuckle must be set up before the finger lands, so they add preparation time in the air. Two fingers and hard press engage just after touch down. Long press has to wait out its 500 ms timer, and people then took another 238 ms to react to the feedback.

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-speed">Two fingers is fastest; long press is far slower</h3></div>
<p>Long press was more than twice as slow as the next slowest technique and more than five times slower than two fingers.</p>
{% include pp/bars.html chart=page.charts.mst %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-pose">Sitting or standing barely matters, except for two techniques</h3></div>
<p>Pose had no significant effect on mode-switch time. Errors only diverged when standing, where hard press and the non-preferred hand stood out. Two participants with small hands struggled to reach the button across the bezel with the hand holding the tablet.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">4.8–7.5%</span><span class="pp-l">combined errors sitting, no technique differed</span></div>
<div class="pp-stat is-bad"><span class="pp-v">13.5%</span><span class="pp-l">hard press, standing</span></div>
<div class="pp-stat is-bad"><span class="pp-v">10.8%</span><span class="pp-l">non-preferred hand, standing</span></div>
<div class="pp-stat"><span class="pp-v">3.3–7.1%</span><span class="pp-l">the other four, standing</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-accuracy">When accuracy matters, use thumb-on-finger; avoid pressure</h3></div>
<p>Thumb-on-finger missed targets least. Hard press was rated the least accurate technique and harder to learn than long press and two fingers; one participant said it almost felt like breaking the tablet. Hard press and knuckle were rated more tiring than the rest, although knuckle's error rate matched the best techniques.</p>
{% include pp/bars.html chart=page.charts.oot %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-pen">Touch is not pen</h3></div>
<p>With touch, the non-preferred hand was faster than pressure; with a pen, Li et al. found no significant difference. One likely reason: their participants rested a finger on a physical button, while ours had to target an on-screen one.</p>
{% include pp/bars.html chart=page.charts.pen %}
</div>
</div>

<details class="pp-more"><summary>See the paper's charts, split by sitting and standing</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/two-fingers-beat-a-long-press/fig4-mode-switch-time.png' | relative_url }}" alt="Grouped bar chart of mode-switch time by technique for sitting and standing. Long press is highest at over 1,100 ms in both poses, and two fingers is lowest at about 200 to 250 ms." loading="lazy"><figcaption>Mode-switch time by pose, with 95% confidence intervals.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/two-fingers-beat-a-long-press/fig5-error-rate.png' | relative_url }}" alt="Grouped bar chart of combined error rate by technique for sitting and standing. When standing, non-preferred hand is about 11 percent and hard press about 13.5 percent." loading="lazy"><figcaption>Combined error rate by pose. The sit and stand colors are swapped relative to the left chart.</figcaption></figure>
</div>
</div></details>

## What to use

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Use on today's devices</p><ul><li><b>Two fingers</b> when speed matters more than precision.</li><li><b>A non-preferred hand button</b> when accuracy matters.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">With new sensors</p><ul><li><b>Thumb-on-finger</b>: fast, and the fewest missed targets.</li><li><b>Knuckle</b>: accurate, but people found it tiring.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Long press</b>: over a second per switch.</li><li><b>Hard press</b>: rated least accurate, and among the most tiring.</li></ul></div>
</div>

<div class="pp-note"><p><b>Ways to improve them.</b> Show a cursor between two fingers before they touch (with pre-touch sensing), let the mode engage shortly after touch down to cut mode-in errors, and combine techniques, such as two fingers or knuckle with the non-preferred hand, to support several modes.</p></div>

## Limitations

<div class="pp-note"><p>Like Li et al., we used a synthetic, linear task with a single mode switched at a high, regular rate. That allows fine-grained timing, but the results should be checked in realistic tasks and with more than two modes. Knuckle, hard press and thumb-on-finger needed extra worn sensors, and other sensing could change their results. The non-preferred hand button had a fixed size and position, and the 500 ms long-press duration was not tuned.</p></div>

## Study blueprint

How we designed, ran and analysed the study, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/two-fingers-beat-a-long-press.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Hemant Bhaskar Surale at hemant.surale [at] gmail.com. We later ran the same kind of study with bare hands in VR: <a href="{{ '/blog/2019/switching-modes-with-bare-hands-in-vr/' | relative_url }}">switching modes with bare hands in VR</a>.</p>

<p class="caption">Figures from the paper © 2017 ACM, reproduced by the authors.</p>
