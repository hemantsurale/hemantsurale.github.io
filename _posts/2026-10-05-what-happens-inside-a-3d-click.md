---
layout: post
title: What happens inside a 3D click
date: 2026-10-05 10:00:00-0400
description: A VR selection takes about 0.17 seconds. We measured what the ray, eyes, head, and hand do in that window, and it changes how 3D pointing should be designed.
tags: vr pointing gaze
categories: papers
thumbnail: /assets/img/publication_preview/ICMI26_pointing.png
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: ICMI '26
  authors: Junhan Kong, Jacqui Fashimpaur, Michael J. Proulx, Hemant Bhaskar Surale, Jacob O. Wobbrock, Amy Karlson
  affiliation: University of Washington; Reality Labs Research, Meta
  venue_full: International Conference on Multimodal Interaction, Napoli, Italy
  links:
    - { label: PDF, url: /assets/pdf/Quantifying3DPointing.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3776574.3831138" }
    - { label: All publications, url: "/publications/#kong2026quantifying", local: true }
tldr: A VR click lasts about 0.17 seconds, and the ray, eyes and hand keep moving during it. The steadiest technique had the lowest throughput, and scoring clicks where ray and gaze agreed most raised hits from 91.8% to 93.6%.
glance:
  - { value: "36", label: "participants, five pointing techniques" }
  - { value: "0.17 s", label: "average click, about 12 sensor samples" }
  - { value: "8", label: "measures kept from 31 we explored" }
  - { value: "93.6%", label: "hits with the alignment-adjusted endpoint, up from 91.8%" }
abstract: >-
  Measures of target selection in virtual reality (VR) have focused mainly on overall performance, such as speed and accuracy. However, a selection is not atomic: numerous things happen during the short "click" when a target is selected. In this work, we formalize a set of measures that provide insight into what happens during this process. The measures characterize the pointer movement, user behaviors (gaze, head, hand and finger), and coordination between modalities. To validate the measures, we collected pointing data from 36 participants using five different 3D pointing techniques. Our results show that these measures effectively characterize pointing performance, task load, perceived exertion, ease of use/learning, comfort, and sense of agency. We found that tolerating less "stable" pointing and considering alignment between modalities both improve pointing performance. Our findings suggest that 3D pointing should prioritize speed, allow for more movements during selection, and consider coordination of different modalities.
jump:
  - { id: try-the-task, label: The task }
  - { id: eight-measures-from-one-click, label: The measures }
  - { id: what-we-found, label: Findings }
  - { id: design-implications, label: Implications }
  - { id: limitations, label: Limitations }
  - { id: study-blueprint, label: Study blueprint }
  - { id: cite-this-paper, label: Cite }
charts:
  tp:
    title: Throughput by technique (bits/s)
    max: 2.8
    note: Means over 36 participants. Throughput combines speed and accuracy. With one value per participant and technique the paper ran no test on it, but the order follows pointer movement during the click.
    bars:
      - { label: Controller, value: 2.49, tone: best }
      - { label: Gaze-Contr, value: 2.23 }
      - { label: Gaze-Pinch, value: 1.94 }
      - { label: Ring, value: 1.75 }
      - { label: Handray, value: 1.34, tone: worst }
cite:
  text: >-
    Junhan Kong, Jacqui Fashimpaur, Michael J. Proulx, Hemant Bhaskar Surale, Jacob O. Wobbrock, and Amy Karlson. 2026. Quantifying 3D Pointing: Characterizing What Happens During Pointing Selection in Virtual Reality. In <em>Proceedings of the 28th International Conference on Multimodal Interaction (ICMI '26)</em>, Napoli, Italy. ACM, 273–289. <a href="https://doi.org/10.1145/3776574.3831138">https://doi.org/10.1145/3776574.3831138</a>
  bibtex: |
    @inproceedings{kong2026quantifying,
      title     = {Quantifying 3D Pointing: Characterizing What Happens During Pointing Selection in Virtual Reality},
      author    = {Kong, Junhan and Fashimpaur, Jacqui and Proulx, Michael J. and Surale, Hemant Bhaskar and Wobbrock, Jacob O. and Karlson, Amy},
      booktitle = {Proceedings of the 28th International Conference on Multimodal Interaction},
      series    = {ICMI '26},
      location  = {Napoli, Italy},
      pages     = {273--289},
      year      = {2026},
      publisher = {ACM},
      doi       = {10.1145/3776574.3831138}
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
  .qp-fig .qp-pointer { stroke: var(--global-theme-color); stroke-width: 2.5; }
  .qp-fig .qp-gaze { stroke: #e07b39; stroke-width: 2.5; }
  .qp-fig .qp-head { stroke: #8e6fd1; stroke-width: 2.5; }
  .qp-fig .qp-hand { stroke: #2e9e6a; stroke-width: 2.5; }
  .qp-fig .qp-dashed { stroke-dasharray: 5 4; }
  .qp-fig .t-pointer { fill: var(--global-theme-color); }
  .qp-fig .t-gaze { fill: #e07b39; }
  .qp-fig .t-head { fill: #8e6fd1; }
  .qp-fig .t-hand { fill: #2e9e6a; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.7; }
  .qp-fig .qp-axis { stroke: var(--global-text-color-light); stroke-width: 1; }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; opacity: 0.6; }
  .qp-fig .qp-target { stroke: var(--global-text-color); stroke-width: 1.2; fill: none; stroke-dasharray: 5 4; opacity: 0.5; }
  .qp-fig .qp-link { stroke: var(--global-text-color-light); stroke-width: 1; opacity: 0.8; }
  .qp-fig .qp-ring { stroke: var(--global-text-color); stroke-width: 1.5; fill: none; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## Try the task

<p class="pp-lede">A VR selection is not a single instant: between press and release, the ray, the eyes, the head and the hand all keep moving. We recorded every sensor sample inside that window while 36 people selected targets with five pointing techniques.</p>

{% include demos/what-happens-inside-a-3d-click.html %}

Gray spheres, 5° or 10° wide, appeared one at a time at random positions within ±35° of the center of view, 2 m away, in a Meta Quest Pro. Each participant used all five techniques, with 5 practice and 40 test trials per technique and target size; 13,885 trials (98.4%) remained after removing outliers.

<details class="pp-more"><summary>See the five techniques and the apparatus</summary><div class="pp-more-body">
<p>The techniques cover different pointing modalities (controller, gaze, hand, finger) and selection triggers (button, pinch, thumb tap), from widely used controllers to a novel wearable. A Unity testbed recorded gaze, head and controller at 72 Hz and hand tracking at 60 Hz. The ring prototype (ElectroRing) combines a 9-axis IMU with electrodes that detect the thumb tap. After each block, participants rated task load (NASA-TLX), perceived exertion (Borg CR-10), ease of use, ease of learning, comfort and sense of agency.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/quantifying-3d-pointing/fig2-techniques.png' | relative_url }}" alt="Line drawings of the five pointing techniques: Controller, Gaze-Contr, Gaze-Pinch, Handray, and Ring, each with a dashed ray from the input to a spherical target." loading="lazy"><figcaption>Controller: point and press. Gaze-Contr: look, then press. Gaze-Pinch: look, then pinch. Handray: a ray from the palm, pinch to select. Ring: a ray from a ring, thumb tap to select.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/quantifying-3d-pointing/fig3-teaser.png' | relative_url }}" alt="Photos of a participant using each of the five pointing techniques, above screenshots of a gray target before selection and a yellow highlighted target during selection." loading="lazy"><figcaption>Posture while pointing (top), the target before selection (middle), and during selection (bottom).</figcaption></figure>
</div>
</div></details>

## Eight measures from one click

Speed and accuracy treat a selection as a single instant. Instead, we computed measures over the samples between selection start and selection end.

<div class="qp-fig">
<svg viewBox="0 0 440 335" role="img" aria-label="Timeline of one selection, from press to release. The pointer ray jitters, gaze holds with small jumps, the head stays nearly still, and the hand drifts. Each lane is labeled with the measure computed from it.">
  <line class="qp-guide" x1="100" y1="50" x2="100" y2="285"/>
  <line class="qp-guide" x1="420" y1="50" x2="420" y2="285"/>
  <text class="qp-small qp-muted" x="100" y="42" text-anchor="middle">press</text>
  <text class="qp-small qp-muted" x="420" y="42" text-anchor="end">release</text>
  <text class="qp-bold t-pointer" x="12" y="84">Pointer</text>
  <text class="qp-small t-pointer" x="106" y="62">direction variability, hit point variability</text>
  <path class="qp-pointer" d="M100,80 C106,75 112,84 120,79 S134,70 142,83 S158,88 170,76 S188,73 196,81 S214,93 226,79 S240,70 252,76 S268,87 280,82 S300,66 314,79 S330,90 342,80 S356,74 366,77 S384,92 396,80 S414,73 420,78"/>
  <text class="qp-bold t-gaze" x="12" y="144">Gaze</text>
  <text class="qp-small t-gaze" x="106" y="122">gaze direction range</text>
  <path class="qp-gaze" d="M100,141 L168,141 C174,141 176,132 182,132 L250,132 C256,132 258,137 264,137 L420,137"/>
  <text class="qp-bold t-head" x="12" y="204">Head</text>
  <text class="qp-small t-head" x="106" y="184">head direction range</text>
  <path class="qp-head" d="M100,200 C180,198 260,203 420,201"/>
  <text class="qp-bold t-hand" x="12" y="264">Hand</text>
  <text class="qp-small t-hand" x="106" y="244">palm position drift, index fingertip variability</text>
  <path class="qp-hand" d="M100,257 C170,257 230,263 300,265 S390,269 420,270"/>
  <line class="qp-axis" x1="100" y1="295" x2="420" y2="295"/>
  <g class="qp-axis">
    <line x1="100" y1="291" x2="100" y2="299"/><line x1="129" y1="292" x2="129" y2="298"/><line x1="158" y1="292" x2="158" y2="298"/><line x1="187" y1="292" x2="187" y2="298"/><line x1="216" y1="292" x2="216" y2="298"/><line x1="245" y1="292" x2="245" y2="298"/><line x1="275" y1="292" x2="275" y2="298"/><line x1="304" y1="292" x2="304" y2="298"/><line x1="333" y1="292" x2="333" y2="298"/><line x1="362" y1="292" x2="362" y2="298"/><line x1="391" y1="292" x2="391" y2="298"/><line x1="420" y1="291" x2="420" y2="299"/>
  </g>
  <text class="qp-small qp-muted" x="260" y="318" text-anchor="middle">about 0.17 s, about 12 sensor samples</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 335" role="img" aria-label="Task plane view. The pointer hit point and the gaze hit point each trace a short path near the target. Thin lines show the distance between them at each sample. A ring marks the sample where they are closest, the alignment-adjusted endpoint.">
  <rect class="qp-frame" x="20" y="40" width="240" height="230" rx="10"/>
  <text class="qp-small qp-muted" x="30" y="58">task plane</text>
  <circle class="qp-target" cx="140" cy="160" r="62"/>
  <line class="qp-link" x1="101" y1="145" x2="108" y2="185"/>
  <line class="qp-link" x1="113" y1="136" x2="118" y2="176"/>
  <line class="qp-link" x1="125" y1="146" x2="129" y2="167"/>
  <line class="qp-link" x1="150" y1="153" x2="153" y2="167"/>
  <line class="qp-link" x1="161" y1="145" x2="165" y2="177"/>
  <polyline class="qp-gaze qp-dashed" points="108,185 118,176 129,167 140,151 153,167 165,177"/>
  <polyline class="qp-pointer" points="101,145 113,136 125,146 138,144 150,153 161,145"/>
  <circle class="qp-ring" cx="139" cy="147" r="9"/>
  <line class="qp-link" x1="140" y1="86" x2="139" y2="137"/>
  <text class="qp-small" x="140" y="80" text-anchor="middle">alignment-adjusted endpoint</text>
  <line class="qp-pointer" x1="30" y1="292" x2="56" y2="292"/>
  <text class="qp-small" x="64" y="296">pointer hit point</text>
  <line class="qp-gaze qp-dashed" x1="30" y1="310" x2="56" y2="310"/>
  <text class="qp-small" x="64" y="314">gaze hit point</text>
  <line class="qp-link" x1="30" y1="328" x2="56" y2="328"/>
  <text class="qp-small" x="64" y="332">alignment distance (mean)</text>
</svg>
</div>
<div class="caption">Left: what each modality does during one selection, with the measure computed from it. Right: the alignment measures compare where the pointer and the eyes land on the task plane.</div>

From 31 candidate measures we kept the eight that correlated with performance and user ratings and were easiest to interpret:

- **Pointer:** how much the ray direction jitters (*pointer direction variability*) and how far the cursor wanders on the target plane (*hit point variability*).
- **Single modality:** how far the eyes and head turn (*gaze* and *head direction range*), how far the palm moves (*palm position drift*), and how much the index fingertip moves (*index fingertip variability*).
- **Alignment:** how far apart the pointer and gaze land on average (*mean alignment distance*), and where the pointer was when it agreed most with gaze (*alignment-adjusted endpoint*).

The measures need only the samples from inside the click, so they are cheap enough to compute at runtime.

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-steady">Steadier clicks hit more often</h3></div>
<p>Across trials, the less the ray direction changed during the click, the more likely the click was a hit (χ²(1) = 538.1, p &lt; .01). Controller was the most accurate technique, followed by Handray.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">89.5%</span><span class="pp-l">of 13,885 valid trials hit the target</span></div>
<div class="pp-stat is-bad"><span class="pp-v">1,458</span><span class="pp-l">trials missed (10.5%)</span></div>
<div class="pp-stat"><span class="pp-v">0.17 s</span><span class="pp-l">average click, SD 0.08 s</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-throughput">Yet the steadiest technique had the lowest throughput</h3></div>
<p>Handray moved least during the click but had the lowest throughput and the highest physical demand. Controller moved most, with the highest throughput and the lowest physical demand. Holding a ray still in mid-air takes effort, so speed mattered more than accuracy for overall performance.</p>
{% include pp/bars.html chart=page.charts.tp %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-ratings">Less movement went with worse ratings</h3></div>
<p>The pattern held beyond accuracy: clicks with less movement went with higher task load and exertion, and with lower ease of use, comfort and sense of agency.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">5 of 6</span><span class="pp-l">NASA-TLX scales linked to pointer movement (all but temporal demand)</span></div>
<div class="pp-stat"><span class="pp-v">3 of 4</span><span class="pp-l">other ratings linked to it: ease of use, comfort, agency</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-alignment">Eyes and hands work as a team</h3></div>
<p>For the three techniques that do not point with gaze (Controller, Handray, Ring), we rescored each click at the alignment-adjusted endpoint instead of the usual rule, which needs the ray on the target at both press and release. Modalities were also linked across the body: gaze range went with hand and finger exertion, and mean alignment distance with task load.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">91.8% → 93.6%</span><span class="pp-l">hit rate over 8,170 trials</span></div>
<div class="pp-stat is-good"><span class="pp-v">196</span><span class="pp-l">misses became hits</span></div>
<div class="pp-stat is-bad"><span class="pp-v">52</span><span class="pp-l">hits became misses</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the paper's accuracy and physical demand charts</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/quantifying-3d-pointing/fig6-accuracy.png' | relative_url }}" alt="Left: average accuracy per technique and target size, highest for Controller. Right: scatter plot of pointer direction variability against accuracy, with a downward trend line." loading="lazy"><figcaption>(a) Accuracy by technique and target size. (b) Blocks with more pointer movement during the click had lower accuracy.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/quantifying-3d-pointing/fig7-physical-demand.png' | relative_url }}" alt="Two interaction plots by technique: pointer direction variability is lowest for Handray, while physical demand is highest for Handray." loading="lazy"><figcaption>Pointer direction variability (left) and physical demand (right) move in opposite directions across techniques.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Do</p><ul><li><b>Tolerate less stable pointing.</b> Don't make people hold a ray still to select.</li><li><b>Favor movement speed</b> over pointing accuracy.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Consider</p><ul><li><b>Design for coordination.</b> Gaze, head and hands move together during a click; their alignment can rescue near misses.</li><li><b>Measure at runtime.</b> The measures need only the samples inside the click.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Trading latency for sensing accuracy.</b> Participants called Handray "laggy" and felt more in control when the pointer "actually followed the movement".</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>We tested spherical targets at a fixed 2 m distance on a vertical plane, in fully virtual environments only, using the Quest Pro's default eye and hand tracking. Handray was sampled at 60 Hz versus 72 Hz for the others, which may account for some of its differences. Extending the measures to AR, other target layouts, and real-world tasks is future work.</p></div>

## Study blueprint

How we designed, ran and analysed the study, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/what-happens-inside-a-3d-click.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Junhan Kong at junhank [at] uw.edu or Hemant Bhaskar Surale at hemant.surale [at] gmail.com.</p>

<p class="caption">Figures from the paper are reproduced under its CC BY 4.0 license.</p>
