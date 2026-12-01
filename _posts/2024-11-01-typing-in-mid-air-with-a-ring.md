---
layout: post
title: Typing in mid-air with a ring
date: 2024-11-01 10:00:00-0400
description: A ring with an IMU and pinch-sensing electrodes turns wrist movement into gesture typing for AR glasses. A fused word predictor raised entry speed to 27.3 WPM.
tags: text-entry gesture-typing ar wearables
categories: papers
thumbnail: /assets/img/publication_preview/RingGesture.jpg
related_posts: false
paper_post: true
paper:
  kind: Journal article
  venue: IEEE TVCG 2024 (ISMAR '24)
  authors: Junxiao Shen, Roger Boldu, Arpit Kalla, Michael Glueck, Hemant Bhaskar Surale, Amy Karlson
  affiliation: Reality Labs Research, Meta; University of Bristol
  venue_full: IEEE Transactions on Visualization and Computer Graphics (presented at IEEE ISMAR 2024)
  links:
    - { label: PDF, url: /assets/pdf/RingGesture.pdf, local: true }
    - { label: IEEE Xplore, url: "https://doi.org/10.1109/TVCG.2024.3456179" }
    - { label: All publications, url: "/publications/#shen2024RingGesture", local: true }
tldr: With a ring on one finger, people gesture-typed at 27.3 WPM on average and up to 47.9 WPM. Our Score Fusion word predictor made them 55.2% faster than a conventional pipeline (17.6 WPM).
glance:
  - { value: "27.3", label: "WPM on average, with Score Fusion" }
  - { value: "+55.2%", label: "speed over Naive Correction" }
  - { value: "47.9", label: "WPM peak entry rate" }
  - { value: "83", label: "System Usability Scale score" }
abstract: >-
  Text entry is a critical capability for any modern computing experience, with lightweight augmented reality (AR) glasses being no exception. Designed for all-day wearability, a limitation of lightweight AR glass is the restriction to the inclusion of multiple cameras for extensive field of view in hand tracking. This constraint underscores the need for an additional input device. We propose a system to address this gap: a ring-based mid-air gesture typing technique, <em>RingGesture</em>, utilizing electrodes to mark the start and end of gesture trajectories and inertial measurement units (IMU) sensors for hand tracking. This method offers an intuitive experience similar to raycast-based mid-air gesture typing found in VR headsets, allowing for a seamless translation of hand movements into cursor navigation. To enhance both accuracy and input speed, we propose a novel deep-learning word prediction framework, <em>Score Fusion</em>, comprised of three key components: a) a word-gesture decoding model, b) a spatial spelling correction model, and c) a lightweight contextual language model. In contrast, this framework fuses the scores from the three models to predict the most likely words with higher precision. We conduct comparative and longitudinal studies to demonstrate two key findings: firstly, the overall effectiveness of <em>RingGesture</em>, which achieves an average text entry speed of 27.3 words per minute (WPM) and a peak performance of 47.9 WPM. Secondly, we highlight the superior performance of the <em>Score Fusion</em> framework, which offers a 28.2% improvement in uncorrected Character Error Rate over a conventional word prediction framework, <em>Naive Correction</em>, leading to a 55.2% improvement in text entry speed for <em>RingGesture</em>. Additionally, <em>RingGesture</em> received a System Usability Score of 83 signifying its excellent usability.
jump:
  - { id: see-it-work, label: See it work }
  - { id: how-ringgesture-works, label: How it works }
  - { id: what-we-found, label: Findings }
  - { id: what-to-use, label: What to use }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  wpm:
    title: Entry rate with the ring, Study 2
    unit: WPM
    max: 30
    note: Means over 16 participants and 16 blocks (F = 30.276, p = 0.001). The advantage held in every block (no condition by block interaction, p = 0.196).
    bars:
      - { label: Score Fusion, value: 27.3, tone: best }
      - { label: Naive Correction, value: 17.6, tone: worst }
  cer:
    title: Character error rate as Score Fusion's models are added
    unit: "%"
    max: 30
    note: Replaying the swipes logged in Study 2 (Table 4).
    bars:
      - { label: Gesture decoding model alone, value: 27.86, tone: worst }
      - { label: + spatial spelling correction, value: 12.12 }
      - { label: + contextual language model, value: 5.56, tone: best }
cite:
  text: >-
    Junxiao Shen, Roger Boldu, Arpit Kalla, Michael Glueck, Hemant Bhaskar Surale, and Amy Karlson. 2024. RingGesture: A Ring-Based Mid-Air Gesture Typing System Powered by a Deep-Learning Word Prediction Framework. <em>IEEE Transactions on Visualization and Computer Graphics</em> 30, 11 (November 2024), 7441-7451. <a href="https://doi.org/10.1109/TVCG.2024.3456179">https://doi.org/10.1109/TVCG.2024.3456179</a>
  bibtex: |
    @article{shen2024RingGesture,
      title     = {RingGesture: A Ring-Based Mid-Air Gesture Typing System Powered by a Deep-Learning Word Prediction Framework},
      author    = {Shen, Junxiao and Boldu, Roger and Kalla, Arpit and Glueck, Michael and Surale, Hemant Bhaskar and Karlson, Amy},
      journal   = {IEEE Transactions on Visualization and Computer Graphics},
      volume    = {30},
      number    = {11},
      pages     = {7441--7451},
      year      = {2024},
      publisher = {IEEE},
      doi       = {10.1109/TVCG.2024.3456179}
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
  .qp-fig .qp-head { stroke: #8e6fd1; stroke-width: 2.5; }
  .qp-fig .qp-hand { stroke: #2e9e6a; stroke-width: 2.5; }
  .qp-fig .t-pointer { fill: var(--global-theme-color); }
  .qp-fig .t-head { fill: #8e6fd1; }
  .qp-fig .t-hand { fill: #2e9e6a; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.7; }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; opacity: 0.6; }
  .qp-fig .qp-link { stroke: var(--global-text-color-light); stroke-width: 1; opacity: 0.8; }
  .qp-fig .qp-key { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; }
  .qp-fig .qp-start { fill: #2e9e6a; }
  .qp-fig .qp-end { stroke: #2e9e6a; stroke-width: 2; fill: none; }
  .qp-fig .qp-arrowhead { fill: var(--global-text-color-light); }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">Lightweight AR glasses, built for all-day wear, cannot fit the cameras that wide-field hand tracking needs, so typing on them needs another input device. RingGesture is a ring that tracks the hand with an IMU and senses pinches with electrodes, so you can gesture-type in mid-air with one hand.</p>

{% include demos/typing-in-mid-air-with-a-ring.html %}

We ran two studies. In Study 1, 32 people swiped 40 phrases per condition on a touchpad (a stand-in for perfect tracking) with a simulated ideal decoder, to decide between word-level and phrase-level gesture typing. In Study 2, 16 people wore the ring over four sessions on separate days and typed 16 blocks, each with 10 phrases per word predictor, in counterbalanced order. Junxiao Shen (Reality Labs Research, Meta and University of Bristol) led the work.

<details class="pp-more"><summary>How a word is typed, and the Study 2 setup</summary><div class="pp-more-body">
<p>Study 2 showed the keyboard on a monitor, which stands in for the fixed virtual screen of lightweight AR glasses. Phrases came from the ConvAI2 dataset, and each phrase's conversation history and persona tags were fed to the language model automatically.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/typing-in-mid-air-with-a-ring/fig1-teaser.png' | relative_url }}" alt="Four line drawings: a person in AR glasses with a ring on the index finger facing a virtual keyboard; the hand pinching with the cursor on a key; the hand moving as a red trajectory crosses the keyboard; and the hand released, with hello world typed." loading="lazy"><figcaption>Turn the wrist to place the cursor, pinch to start, trace the word, release. Score Fusion then preselects the top word.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/typing-in-mid-air-with-a-ring/fig8-setup.png' | relative_url }}" alt="A participant seated at a desk with a ring on the index finger, hand raised in front of a monitor showing a keyboard and a phrase to type." loading="lazy"><figcaption>Study 2: participants could rest their arms on the armrests and move the wrist freely to swipe.</figcaption></figure>
</div>
</div></details>

## How RingGesture works

Mid-air gesture typing tends to be fastest when the cursor maps directly to body movement. Vulture reached 20.6 WPM with hand control, but needed OptiTrack markers along the arm. RingGesture gets the same direct mapping from one ring: its IMU turns wrist rotation into cursor motion (control-display gain 1.8), and its electrodes detect when the thumb touches the index finger. IMU tracking adds noise and drift, so instead of trusting the swipe alone, Score Fusion weighs it against what the keyboard layout and the conversation make likely.

<div class="qp-fig">
<svg viewBox="0 0 440 330" role="img" aria-label="A ring drawing the word ring. On the keyboard, the cursor path starts at r where the user pinches, runs to i, down to n, and ends at g where the user releases. Below, a timeline shows the electrode signal stepping up at the pinch and down at the release, while the IMU signal from wrist rotation varies continuously and moves the cursor.">
  <text class="qp-bold" x="30" y="22">1. The ring draws the swipe</text>
  <rect class="qp-key" x="30" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="68" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="106" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="144" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="182" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="220" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="258" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="296" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="334" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="372" y="46" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="49" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="87" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="125" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="163" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="201" y="84" width="34" height="34" rx="4"/>
  <rect class="qp-key" x="239" y="84" width="34" height="34" rx="4"/>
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
  <path class="qp-pointer" d="M161,63 C200,69 272,69 313,63 C318,90 304,120 294,139 C272,130 242,116 224,106"/>
  <circle class="qp-start" cx="161" cy="63" r="5"/>
  <circle class="qp-end" cx="224" cy="106" r="7"/>
  <polyline class="qp-link" points="229,111 237,119 237,165"/>
  <text class="qp-small t-hand" x="237" y="178" text-anchor="middle">release: end</text>
  <line class="qp-link" x1="161" y1="42" x2="161" y2="56"/>
  <text class="qp-small t-hand" x="161" y="38" text-anchor="middle">pinch: start</text>
  <line class="qp-guide" x1="130" y1="200" x2="130" y2="298"/>
  <line class="qp-guide" x1="400" y1="200" x2="400" y2="298"/>
  <text class="qp-small qp-muted" x="130" y="196" text-anchor="middle">pinch</text>
  <text class="qp-small qp-muted" x="400" y="196" text-anchor="middle">release</text>
  <text class="qp-bold t-hand" x="12" y="245">Electrodes</text>
  <text class="qp-small t-hand" x="138" y="226">thumb touches index finger</text>
  <path class="qp-hand" d="M100,250 L130,250 L130,234 L400,234 L400,250 L420,250"/>
  <text class="qp-bold t-head" x="12" y="288">IMU</text>
  <text class="qp-small t-head" x="138" y="262">wrist rotation moves the cursor (gain 1.8)</text>
  <path class="qp-head" d="M100,284 C112,278 122,276 134,282 S158,292 172,284 S196,270 212,278 S238,294 254,286 S282,272 298,279 S326,292 342,283 S370,272 386,280 S410,288 420,283"/>
  <text class="qp-small qp-muted" x="260" y="320" text-anchor="middle">one pinch-to-release swipe is one word</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 330" role="img" aria-label="Score Fusion. A gesture decoding model turns the swipe into candidate words, a spatial spelling correction model scores corrections with a keyboard-aware edit distance, and a contextual language model scores words from conversation history, context tags, and typed text. The three scores are blended per word as (1 minus a minus b) times the decoder score, plus a times the spelling score, plus b times the context score. Words are reranked and the top one is preselected.">
  <text class="qp-bold" x="12" y="22">2. Score Fusion</text>
  <rect class="qp-frame" x="12" y="34" width="206" height="42" rx="8"/>
  <text x="22" y="52">Gesture decoding model</text>
  <text class="qp-small qp-muted" x="22" y="68">swipe → candidate words</text>
  <line class="qp-link" x1="115" y1="77" x2="115" y2="83"/>
  <polygon class="qp-arrowhead" points="111,83 119,83 115,89"/>
  <rect class="qp-frame" x="12" y="90" width="206" height="42" rx="8"/>
  <text x="22" y="108">Spatial spelling correction</text>
  <text class="qp-small qp-muted" x="22" y="124">keyboard-aware edit distance</text>
  <line class="qp-link" x1="115" y1="133" x2="115" y2="139"/>
  <polygon class="qp-arrowhead" points="111,139 119,139 115,145"/>
  <rect class="qp-frame" x="12" y="146" width="206" height="42" rx="8"/>
  <text x="22" y="164">Contextual language model</text>
  <text class="qp-small qp-muted" x="22" y="180">history, tags, typed text</text>
  <line class="qp-link" x1="218" y1="55" x2="240" y2="55"/>
  <line class="qp-link" x1="218" y1="111" x2="240" y2="111"/>
  <line class="qp-link" x1="218" y1="167" x2="240" y2="167"/>
  <line class="qp-link" x1="240" y1="55" x2="240" y2="203"/>
  <polygon class="qp-arrowhead" points="235,203 245,203 240,211"/>
  <rect class="qp-frame" x="12" y="214" width="256" height="64" rx="8"/>
  <text class="qp-small qp-muted" x="140" y="233" text-anchor="middle">blended score for each word</text>
  <text class="t-pointer" x="140" y="252" text-anchor="middle">(1 − a − b) · decoder</text>
  <text class="t-pointer" x="140" y="270" text-anchor="middle">+ a · spelling + b · context</text>
  <line class="qp-link" x1="140" y1="280" x2="140" y2="293"/>
  <polygon class="qp-arrowhead" points="135,292 145,292 140,300"/>
  <text class="qp-bold" x="140" y="318" text-anchor="middle">rerank: Top-1 preselected</text>
</svg>
</div>
<div class="caption">Left: a pinch starts the swipe, wrist rotation sensed by the IMU moves the cursor, and the release ends it. Right: each candidate word gets three log-probability scores (from the swipe, a keyboard-aware spelling model and a contextual language model), and words are ranked by their weighted sum. The baseline, Naive Correction, instead runs decoding, spelling correction and n-gram reranking one after another.</div>

**Steady pinches.** A pinch can nudge the cursor just as it matters, so the selection lands in the wrong place (crosstalk between input modalities). An exponential smoothing filter sets its own level by trading off noise rejection against tracking error.

**Three models, one score.** The gesture decoding model is an attention-enhanced bidirectional LSTM with CTC loss, trained on the public How We Swipe phone dataset after a piecewise affine transform onto our layout, which raised its accuracy on the Study 1 data by 76% over simple normalization. The spatial spelling model is an edit distance that knows the keyboard: substituting an adjacent key has probability 0.17, a non-adjacent key 0.01, and omitting or adding a character 0.06. The contextual language model, a bidirectional LSTM, predicts the next word from the conversation history, context tags and typed text; context lowered its perplexity from 70.91 to 42.82, and pre-training to 37.16. Quantized, it is 7 MB.

<details class="pp-more"><summary>See how a phone swipe is mapped onto our keyboard</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/typing-in-mid-air-with-a-ring/fig6-layout-transform.png' | relative_url }}" alt="Three plots of the same swipe for the word available over a keyboard: raw input on the input layout, temporally resampled on the model layout, and spatially transformed on the model layout, each with anchor points labeled TL, TR, ML, MR, BL, and BR." loading="lazy"><figcaption>A swipe for "available", resampled in time and then transformed in space using key centres and six anchor points around the keyboard.</figcaption></figure>
</div>
</div></details>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-word-level">Word by word was as fast as whole phrases, and most people preferred it</h3></div>
<p>Neither speed (F = 2.14, p = 0.13) nor accuracy differed significantly. People who preferred word-level typing cited familiarity, thinking in words, less fatigue and immediate feedback, so RingGesture uses one swipe per word.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">24.7 vs 25.5</span><span class="pp-l">WPM, word-level vs phrase-level</span></div>
<div class="pp-stat"><span class="pp-v">7.8% vs 9.2%</span><span class="pp-l">uncorrected character error rate</span></div>
<div class="pp-stat is-good"><span class="pp-v">19 of 32</span><span class="pp-l">preferred word-level (8 phrase-level, 5 no preference)</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-score-fusion">Score Fusion made ring typing 55% faster</h3></div>
<p>With Score Fusion, entry rate rose from 26.4 WPM in the first block to 32.5 WPM in the last, and peaked at 47.9 WPM. It also lowered the uncorrected character error rate by 28.2% and the corrected one by 29.0%, relative to Naive Correction.</p>
{% include pp/bars.html chart=page.charts.wpm %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-ablation">Every model in the fusion pulls its weight</h3></div>
<p>The swipe decoder alone got more than a quarter of the characters wrong. Each added model more than halved the error rate.</p>
{% include pp/bars.html chart=page.charts.cer %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-usability">People found it easy to use</h3></div>
<p>Participants found the ring easy to learn, reported little hand fatigue and were neutral about eye fatigue. Learning curves suggest they started faster with Score Fusion but improved faster with Naive Correction, possibly because they had to adapt to its weaker predictions.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">83</span><span class="pp-l">System Usability Scale; above 80 is excellent</span></div>
<div class="pp-stat"><span class="pp-v">23.9 vs 14.1</span><span class="pp-l">fitted initial WPM, Score Fusion vs Naive Correction</span></div>
<div class="pp-stat"><span class="pp-v">0.069 vs 0.115</span><span class="pp-l">fitted learning rate, Score Fusion vs Naive Correction</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See the paper's learning curves and error rates</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/typing-in-mid-air-with-a-ring/fig10-learning-curve.png' | relative_url }}" alt="Line chart of words per minute over 16 blocks for Score Fusion and Naive Correction, with power-law learning curves fitted to both; Score Fusion stays above Naive Correction throughout." loading="lazy"><figcaption>Entry rate over 16 blocks, with fitted power-law learning curves.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/typing-in-mid-air-with-a-ring/fig9-error-rates.png' | relative_url }}" alt="Two box plots comparing Score Fusion and Naive Correction. Score Fusion has a lower median and a tighter spread for both uncorrected and corrected character error rate." loading="lazy"><figcaption>(a) Uncorrected and (b) corrected character error rate under the two conditions.</figcaption></figure>
</div>
</div></details>

## What to use

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Use</p><ul><li><b>One swipe per word</b>: as fast as whole phrases, and preferred by most people.</li><li><b>Fuse the scores</b> of the decoder, spelling and context models instead of chaining them.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Try next</p><ul><li><b>Score Fusion with other decoders</b>, such as touch typing; we have not tested it there.</li><li><b>Real conversational context</b> from the user's own messages, instead of predefined context.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Watch for</p><ul><li><b>False pinches</b> when the middle finger touches the index finger (two participants, rarely).</li><li><b>Noisy IMU swipes</b>: on its own, the swipe decoder had a 27.86% character error rate.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>We used a monitor as a stand-in for lightweight AR glasses, which show a virtual screen at a fixed distance with only 3DOF. That holds in a controlled lab but may not extend to real-world use, especially on the move; testing in the wild (typing while walking, in a car, or lying in bed) waits for glasses with longer battery life. The conversational context was predefined with each phrase rather than coming from participants' own conversations. We have not yet tested Score Fusion with other text entry methods, such as touch typing.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/typing-in-mid-air-with-a-ring.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Contact Junxiao Shen (Reality Labs Research, Meta and University of Bristol) or email Hemant Bhaskar Surale at hemant.surale [at] gmail.com. A companion paper from the same team pre-trains one swipe decoder for many XR keyboards: <a href="{{ '/blog/2024/one-swipe-decoder-for-many-xr-keyboards/' | relative_url }}">one swipe decoder for many XR keyboards</a>.</p>

<p class="caption">Figures from the paper © 2024 IEEE, reproduced by the authors.</p>
