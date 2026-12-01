---
layout: post
title: Who moves the real block?
date: 2018-04-21 10:00:00-0400
description: A conformity spectrum for XR, and what goes out of sync when collaborators share objects that are physical for some and virtual for others.
tags: xr collaboration ar vr
categories: papers
thumbnail: /assets/img/publication_preview/CHI18.png
related_posts: false
paper_post: true
paper:
  kind: Workshop paper
  venue: CHI '18 workshop
  authors: Jeremy Hartmann, Hemant Bhaskar Surale, Aakar Gupta, Daniel Vogel
  affiliation: University of Waterloo (the first two authors contributed equally)
  venue_full: Workshop paper at CHI 2018, Montreal, QC, Canada. arXiv:2004.05235
  links:
    - { label: PDF, url: /assets/pdf/Conformity.pdf, local: true }
    - { label: arXiv, url: "https://arxiv.org/abs/2004.05235" }
    - { label: All publications, url: "/publications/#hartmann2020using", local: true }
tldr: We add a second axis to XR, conformity, for how closely virtual content adheres to the physical world around the user. Through it, remote collaboration breaks in a predictable place, when one person moves a block that is real for the other.
glance:
  - { value: "4", label: "usage contexts, from a tablet to fully virtual VR" }
  - { value: "4", label: "block states: owned, shared, unowned, orphaned" }
  - { value: "6", label: "pairings of contexts analysed" }
  - { value: "2", label: "lenses: awareness and synchronization" }
abstract: >-
  The concept of a conformity spectrum is introduced to describe the degree to which virtualization adheres to real world physical characteristics surrounding the user. This is then used to examine interaction challenges when collaborating across different levels of virtuality and conformity.
jump:
  - { id: the-idea, label: The idea }
  - { id: four-block-states, label: Block states }
  - { id: what-we-propose, label: What we propose }
  - { id: open-questions, label: Open questions }
  - { id: limitations, label: Limitations }
  - { id: cite-this-paper, label: Cite }
cite:
  text: >-
    Jeremy Hartmann*, Hemant Bhaskar Surale*, Aakar Gupta, and Daniel Vogel. 2020. Using Conformity to Probe Interaction Challenges in XR Collaboration. Workshop paper, CHI 2018, April 21 to 26, 2018, Montreal, QC, Canada. arXiv:2004.05235. <a href="https://arxiv.org/abs/2004.05235">https://arxiv.org/abs/2004.05235</a> (*equal contribution)
  bibtex: |
    @misc{hartmann2020using,
      title         = {Using Conformity to Probe Interaction Challenges in XR Collaboration},
      author        = {Hartmann, Jeremy and Surale, Hemant Bhaskar and Gupta, Aakar and Vogel, Daniel},
      year          = {2020},
      eprint        = {2004.05235},
      archivePrefix = {arXiv},
      primaryClass  = {cs.HC},
      url           = {https://arxiv.org/abs/2004.05235},
      note          = {Workshop paper, CHI 2018, Montreal, QC, Canada. The first two authors contributed equally}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 540px; height: auto; }
  .qp-fig svg.qp-plane { flex: 1 1 220px; max-width: 320px; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-cell { fill: none; stroke: var(--global-text-color-light); stroke-width: 1; opacity: 0.6; }
  .qp-fig .qp-real { fill: var(--global-text-color-light); fill-opacity: 0.35; stroke: var(--global-text-color); stroke-width: 1.5; }
  .qp-fig .qp-virtual { fill: var(--global-theme-color); fill-opacity: 0.2; stroke: var(--global-theme-color); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .qp-fig .qp-table { stroke: var(--global-text-color); stroke-width: 2; }
  .qp-fig .qp-desync { stroke: #e07b39; stroke-width: 2; stroke-dasharray: 5 4; }
  .qp-fig .qp-resync { stroke: #2e9e6a; stroke-width: 2; }
  .qp-fig .t-desync { fill: #e07b39; }
  .qp-fig .t-resync { fill: #2e9e6a; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## The idea

<p class="pp-lede">When two people work on the same physical task across XR, a block can be a real object for one of them and a virtual one for the other. Moving it is then not symmetric: only the person who has the real block can actually move it.</p>

{% include demos/who-moves-the-real-block.html %}

Each collaborator is in one of four usage contexts with four blocks on a table: A uses a tablet with real blocks nearby, B is in see-through AR, C is in VR that conforms to the real table and two real blocks, and D is in VR where everything is virtual. This four-page workshop paper reasons through the six pairings; it reports no study.

<details class="pp-more"><summary>See the conformity spectrum and the four contexts (Figures 1 to 3)</summary><div class="pp-more-body">
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/who-moves-the-real-block/fig1-3-spectrum-and-contexts.png' | relative_url }}" alt="A chart with reality-virtuality on the horizontal axis and conformity from none to full on the vertical axis, with four areas A, B, C, D. Beside it, four sketches of a person at a table with four blocks: B in AR and C in VR with two real and two virtual blocks, A using a tablet with real blocks on the table, and D in VR where the table and blocks are all virtual." loading="lazy"><figcaption>The conformity spectrum and the four usage contexts plotted on it: A (tablet, no conformity), B (AR, high conformity), C (VR aligned with the real table and blocks, high conformity), D (VR, no conformity). The sketches sit in the same positions as on the chart.</figcaption></figure>
</div>
</div></details>

## Four block states

From one collaborator's view, each block is in one of four states, depending on who has a real block in its place. Only the person with the real block can make the move real.

<div class="qp-fig">
<svg viewBox="0 0 440 290" role="img" aria-label="A two by two grid of block states from one collaborator's view. Shared: the block is physical for me and for them. Owned: physical for me, virtual for them. Unowned: virtual for me, physical for them. Orphaned: virtual for both. Solid squares are physical blocks and dashed squares are virtual blocks.">
  <text class="qp-bold" x="12" y="22">Four block states, from one collaborator's view</text>
  <text class="qp-small qp-muted" x="217" y="52" text-anchor="middle">real for them</text>
  <text class="qp-small qp-muted" x="363" y="52" text-anchor="middle">virtual for them</text>
  <text x="12" y="111">real for me</text>
  <text x="12" y="207">virtual for me</text>
  <rect class="qp-cell" x="148" y="62" width="138" height="90" rx="8"/>
  <text class="qp-bold" x="217" y="86" text-anchor="middle">Shared</text>
  <rect class="qp-real" x="179" y="98" width="26" height="26" rx="2"/>
  <rect class="qp-real" x="229" y="98" width="26" height="26" rx="2"/>
  <text class="qp-small qp-muted" x="192" y="142" text-anchor="middle">me</text>
  <text class="qp-small qp-muted" x="242" y="142" text-anchor="middle">them</text>
  <rect class="qp-cell" x="294" y="62" width="138" height="90" rx="8"/>
  <text class="qp-bold" x="363" y="86" text-anchor="middle">Owned</text>
  <rect class="qp-real" x="325" y="98" width="26" height="26" rx="2"/>
  <rect class="qp-virtual" x="375" y="98" width="26" height="26" rx="2"/>
  <text class="qp-small qp-muted" x="338" y="142" text-anchor="middle">me</text>
  <text class="qp-small qp-muted" x="388" y="142" text-anchor="middle">them</text>
  <rect class="qp-cell" x="148" y="158" width="138" height="90" rx="8"/>
  <text class="qp-bold" x="217" y="182" text-anchor="middle">Unowned</text>
  <rect class="qp-virtual" x="179" y="194" width="26" height="26" rx="2"/>
  <rect class="qp-real" x="229" y="194" width="26" height="26" rx="2"/>
  <text class="qp-small qp-muted" x="192" y="238" text-anchor="middle">me</text>
  <text class="qp-small qp-muted" x="242" y="238" text-anchor="middle">them</text>
  <rect class="qp-cell" x="294" y="158" width="138" height="90" rx="8"/>
  <text class="qp-bold" x="363" y="182" text-anchor="middle">Orphaned</text>
  <rect class="qp-virtual" x="325" y="194" width="26" height="26" rx="2"/>
  <rect class="qp-virtual" x="375" y="194" width="26" height="26" rx="2"/>
  <text class="qp-small qp-muted" x="338" y="238" text-anchor="middle">me</text>
  <text class="qp-small qp-muted" x="388" y="238" text-anchor="middle">them</text>
  <rect class="qp-real" x="148" y="264" width="14" height="14" rx="2"/>
  <text class="qp-small" x="170" y="276">physical block</text>
  <rect class="qp-virtual" x="294" y="264" width="14" height="14" rx="2"/>
  <text class="qp-small" x="316" y="276">virtual block</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 296" role="img" aria-label="Scenario 1 from B's side. Step 1: B's real block and its virtual counterpart match. Step 2: A moves the block on a tablet, so the virtual block moves away and B's real block is out of sync. Step 3: B moves the real block by hand to the new position, and the two match again.">
  <text class="qp-bold" x="12" y="22">When A moves B's real block</text>
  <text x="12" y="50">1. In sync</text>
  <line class="qp-table" x1="24" y1="96" x2="256" y2="96"/>
  <rect class="qp-real" x="60" y="68" width="28" height="28" rx="2"/>
  <rect class="qp-virtual" x="60" y="68" width="28" height="28" rx="2"/>
  <text class="qp-small qp-muted" x="104" y="88">real and virtual match</text>
  <text x="12" y="130">2. A moves it on a tablet</text>
  <line class="qp-table" x1="24" y1="176" x2="256" y2="176"/>
  <rect class="qp-real" x="60" y="148" width="28" height="28" rx="2"/>
  <rect class="qp-virtual" x="180" y="148" width="28" height="28" rx="2"/>
  <line class="qp-desync" x1="96" y1="162" x2="170" y2="162"/>
  <polyline class="qp-desync" points="164,156 171,162 164,168"/>
  <text class="qp-small t-desync" x="134" y="194" text-anchor="middle">B is out of sync</text>
  <text x="12" y="222">3. B moves the real block</text>
  <line class="qp-table" x1="24" y1="268" x2="256" y2="268"/>
  <rect class="qp-real" x="180" y="240" width="28" height="28" rx="2"/>
  <rect class="qp-virtual" x="180" y="240" width="28" height="28" rx="2"/>
  <line class="qp-resync" x1="66" y1="254" x2="170" y2="254"/>
  <polyline class="qp-resync" points="164,248 171,254 164,260"/>
  <text class="qp-small t-resync" x="134" y="286" text-anchor="middle">in sync again</text>
</svg>
</div>
<div class="caption">Left: the four states. Right: in Scenario 1, A (on a tablet) moves a block that is real for B (in AR). The shared virtual block moves, but B's real block stays put until B moves it by hand.</div>

## What we propose

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-axis">Conformity is a second axis for XR</h3></div>
<p>Milgram et al.'s reality-virtuality continuum says how virtual an environment is. Conformity, orthogonal to it, says how closely what the user interacts with adheres to their physical surroundings, here in time, space and geometry. A virtual world mapped onto the real objects in the same space is a virtual-conforming reality. The corners of the space:</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">Computers</span><span class="pp-l">real, no conformity: no link to the physical surroundings</span></div>
<div class="pp-stat"><span class="pp-v">Perfect SAR</span><span class="pp-l">real, full conformity: every digital interaction maps to physical geometry</span></div>
<div class="pp-stat"><span class="pp-v">Conforming VR</span><span class="pp-l">fully virtual, perfectly matching the real room</span></div>
<div class="pp-stat"><span class="pp-v">Current VR</span><span class="pp-l">fully virtual, no conformity at all</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-task">One shared task, judged by awareness and synchronization</h3></div>
<p>Two remote users coordinate four blocks into a final configuration, and either can move any block. The task stands in for collaborations around a physical artifact, such as assembling a bed, repairing a kitchen sink or getting a 3D printer working. We hypothesize that the collaborative experience is a function of the relative conformity of the two contexts and the objects in them.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">Awareness</span><span class="pp-l">of each other's actions, to communicate moves and avoid grabbing the same block</span></div>
<div class="pp-stat"><span class="pp-v">Synchronization</span><span class="pp-l">of the shared task state across both collaborators</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-states">Trouble comes only from owned and shared blocks</h3></div>
<p>Our Table 1 rates both lenses for each context and block state. Orphaned and unowned blocks are fine everywhere. Owned and shared blocks exist only in the high-conformity contexts, and there synchronization is poor.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">Good</span><span class="pp-l">awareness and sync for orphaned and unowned blocks, in all four contexts</span></div>
<div class="pp-stat is-bad"><span class="pp-v">Partial, poor</span><span class="pp-l">B (AR), owned and shared blocks: awareness, then sync</span></div>
<div class="pp-stat is-bad"><span class="pp-v">Good, poor</span><span class="pp-l">C (conforming VR), owned and shared blocks: awareness, then sync</span></div>
<div class="pp-stat"><span class="pp-v">Not applicable</span><span class="pp-l">A and D have no owned or shared blocks</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-agency">Agency over real blocks stays with whoever has them</h3></div>
<p>When a low-conformity partner moves a block that is real for the other person, the move is closer to a suggestion: the person with the real block decides whether to apply it. Low conformity on both sides makes the virtual collaboration trivial, but only postpones the real work: each person arranges their real blocks afterwards.</p>
</div>
</div>

<details class="pp-more"><summary>All six scenarios, one line each</summary><div class="pp-more-body">
<ul>
<li><b>A and B (tablet and AR).</b> If A moves a block that is real for B, B's real block and its moved virtual version diverge. B needs the displacement shown clearly (for example by colour change or ghosting) and a prompt to move the real block. A re-syncs A's own real blocks at the end.</li>
<li><b>A and C (tablet and conforming VR).</b> C stays aware, since the moved block is now visibly virtual, but may not know it no longer conforms until trying to manipulate it. Visual cues need to show that a block has moved.</li>
<li><b>C and D, B and D (high conformity with fully virtual VR).</b> When D moves a block, the shared virtual space updates, but the partner's real blocks fall out of sync. Agency over the real blocks stays with the partner.</li>
<li><b>B and C (AR and conforming VR).</b> Moving an owned block keeps the shared state in sync; moving a shared or unowned block desynchronizes the other person. One option is to let each collaborator move only owned blocks.</li>
<li><b>A and D (no conformity on either side).</b> Awareness and synchronization in the shared virtual space are trivial, but once both agree on the result, each leaves the interaction and arranges their real blocks separately.</li>
</ul>
</div></details>

## Open questions

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Mitigations we suggest</p><ul><li>Show a displaced block clearly, for example by colour change or ghosting.</li><li>Prompt the person with the real block to move it to the new position.</li><li>Or let each collaborator move only their owned blocks.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Next steps</p><ul><li>Analyse other tasks, with different constraints, in the same way.</li><li>Usability experiments on remote and co-located collaboration at different levels of conformity.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Still open</p><ul><li>How conformity to texture, mass, sound or smell would change the analysis.</li><li>How best to show that a block no longer conforms, and who may move which blocks.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>This is a four-page workshop paper. It proposes a vocabulary and reasons through one abstract task with two collaborators and four blocks; there is no implementation or user study yet. It covers conformity to time, space and geometry only, and the awareness and synchronization ratings in Table 1 come from our analysis, not from measurements.</p></div>

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Jeremy Hartmann at j3hartma [at] uwaterloo.ca or Hemant Bhaskar Surale at hemant.surale [at] gmail.com.</p>

<p class="caption">Figures from the paper are reproduced under its CC BY 4.0 license.</p>
