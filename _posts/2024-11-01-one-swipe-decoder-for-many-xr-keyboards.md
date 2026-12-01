---
layout: post
title: One swipe decoder for many XR keyboards
date: 2024-11-01 10:00:00-0400
description: Gesture keyboards in AR and VR produce very different swipe data. Snapping swipes to coarse key regions let us pre-train one decoder that works across them without retraining.
tags: text-entry gesture-typing xr
categories: papers
thumbnail: /assets/img/publication_preview/Gesture2Text.jpg
related_posts: false
paper_post: true
paper:
  kind: Journal article
  venue: IEEE TVCG 2024 (ISMAR '24)
  authors: Junxiao Shen, Khadija Khaldi, Enmin Zhou, Hemant Bhaskar Surale, Amy Karlson
  affiliation: Reality Labs Research, Meta; University of Bristol
  venue_full: IEEE Transactions on Visualization and Computer Graphics (presented at IEEE ISMAR 2024)
  links:
    - { label: PDF, url: /assets/pdf/Gesture2Text.pdf, local: true }
    - { label: IEEE Xplore, url: "https://doi.org/10.1109/TVCG.2024.3456198" }
    - { label: All publications, url: "/publications/#shen2024Gesture2Text", local: true }
tldr: One decoder, pre-trained only on phone and synthetic swipes, reached 90.4% Top-4 word accuracy on four AR and VR keyboards it had never seen, 37.2 points above the SHARK² decoder in Top-1 accuracy.
glance:
  - { value: "90.4%", label: "Top-4 accuracy on four unseen XR keyboards" }
  - { value: "+37.2", label: "Top-1 points over SHARK², the usual XR decoder" }
  - { value: "4 MB", label: "model size after quantization" }
  - { value: "97 ms", label: "to decode a swipe on Quest 3" }
abstract: >-
  Text entry with word-gesture keyboards (WGK) is emerging as a popular method and becoming a key interaction for Extended Reality (XR). However, the diversity of interaction modes, keyboard sizes, and visual feedback in these environments introduces divergent word-gesture trajectory data patterns, thus leading to complexity in decoding trajectories into text. Template-matching decoding methods, such as SHARK<sup>2</sup> [32], are commonly used for these WGK systems because they are easy to implement and configure. However, these methods are susceptible to decoding inaccuracies for noisy trajectories. While conventional neural-network-based decoders (neural decoders) trained on word-gesture trajectory data have been proposed to improve accuracy, they have their own limitations: they require extensive data for training and deep-learning expertise for implementation. To address these challenges, we propose a novel solution that combines ease of implementation with high decoding accuracy: a generalizable neural decoder enabled by pre-training on large-scale coarsely discretized word-gesture trajectories. This approach produces a ready-to-use WGK decoder that is generalizable across mid-air and on-surface WGK systems in augmented reality (AR) and virtual reality (VR), which is evident by a robust average Top-4 accuracy of 90.4% on four diverse datasets. It significantly outperforms SHARK<sup>2</sup> with a 37.2% enhancement and surpasses the conventional neural decoder by 7.4%. Moreover, the <em>Pre-trained Neural Decoder</em>'s size is only 4 MB after quantization, without sacrificing accuracy, and it can operate in real-time, executing in just 97 milliseconds on Quest 3.
jump:
  - { id: see-it-work, label: See it work }
  - { id: how-the-decoder-works, label: How it works }
  - { id: what-we-found, label: Findings }
  - { id: what-this-means, label: What this means }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  adkc:
    title: Average distance from touch points to key centres
    max: 0.17
    note: On a keyboard scaled to unit width (Table 1). The spread of touch points, measured as the major axis of each key's 95% ellipse, followed the same order, from 0.045 for VR pinch to 0.27 on the phone.
    bars:
      - { label: Phone (training data), value: 0.15, tone: alt }
      - { label: On-surface, value: 0.12 }
      - { label: AR poke, value: 0.042 }
      - { label: VR poke, value: 0.03, display: "0.030" }
      - { label: VR pinch, value: 0.028 }
  enc:
    title: Top-1 accuracy on the on-surface keyboard, by input design
    unit: "%"
    max: 100
    note: Tables 4 and 5. Squares did slightly better than ellipses on average, though not significantly, and are cheaper to compute. One-hot beat integer encoding on all four keyboards.
    bars:
      - { label: "One-hot, square regions (ours)", value: 83.0, display: "83.0", tone: best }
      - { label: "One-hot, ellipse regions", value: 83.2, tone: alt }
      - { label: "Integer encoding", value: 64.2, tone: worst }
cite:
  text: >-
    Junxiao Shen, Khadija Khaldi, Enmin Zhou, Hemant Bhaskar Surale, and Amy Karlson. 2024. Gesture2Text: A Generalizable Decoder for Word-Gesture Keyboards in XR Through Trajectory Coarse Discretization and Pre-Training. <em>IEEE Transactions on Visualization and Computer Graphics</em> 30, 11 (November 2024), 7118-7128. <a href="https://doi.org/10.1109/TVCG.2024.3456198">https://doi.org/10.1109/TVCG.2024.3456198</a>
  bibtex: |
    @article{shen2024Gesture2Text,
      title     = {Gesture2Text: A Generalizable Decoder for Word-Gesture Keyboards in XR Through Trajectory Coarse Discretization and Pre-Training},
      author    = {Shen, Junxiao and Khaldi, Khadija and Zhou, Enmin and Surale, Hemant Bhaskar and Karlson, Amy},
      journal   = {IEEE Transactions on Visualization and Computer Graphics},
      volume    = {30},
      number    = {11},
      pages     = {7118--7128},
      year      = {2024},
      publisher = {IEEE},
      doi       = {10.1109/TVCG.2024.3456198}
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
  .qp-fig .t-pointer { fill: var(--global-theme-color); }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; opacity: 0.6; }
  .qp-fig .qp-link { stroke: var(--global-text-color-light); stroke-width: 1; opacity: 0.8; }
  .qp-fig .qp-key { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; }
  .qp-fig .qp-hit { fill: var(--global-theme-color); fill-opacity: 0.15; }
  .qp-fig .qp-cell { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; }
  .qp-fig .qp-dot { fill: var(--global-theme-color); }
  .qp-fig .qp-arrowhead { fill: var(--global-text-color-light); }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">Swipe typing now shows up all over XR: poking a virtual keyboard, pinching to drag a cursor across it, or swiping on a surface. Each mode leaves differently shaped swipes, so a decoder trained on one rarely transfers; ours first snaps every swipe to coarse key regions, so one pre-trained model can read them all.</p>

{% include demos/one-swipe-decoder-for-many-xr-keyboards.html %}

We pre-trained the decoder once on phone and synthetic swipes, then tested it with leave-one-subject-out evaluation on four XR keyboards it had never seen. We compared it with SHARK², the template-matching decoder most XR gesture keyboards use, and with a conventional neural decoder that has the same architecture but reads raw coordinates. Junxiao Shen (Reality Labs Research, Meta and University of Bristol) led the work.

<details class="pp-more"><summary>The five keyboards and the datasets behind them</summary><div class="pp-more-body">
<p>Three of the four XR datasets were collected for this work. For mid-air poking and pinching in VR, 200 volunteers (100 women, 100 men) typed at home on a retail Quest 2, about 30 minutes per condition. For on-surface swiping, 100 volunteers typed 160 words each on a Sensel touchpad, with the keyboard shown on a monitor, in sessions of about an hour. The AR poking data came from two earlier HoloLens 2 studies.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/one-swipe-decoder-for-many-xr-keyboards/fig1-teaser.png' | relative_url }}" alt="Illustrations of a person swiping on a phone, poking a mid-air keyboard in AR, poking and pinching mid-air keyboards in VR, and swiping on a surface, above colored ellipses showing how touch points spread around each key on each keyboard." loading="lazy"><figcaption>The five keyboards: phone, mid-air poke in AR, mid-air poke in VR, mid-air pinch in VR, and on-surface. Bottom row: how touch points spread around each key.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/one-swipe-decoder-for-many-xr-keyboards/fig2-discretization.png' | relative_url }}" alt="A swipe drawn as a blue curve over a gray QWERTY keyboard, and an arrow to the same swipe shown as blue squares on a grid of overlapping gray squares that are larger than the keys." loading="lazy"><figcaption>Discretization turns a continuous swipe into a sequence of coarse "pixels" larger than the keys.</figcaption></figure>
</div>
</div></details>

## How the decoder works

Most decoders read a swipe as x, y coordinates, which depend on the keyboard's size, the input mode and the tracking noise. We instead assign each point of the swipe to a square region around a key, larger than the key itself, and give the decoder a sequence of one-hot key vectors. The input then lives in the same discrete space as the output (letters), so small offsets in where the finger or cursor went stop mattering.

<div class="qp-fig">
<svg viewBox="0 0 440 300" role="img" aria-label="A swipe of the word the on a QWERTY keyboard. Twelve sample points along the path are each snapped to the key region they fall in, giving the sequence t y y h h h g g f r r e. Each cell of that sequence is one-hot encoded and fed to a BiLSTM decoder with CTC beam search, which outputs the word the.">
  <text class="qp-bold" x="30" y="26">1. Snap the swipe to key regions</text>
  <rect class="qp-key" x="30" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="68" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="106" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="144" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="182" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="220" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="258" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="296" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="334" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="372" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="49" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="87" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="125" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="163" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="201" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key qp-hit" x="239" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="277" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="315" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="353" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="87" y="122" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="125" y="122" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="163" y="122" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="201" y="122" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="239" y="122" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="277" y="122" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="315" y="122" width="34" height="34" rx="4"/>
  <text class="qp-small qp-muted" x="35" y="60">q</text>
  <text class="qp-small qp-muted" x="73" y="60">w</text>
  <text class="qp-small qp-muted" x="111" y="60">e</text>
  <text class="qp-small qp-muted" x="149" y="60">r</text>
  <text class="qp-small qp-muted" x="187" y="60">t</text>
  <text class="qp-small qp-muted" x="225" y="60">y</text>
  <text class="qp-small qp-muted" x="263" y="60">u</text>
  <text class="qp-small qp-muted" x="301" y="60">i</text>
  <text class="qp-small qp-muted" x="339" y="60">o</text>
  <text class="qp-small qp-muted" x="377" y="60">p</text>
  <text class="qp-small qp-muted" x="54" y="98">a</text>
  <text class="qp-small qp-muted" x="92" y="98">s</text>
  <text class="qp-small qp-muted" x="130" y="98">d</text>
  <text class="qp-small qp-muted" x="168" y="98">f</text>
  <text class="qp-small qp-muted" x="206" y="98">g</text>
  <text class="qp-small qp-muted" x="244" y="98">h</text>
  <text class="qp-small qp-muted" x="282" y="98">j</text>
  <text class="qp-small qp-muted" x="320" y="98">k</text>
  <text class="qp-small qp-muted" x="358" y="98">l</text>
  <text class="qp-small qp-muted" x="92" y="136">z</text>
  <text class="qp-small qp-muted" x="130" y="136">x</text>
  <text class="qp-small qp-muted" x="168" y="136">c</text>
  <text class="qp-small qp-muted" x="206" y="136">v</text>
  <text class="qp-small qp-muted" x="244" y="136">b</text>
  <text class="qp-small qp-muted" x="282" y="136">n</text>
  <text class="qp-small qp-muted" x="320" y="136">m</text>
  <path class="qp-pointer" d="M201,66 C229,67 250,87 262,107 C210,119 161,51 127,68"/>
  <circle class="qp-dot" cx="201" cy="66" r="4.5"/>
  <circle class="qp-dot" cx="221" cy="70" r="3"/>
  <circle class="qp-dot" cx="238" cy="80" r="3"/>
  <circle class="qp-dot" cx="253" cy="94" r="3"/>
  <circle class="qp-dot" cx="258" cy="108" r="3"/>
  <circle class="qp-dot" cx="238" cy="107" r="3"/>
  <circle class="qp-dot" cx="219" cy="102" r="3"/>
  <circle class="qp-dot" cx="201" cy="93" r="3"/>
  <circle class="qp-dot" cx="183" cy="83" r="3"/>
  <circle class="qp-dot" cx="165" cy="73" r="3"/>
  <circle class="qp-dot" cx="147" cy="66" r="3"/>
  <circle class="qp-dot" cx="127" cy="68" r="3"/>
  <text class="qp-small qp-muted" x="40" y="186">region sequence: one cell per sample, each one-hot encoded</text>
  <rect class="qp-cell" x="40" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="70" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="100" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="130" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="160" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="190" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="220" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="250" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="280" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="310" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="340" y="196" width="30" height="28"/>
  <rect class="qp-cell" x="370" y="196" width="30" height="28"/>
  <text x="55" y="215" text-anchor="middle">t</text>
  <text x="85" y="215" text-anchor="middle">y</text>
  <text x="115" y="215" text-anchor="middle">y</text>
  <text x="145" y="215" text-anchor="middle">h</text>
  <text x="175" y="215" text-anchor="middle">h</text>
  <text x="205" y="215" text-anchor="middle">h</text>
  <text x="235" y="215" text-anchor="middle">g</text>
  <text x="265" y="215" text-anchor="middle">g</text>
  <text x="295" y="215" text-anchor="middle">f</text>
  <text x="325" y="215" text-anchor="middle">r</text>
  <text x="355" y="215" text-anchor="middle">r</text>
  <text x="385" y="215" text-anchor="middle">e</text>
  <line class="qp-link" x1="200" y1="226" x2="200" y2="242"/>
  <polygon class="qp-arrowhead" points="195,241 205,241 200,249"/>
  <rect class="qp-frame" x="70" y="252" width="260" height="34" rx="8"/>
  <text x="200" y="274" text-anchor="middle">decoder: BiLSTM + CTC beam search</text>
  <line class="qp-link" x1="330" y1="269" x2="352" y2="269"/>
  <polygon class="qp-arrowhead" points="351,264 351,274 359,269"/>
  <text class="qp-bold t-pointer" x="366" y="274">“the”</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 300" role="img" aria-label="The decoder is pre-trained once on 95,649 phone swipes and 100,000 synthetic swipes. The resulting Pre-trained Neural Decoder is 4 MB with 97 ms latency on Quest 3, and is used as-is on four XR keyboards, with Top-4 accuracy of 89.8% for mid-air poke in AR, 91.9% for mid-air poke in VR, 90.2% for mid-air pinch in VR, and 89.5% on-surface.">
  <text class="qp-bold" x="12" y="26">2. Pre-train once, reuse</text>
  <rect class="qp-frame" x="12" y="40" width="256" height="50" rx="8"/>
  <text x="24" y="60">Phone swipes: 95,649</text>
  <text x="24" y="80">Synthetic swipes: 100,000</text>
  <line class="qp-link" x1="140" y1="92" x2="140" y2="106"/>
  <polygon class="qp-arrowhead" points="135,105 145,105 140,113"/>
  <text class="qp-small qp-muted" x="152" y="107">pre-train</text>
  <rect class="qp-frame" x="12" y="116" width="256" height="48" rx="8"/>
  <text class="qp-bold t-pointer" x="140" y="137" text-anchor="middle">Pre-trained Neural Decoder</text>
  <text class="qp-small qp-muted" x="140" y="155" text-anchor="middle">4 MB, 97 ms latency on Quest 3</text>
  <line class="qp-link" x1="140" y1="166" x2="140" y2="180"/>
  <polygon class="qp-arrowhead" points="135,179 145,179 140,187"/>
  <text class="qp-small qp-muted" x="12" y="204">used as-is on four XR keyboards (Top-4)</text>
  <text x="12" y="226">Mid-air poke, AR</text>
  <text class="qp-bold t-pointer" x="268" y="226" text-anchor="end">89.8%</text>
  <text x="12" y="248">Mid-air poke, VR</text>
  <text class="qp-bold t-pointer" x="268" y="248" text-anchor="end">91.9%</text>
  <text x="12" y="270">Mid-air pinch, VR</text>
  <text class="qp-bold t-pointer" x="268" y="270" text-anchor="end">90.2%</text>
  <text x="12" y="292">On-surface</text>
  <text class="qp-bold t-pointer" x="268" y="292" text-anchor="end">89.5%</text>
</svg>
</div>
<div class="caption">Left: a swipe of "the" resampled into points (12 shown). Each point is assigned to a key region (tinted keys), so the decoder reads a sequence of keys instead of raw coordinates; passing over y, g, f and r is fine, because the network learns which keys were intended. Right: the decoder is pre-trained once on phone and synthetic swipes, then used without fine-tuning on four XR keyboards.</div>

We sized the regions from how widely touch points spread around keys in the phone data. The decoder is two stacked bidirectional LSTM layers (hidden size 222) and a CTC beam search, chosen from a sweep of over 100 configurations while keeping the model under 5 MB. We pre-trained it on 95,649 swipes from the public How We Swipe phone dataset plus 100,000 synthetic swipes from a GAN trained on that same data: 32,347 unique words and no XR data at all.

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-fingerprint">Every XR keyboard leaves a different fingerprint</h3></div>
<p>AR poking put touch points farther from key centres than VR poking or pinching, which we attribute to less accurate hand tracking on HoloLens 2 and to the lack of hand occlusion in optical see-through AR. Phone and on-surface swipes strayed farther still, a fat-finger effect of small touch surfaces. Shapes differed too: VR swipes were straighter and on-surface swipes the most curved.</p>
{% include pp/bars.html chart=page.charts.adkc %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-baselines">One pre-trained decoder beat both baselines out of the box</h3></div>
<p>Without any data from the four XR keyboards, the decoder averaged 83.3% Top-1 and 90.4% Top-4 accuracy across them. Adding a bigram language model and auto-correction raised the average Top-1 accuracy to 94.5%.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">90.4%</span><span class="pp-l">average Top-4 accuracy</span></div>
<div class="pp-stat"><span class="pp-v">83.3%</span><span class="pp-l">average Top-1 accuracy</span></div>
<div class="pp-stat"><span class="pp-v">+37.2</span><span class="pp-l">Top-1 points over SHARK² (+37.6 in Top-4)</span></div>
<div class="pp-stat"><span class="pp-v">+7.4</span><span class="pp-l">Top-1 points over the conventional neural decoder (+6.9 in Top-4)</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-finetune">Fine-tuning helps, but only a little</h3></div>
<p>Fine-tuning on each keyboard's training split raised Top-1 accuracy, but by much less than the gap to either baseline. For research use, the pre-trained decoder can be dropped in as is.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">+3.4</span><span class="pp-l">Top-1 points from fine-tuning, on average</span></div>
<div class="pp-stat"><span class="pp-v">85.1 → 88.0%</span><span class="pp-l">VR poke, before and after fine-tuning</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-encoding">The encoding matters more than the region shape</h3></div>
<p>Integer encoding implies an order between keys that does not exist, and it cost up to 18.8 points. Swapping the LSTM for a transformer kept Top-1 accuracy below 60%. After quantization the model is 4 MB and decodes in 97 ms on Quest 3, with Top-1 accuracy unchanged.</p>
{% include pp/bars.html chart=page.charts.enc %}
</div>
</div>

<details class="pp-more"><summary>See the paper's curvature plot and the "quickly" example</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/one-swipe-decoder-for-many-xr-keyboards/fig5-curvature.png' | relative_url }}" alt="Box plots of trajectory curvature for five datasets. VR poke and VR pinch have lower medians with wide ranges; on-surface is highest." loading="lazy"><figcaption>Curvature of swipes in the five datasets.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/one-swipe-decoder-for-many-xr-keyboards/fig6-quickly.png' | relative_url }}" alt="Four panels for the word quickly: the raw swipe on a QWERTY keyboard, a heatmap of the conventional decoder's letter probabilities over time, a heatmap of the one-hot coarse input, and a heatmap of the pre-trained decoder's letter probabilities." loading="lazy"><figcaption>Decoding "quickly": the conventional decoder outputs only "quick"; ours outputs "quickly". The one-hot input (c) has the same shape as the output.</figcaption></figure>
</div>
</div></details>

## What this means

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">For keyboard builders</p><ul><li><b>Drop in the pre-trained decoder</b>: no XR data collection and no fine-tuning.</li><li><b>Real time on a headset</b>: 4 MB and 97 ms on Quest 3.</li><li><b>Add a language model</b> for higher accuracy (94.5% Top-1 with a bigram model and auto-correction).</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">For decoder research</p><ul><li><b>Put the input in the output's space</b>: one-hot key regions let a model trained on phones transfer to XR.</li><li><b>Beyond swipes</b>: the same discretization could carry over to touch-typing decoders and other continuous input, such as eye tracking.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Not covered yet</p><ul><li><b>Other layouts</b> such as Metropolis, OPTI or Dvorak.</li><li><b>Curved keyboards</b> and gaze-based swiping were not tested.</li><li><b>Transformer decoders</b> stayed below 60% Top-1 with this much data.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>The decoder is built for QWERTY: discretization assumes its key arrangement, so it may not work out of the box on other layouts. We validated it on four keyboard systems but not on less common designs, such as curved keyboards or eye-gaze-based gesture typing. A transformer-based decoder performed poorly, likely because of too little training data; training one on a larger combined dataset is future work.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/one-swipe-decoder-for-many-xr-keyboards.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Contact Junxiao Shen (Reality Labs Research, Meta and University of Bristol) or email Hemant Bhaskar Surale at hemant.surale [at] gmail.com. The same team also built a ring for gesture typing on AR glasses: <a href="{{ '/blog/2024/typing-in-mid-air-with-a-ring/' | relative_url }}">typing in mid-air with a ring</a>.</p>

<p class="caption">Figures from the paper © 2024 IEEE, reproduced by the authors.</p>
