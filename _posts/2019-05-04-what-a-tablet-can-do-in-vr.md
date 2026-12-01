---
layout: post
title: What a tablet can do in VR
date: 2019-05-04 10:00:00-0400
description: A 3D-tracked multi-touch tablet plus bare-hand gestures in VR, an eleven-dimension design space, and a 3D modeling vocabulary built from it.
tags: vr tablet touch 3d-modeling
categories: papers
thumbnail: /assets/img/publication_preview/CHI19_tabletinvr.jpg
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: CHI '19
  authors: Hemant Bhaskar Surale, Aakar Gupta, Mark Hancock, Daniel Vogel
  affiliation: Cheriton School of Computer Science, University of Waterloo; University of Waterloo
  venue_full: ACM CHI Conference on Human Factors in Computing Systems, Glasgow, Scotland, UK
  links:
    - { label: PDF, url: /assets/pdf/Tabletinvr.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3290605.3300243" }
    - { label: All publications, url: "/publications/#surale2019tabletinvr", local: true }
tldr: A 3D-tracked multi-touch tablet plus bare-hand gestures can carry a whole 3D modeling vocabulary in VR. All six experienced modelers rebuilt a target model with our prototype, though most found navigation and multi-selection hard.
glance:
  - { value: "10", label: "people acted out 3D modeling with a tablet" }
  - { value: "7", label: "observations from that formative study" }
  - { value: "11", label: "design dimensions for a tablet in VR" }
  - { value: "6 of 6", label: "modelers rebuilt the target model in VR" }
abstract: >-
  Complex virtual reality (VR) tasks, like 3D solid modelling, are challenging with standard input controllers. We propose exploiting the affordances and input capabilities when using a 3D-tracked multi-touch tablet in an immersive VR environment. Observations gained during semi-structured interviews with general users, and those experienced with 3D software, are used to define a set of design dimensions and guidelines. These are used to develop a vocabulary of interaction techniques to demonstrate how a tablet's precise touch input capability, physical shape, metaphorical associations, and natural compatibility with barehand mid-air input can be used in VR. For example, transforming objects with touch input, "cutting" objects by using the tablet as a physical "knife", navigating in 3D by using the tablet as a viewport, and triggering commands by interleaving bare-hand input around the tablet. Key aspects of the vocabulary are evaluated with users, with results validating the approach.
jump:
  - { id: see-it-work, label: The system }
  - { id: one-tablet-three-kinds-of-input, label: Three inputs }
  - { id: where-the-design-came-from, label: Design space }
  - { id: what-we-found, label: Findings }
  - { id: what-this-means, label: What this means }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
cite:
  text: >-
    Hemant Bhaskar Surale, Aakar Gupta, Mark Hancock, and Daniel Vogel. 2019. TabletInVR: Exploring the Design Space for Using a Multi-Touch Tablet in Virtual Reality. In <em>Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems (CHI '19)</em>, Glasgow, Scotland, UK. ACM, 13 pages. <a href="https://doi.org/10.1145/3290605.3300243">https://doi.org/10.1145/3290605.3300243</a>
  bibtex: |
    @inproceedings{surale2019tabletinvr,
      title     = {TabletInVR: Exploring the Design Space for Using a Multi-Touch Tablet in Virtual Reality},
      author    = {Surale, Hemant Bhaskar and Gupta, Aakar and Hancock, Mark and Vogel, Daniel},
      booktitle = {Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems},
      series    = {CHI '19},
      location  = {Glasgow, Scotland, UK},
      pages     = {1--13},
      year      = {2019},
      publisher = {ACM},
      doi       = {10.1145/3290605.3300243}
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
  .qp-fig .qp-tab { stroke: var(--global-text-color); stroke-width: 2; fill: none; stroke-linejoin: round; }
  .qp-fig .qp-cube { stroke: var(--global-text-color); stroke-width: 1.2; fill: none; }
  .qp-fig .qp-ray { stroke: #e07b39; stroke-width: 2; }
  .qp-fig .qp-dashed { stroke-dasharray: 5 4; }
  .qp-fig .qp-arrow { stroke: #e07b39; stroke-width: 2.5; }
  .qp-fig .qp-finger { stroke: #2e9e6a; stroke-width: 8; }
  .qp-fig .qp-palm { fill: #2e9e6a; }
  .qp-fig .qp-sep { stroke: var(--global-text-color-light); stroke-width: 1; opacity: 0.4; }
  .qp-fig .t-touch { fill: var(--global-theme-color); }
  .qp-fig .t-pose { fill: #e07b39; }
  .qp-fig .t-hand { fill: #2e9e6a; }
  .tv-dims { margin: 0 0 1rem; padding-left: 1.1rem; font-size: 0.9rem; }
  .tv-dims li + li { margin-top: 0.25rem; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">VR input is hard to make precise: there is little tactile feedback, and drawing in mid-air is inaccurate. We tracked a multi-touch tablet in 3D, paired it with bare-hand gestures, and built a 3D modeling vocabulary on top to see how far the combination goes.</p>

{% include demos/what-a-tablet-can-do-in-vr.html %}

The prototype ran in Unity with an HTC Vive and a LEAP Motion on the headset for hand tracking. A 9.7" Samsung Galaxy Tab S3 carried an HTC Lighthouse tracker on a light aluminum bar, and its touch events streamed to the server over WiFi. Six experienced 3D modelers used it for about 90 minutes each.

<details class="pp-more"><summary>The rest of the vocabulary, and the paper's drawings</summary><div class="pp-more-body">
<p>The tracker extends about 4.5 cm beyond one corner, so the tablet can be held in portrait or landscape, in one or two hands, and flipped over. To ask for help, hold the tablet up to your chin with both hands and speak; a help video plays in front of you while you hold the pose. To open a system menu, hold the tablet in your dominant hand. Navigation uses two points, the middle of the five-finger touch and the first contact.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/what-a-tablet-can-do-in-vr/fig2-selection.png' | relative_url }}" alt="Three line drawings of selecting a virtual cube: (a) a ray from the back of a hand-held tablet points at a distant cube while a finger taps the screen; (b) the tablet's corner pierces a nearby cube while the other hand pinches; (c) a hand taps the face of a large cube." loading="lazy"><figcaption>Selecting: (a) ray and tap, (b) corner pierce and pinch, (c) tap the face.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/what-a-tablet-can-do-in-vr/fig4-delete-scale-translate.png' | relative_url }}" alt="Three line drawings: (a) a hand swipes in over the surface of a tablet to delete an object; (b) a two-finger pinch on the tablet scales a cube; (c) a two-finger drag on the tablet translates an object." loading="lazy"><figcaption>(a) Swipe in to delete, (b) scale with two fingers, (c) translate with a two-finger drag.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/what-a-tablet-can-do-in-vr/fig6-slice-navigate-help.png' | relative_url }}" alt="Three line drawings: (a) one hand holds the tablet through a cube while the other hand pinches to slice it; (b) five fingertips touch the tablet to navigate; (c) a person holds the tablet with both hands just under their chin and speaks into it." loading="lazy"><figcaption>(a) Slice with the tablet, (b) five fingers to navigate, (c) speak to the tablet for help.</figcaption></figure>
</div>
</div></details>

## One tablet, three kinds of input

A tablet's touchscreen is precise and gives you a surface to press on. Once the tablet is tracked and rendered in VR, its position and orientation become input too, and the hands holding it can still gesture in mid-air. Every interaction in the vocabulary combines one or more of these three channels.

<div class="qp-fig">
<svg viewBox="0 0 440 335" role="img" aria-label="Three input channels in TabletInVR. Touch on the screen: tap to create or select where the ray points, two fingers to rotate, scale, translate, or extrude, five fingers to navigate, and a keyboard to annotate. Tablet pose tracked in 3D: a ray from the back and a viewport on the screen, a corner that pierces objects, a plane that slices them, and an orientation that picks the axis or face. Bare hands in mid-air: pinch to create or trigger a slice, swipe in over the screen to delete, and a knuckle posture to select several objects.">
  <rect class="qp-tab" x="20" y="44" width="64" height="46" rx="6"/>
  <circle class="t-touch" cx="44" cy="64" r="4.5"/>
  <circle class="t-touch" cx="60" cy="72" r="4.5"/>
  <text class="qp-bold t-touch" x="104" y="48">Touch on the screen</text>
  <text class="qp-small" x="104" y="68">tap: create or select where the ray points</text>
  <text class="qp-small" x="104" y="86">two fingers: rotate, scale, translate, extrude</text>
  <text class="qp-small" x="104" y="104">five fingers: navigate; keyboard: annotate</text>
  <line class="qp-sep" x1="12" y1="122" x2="428" y2="122"/>
  <polygon class="qp-tab" points="20,196 52,160 80,174 48,210"/>
  <line class="qp-ray qp-dashed" x1="50" y1="185" x2="82" y2="148"/>
  <rect class="qp-cube" x="80" y="134" width="12" height="12"/>
  <circle class="t-pose" cx="52" cy="160" r="3.5"/>
  <text class="qp-bold t-pose" x="104" y="148">Tablet pose, tracked in 3D</text>
  <text class="qp-small" x="104" y="168">ray from the back, viewport on the screen</text>
  <text class="qp-small" x="104" y="186">corner pierces objects, the plane slices them</text>
  <text class="qp-small" x="104" y="204">orientation picks the axis or the face</text>
  <line class="qp-sep" x1="12" y1="222" x2="428" y2="222"/>
  <line class="qp-finger" x1="34" y1="276" x2="34" y2="256"/>
  <line class="qp-finger" x1="44" y1="274" x2="44" y2="248"/>
  <line class="qp-finger" x1="54" y1="274" x2="54" y2="250"/>
  <line class="qp-finger" x1="63" y1="278" x2="63" y2="260"/>
  <line class="qp-finger" x1="30" y1="296" x2="17" y2="280"/>
  <rect class="qp-palm" x="27" y="272" width="41" height="36" rx="10"/>
  <text class="qp-bold t-hand" x="104" y="248">Bare hands in mid-air</text>
  <text class="qp-small" x="104" y="268">pinch: create in mid-air, trigger a slice</text>
  <text class="qp-small" x="104" y="286">swipe in over the screen: delete</text>
  <text class="qp-small" x="104" y="304">knuckle posture: select several objects</text>
  <text class="qp-small qp-muted" x="220" y="328" text-anchor="middle">each interaction combines one or more of these</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 335" role="img" aria-label="Tablet orientation picks the transform axis. A tablet facing up selects the x-axis, a tablet held portrait and vertical selects the y-axis, and a tablet held landscape selects the z-axis. A two-finger touch then rotates, scales, or moves the object along that axis.">
  <text class="qp-small qp-muted" x="20" y="26">orientation picks the axis</text>
  <polygon class="qp-tab" points="22,92 78,70 128,90 72,112"/>
  <circle class="t-touch" cx="66" cy="88" r="4"/>
  <circle class="t-touch" cx="84" cy="94" r="4"/>
  <text class="qp-small" x="148" y="84">facing up</text>
  <line class="qp-arrow" x1="150" y1="100" x2="182" y2="100"/>
  <polyline class="qp-arrow" points="176,95 182,100 176,105"/>
  <text class="qp-small t-pose" x="190" y="104">x-axis</text>
  <rect class="qp-tab" x="54" y="132" width="44" height="70" rx="6"/>
  <circle class="t-touch" cx="70" cy="160" r="4"/>
  <circle class="t-touch" cx="82" cy="172" r="4"/>
  <text class="qp-small" x="148" y="156">portrait, vertical</text>
  <line class="qp-arrow" x1="158" y1="196" x2="158" y2="170"/>
  <polyline class="qp-arrow" points="153,176 158,170 163,176"/>
  <text class="qp-small t-pose" x="170" y="190">y-axis</text>
  <rect class="qp-tab" x="42" y="226" width="68" height="44" rx="6"/>
  <circle class="t-touch" cx="68" cy="246" r="4"/>
  <circle class="t-touch" cx="84" cy="252" r="4"/>
  <text class="qp-small" x="148" y="244">landscape left</text>
  <line class="qp-arrow" x1="180" y1="256" x2="158" y2="276"/>
  <polyline class="qp-arrow" points="160.5,268.3 158,276 165.9,274.3"/>
  <text class="qp-small t-pose" x="188" y="276">z-axis</text>
  <text class="qp-small" x="20" y="306">two-finger touch then rotates, scales,</text>
  <text class="qp-small" x="20" y="324">or moves the object along it</text>
</svg>
</div>
<div class="caption">Left: the three input channels. Right: for transforms, the tablet's orientation fixes the axis and a two-finger touch does the precise part.</div>

Pairing the channels lets each do what it is good at. Coarse actions, like grabbing a nearby object, happen in mid-air; fine control, like rotating it by a few degrees, happens on the touchscreen; distant objects are reached with the tablet's ray instead of walking over to them.

## Where the design came from

Ten people (7 men, 3 women, ages 22 to 26), including architecture and mechanical engineering students who use tools like Revit, Fusion360, SketchUp and SolidWorks, held a switched-off tablet among cardboard cubes, some within reach and some beyond. They acted out creating, selecting, transforming, modifying and annotating objects while thinking aloud, and we grouped the notes by affinity diagramming into seven observations:

1. **Coarse in mid-air, fine on the tablet.** "I'd grab an object and then use the tablet to rotate it." (P3)
2. **Reach for near objects, point at far ones,** for example through a bird's-eye view on the tablet or a raycast.
3. **Tablet as interface:** most tasks started with a tap on a menu button on the tablet.
4. **Tablet as tool:** a few used it to define a slicing plane, or sliced through an object like a knife, as in the game Fruit Ninja.
5. **Mid-air for discrete actions, touch for continuous ones,** such as pinch-to-zoom on the tablet to scale an object.
6. **No occlusion:** "[...] and my hands will not even occlude the object." (P1)
7. **Sitting:** all but one participant preferred to sit, and that one sat throughout anyway.

From these observations and prior work we defined eleven design dimensions, each a question a designer answers when assigning roles to the tablet and the hands. The demo above lists the dimensions behind each interaction.

<details class="pp-more"><summary>All eleven design dimensions</summary><div class="pp-more-body">
<ul class="tv-dims">
<li><b>D1. Tablet vs. mid-air properties:</b> which tasks need high precision, tactile feedback or a familiar UI (table below).</li>
<li><b>D2. Non-dominant vs. dominant hand:</b> which hand holds the tablet and which acts.</li>
<li><b>D3. Sit vs. stand:</b> which tasks suit which posture.</li>
<li><b>D4. Attention to device vs. scene:</b> where the user should be looking.</li>
<li><b>D5. Unimodal vs. multimodal:</b> touch only, or touch combined with tablet orientation or mid-air gestures.</li>
<li><b>D6. Unimanual vs. bimanual:</b> one hand or two.</li>
<li><b>D7. Environment reality vs. virtuality:</b> the tablet as a viewport into the virtual world, or a portal back to reality.</li>
<li><b>D8. Interleaved vs. simultaneous:</b> touch and mid-air input one after the other, or together.</li>
<li><b>D9. Discrete vs. continuous input:</b> taps and gestures, or continuous manipulation.</li>
<li><b>D10. Direct vs. indirect:</b> acting on the object itself, or through the tablet.</li>
<li><b>D11. Physical vs. non-physical:</b> whether interactions follow real-world physics; the tablet can pierce an object to select it.</li>
</ul>
<table>
<thead><tr><th>Property</th><th>Tablet touchscreen</th><th>Mid-air tablet</th><th>Mid-air hand</th></tr></thead>
<tbody>
<tr><td>Precision</td><td>High</td><td>Low</td><td>Low</td></tr>
<tr><td>Input space</td><td>2D (3DOF)</td><td>3D (6DOF)</td><td>3D (high DOF)</td></tr>
<tr><td>Tactile feedback</td><td>Yes</td><td>No</td><td>No</td></tr>
<tr><td>UI</td><td>Familiar (WIMP)</td><td>No (tilt)</td><td>No (gesture)</td></tr>
<tr><td>Midas touch</td><td>No</td><td>Yes</td><td>Yes</td></tr>
</tbody>
</table>
<p class="caption">Properties of tablet and mid-air input in VR (D1). Table from the paper.</p>
</div></details>

## What we found

Six people (all men, ages 19 to 34) experienced with Fusion360, SolidWorks or other 3D modeling tools trained on the prototype, rebuilt a target model (a cube, extruded, with spheres, a rotated cylinder, scaled bricks and a fence of grass blocks), then built whatever they liked. They answered a questionnaire on each feature.

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-replicated">Everyone rebuilt the target model in time</h3></div>
<p>In free exploration they built a chair, an android, a tree, houses and a glass table. "Most of the features, gestures were very intuitive and easy to follow" (P5).</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">6 of 6</span><span class="pp-l">replicated the target model within the half-hour limit</span></div>
<div class="pp-stat"><span class="pp-v">0</span><span class="pp-l">reported discomfort</span></div>
<div class="pp-stat"><span class="pp-v">5 of 6</span><span class="pp-l">preferred to sit throughout</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-natural">Creating, deleting, selecting and extruding felt natural</h3></div>
<p>Creation, deletion and shape modification were intuitive, and most participants learned selection quickly. A few preferred the raycast to the corner pointer, which P1 found "weird". One participant (P2) sometimes created objects by accident while gripping the tablet.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">6 of 6</span><span class="pp-l">found orienting the tablet to pick a face for extrusion useful</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-harder">Doing several things at once was harder</h3></div>
<p>Rotating the wrist into a knuckle posture was tiresome. In transforms, the distance between the two fingers set the scale, so keeping it constant while rotating was difficult. P1 felt navigation's directions were backwards, and flipping the tablet made its back-side menu awkward.</p>
<div class="pp-pair">
<div class="pp-stat is-bad"><span class="pp-v">4 of 6</span><span class="pp-l">found knuckle multi-selection hard</span></div>
<div class="pp-stat is-bad"><span class="pp-v">5 of 6</span><span class="pp-l">found navigation hard</span></div>
<div class="pp-stat is-bad"><span class="pp-v">4 of 6</span><span class="pp-l">struggled with the menu on the back</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the target model and what participants built</summary><div class="pp-more-body">
<figure><img src="{{ '/assets/img/blog/what-a-tablet-can-do-in-vr/fig7-models.png' | relative_url }}" alt="Top row: a target model of a white box with spheres and a cylinder inside a green U-shaped fence, followed by six similar participant replications. Bottom row: freeform creations including a chair, a brick house with trees, an android made of cylinders and spheres, and a glass table." loading="lazy" style="width:100%;height:auto;border-radius:6px"><figcaption class="caption">(a) The target model, (b to g) the six replications, and (h to k) freeform creations.</figcaption></figure>
</div></details>

## What this means

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Do</p><ul><li><b>Split the work:</b> fine, continuous control on the touchscreen; coarse or discrete actions in mid-air.</li><li><b>Point at far objects</b> with the tablet's ray, and reach or pierce near ones.</li><li><b>Let orientation pick the axis or face,</b> leaving the precise part to touch.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Fixes the design space suggests</p><ul><li>Ignore touches near the grip, or move the trigger to a mid-air pinch (D1).</li><li>Let a non-dominant touch switch between single and multiple selection (D6).</li><li>Separate navigation's degrees of freedom, or tap a map to teleport (D4, D9).</li><li>Move the menu to the front of the tablet (D4, D6).</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Precise input through 3D tablet tracking,</b> like the back-side menu: touch on the front was far more reliable.</li><li><b>Coupling scale and rotation</b> in one two-finger gesture; explicit modes may help.</li><li><b>Mid-air gestures close to the tablet,</b> where infrared reflections confused the hand tracker.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>The prototype's tracking set some limits. LEAP hand tracking was not robust to infrared reflections near the tablet, so we used touch instead of in-air gestures close to it. The tablet's tracker sometimes glitched (though this did not hinder usability), and interacting through 3D tablet tracking was far less reliable than touch on the front. We implemented only a small subset of possible interactions, for one application (3D solid modeling), and evaluated them qualitatively with six participants, all men. A comparison of a more mature TabletInVR system against standard controllers is still needed.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/what-a-tablet-can-do-in-vr.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Hemant Bhaskar Surale at hemant.surale [at] gmail.com. The vocabulary mixes touch and mid-air mode switches, which we measured separately in <a href="{{ '/blog/2017/two-fingers-beat-a-long-press/' | relative_url }}">two fingers beat a long press</a> and <a href="{{ '/blog/2019/switching-modes-with-bare-hands-in-vr/' | relative_url }}">switching modes with bare hands in VR</a>; all three are chapters of Hemant's <a href="{{ '/blog/2020/what-a-mode-switch-costs/' | relative_url }}">PhD thesis</a>.</p>

<p class="caption">Figures from the paper © 2019 ACM, reproduced by the authors.</p>
