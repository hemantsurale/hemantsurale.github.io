---
layout: post
title: From screen to audio and back while walking
date: 2025-09-28 10:00:00-0400
description: Viago lets you browse a social feed by looking, keep going by listening with the phone at your side, and pick up where you left off.
tags: mobile audio walking
categories: papers
thumbnail: /assets/img/publication_preview/Viago.jpg
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: UIST '25
  authors: Ruei-Che Chang, Tovi Grossman, Carine Rognon, Michael Glueck, Christopher Collins, Amy Karlson, Hemant Bhaskar Surale
  affiliation: Reality Labs Research, Meta; University of Toronto
  venue_full: ACM Symposium on User Interface Software and Technology, Busan, Republic of Korea
  links:
    - { label: PDF, url: /assets/pdf/Viago.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3746059.3747761" }
    - { label: All publications, url: "/publications/#ruei2025viago", local: true }
tldr: Viago hands a social feed from your eyes to your ears when you start walking, and back when you look again. Thirteen people walking through a coffee shop liked and shared the right posts 91.67% and 93.06% of the time while switching modes on cue.
glance:
  - { value: "10", label: "people in the design probe study" }
  - { value: "13", label: "people in the walking evaluation" }
  - { value: "93.06%", label: "share tasks completed while switching modes" }
  - { value: "6.38 / 7", label: "understanding and navigating audio on the go" }
abstract: >-
  As mobile phone use while walking becomes increasingly prevalent, users often divide their visual attention between their surroundings and phone displays, raising concerns around safety and interaction efficiency. Alternative input and output modalities (such as eyes-free touch gestures and audio feedback) offer a promising avenue for reducing visual demands in these contexts. However, the design of seamless transitions between visual and audio modalities for mobile interaction on the go remains underexplored. To fill this gap, we conducted a design probe study with ten participants, simulating screen reader-like experiences across diverse applications to identify five key design insights and three design guidelines. Informed by these insights, we developed Viago, a background service that facilitates fluid transitions between visual and audio modalities for mobile task management while walking. A subsequent evaluation with thirteen participants demonstrated that Viago effectively supports on-the-go interactions by enabling users to interleave modalities as needed. We conclude by discussing the broader implications of visual-audio modality transitions and their potential to enhance mobile interactions in everyday, dynamic environments.
jump:
  - { id: see-it-work, label: Viago }
  - { id: how-the-hand-offs-work, label: The hand-offs }
  - { id: what-we-found, label: Findings }
  - { id: design-implications, label: Implications }
  - { id: limitations, label: Limitations }
  - { id: study-blueprints, label: Study blueprints }
  - { id: cite-this-paper, label: Cite }
charts:
  use:
    title: Usability ratings (1 to 7)
    max: 7
    note: Means from 13 participants (SD 0.78 to 1.12).
    bars:
      - { label: Understanding and navigating audio on the go, value: 6.38, tone: best }
      - { label: Easy to learn, value: 5.85 }
      - { label: Easy to use, value: 5.54 }
  handoff:
    title: Hand-off ratings (1 to 7)
    max: 7
    note: Means from 13 participants (SD 1.03 to 1.51).
    bars:
      - { label: "A2V review, effortless", value: 6.15, tone: accent }
      - { label: "V2A preview, clear", value: 5.85 }
      - { label: "A2V review, clear", value: 5.69, tone: accent }
      - { label: "V2A preview, effortless", value: 5.46 }
cite:
  text: >-
    Ruei-Che Chang, Tovi Grossman, Carine Rognon, Michael Glueck, Christopher Collins, Amy Karlson, and Hemant Bhaskar Surale. 2025. Viago: Exploring Visual-Audio Modality Transitions for Social Media Consumption on the Go. In <em>Proceedings of the 38th Annual ACM Symposium on User Interface Software and Technology (UIST '25)</em>, Busan, Republic of Korea. ACM, 1–20. <a href="https://doi.org/10.1145/3746059.3747761">https://doi.org/10.1145/3746059.3747761</a>
  bibtex: |
    @inproceedings{ruei2025viago,
      title     = {Viago: Exploring Visual-Audio Modality Transitions for Social Media Consumption on the Go},
      author    = {Chang, Ruei-Che and Grossman, Tovi and Rognon, Carine and Glueck, Michael and Collins, Christopher and Karlson, Amy and Surale, Hemant Bhaskar},
      booktitle = {Proceedings of the 38th Annual ACM Symposium on User Interface Software and Technology},
      series    = {UIST '25},
      location  = {Busan, Republic of Korea},
      pages     = {1--20},
      year      = {2025},
      publisher = {ACM},
      doi       = {10.1145/3746059.3747761}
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
  .qp-fig .qp-v2a { stroke: #e07b39; stroke-width: 1.6; fill: none; }
  .qp-fig .qp-audio { stroke: #8e6fd1; stroke-width: 1.6; fill: none; }
  .qp-fig .qp-a2v { stroke: var(--global-theme-color); stroke-width: 1.6; fill: none; }
  .qp-fig .qp-textv { stroke: #2e9e6a; stroke-width: 1.4; fill: none; }
  .qp-fig .qp-imgv { stroke: #c95d8a; stroke-width: 1.4; fill: none; }
  .qp-fig .qp-held { stroke-dasharray: 4 3; }
  .qp-fig .t-v2a { fill: #e07b39; }
  .qp-fig .t-audio { fill: #8e6fd1; }
  .qp-fig .t-a2v { fill: var(--global-theme-color); }
  .qp-fig .t-textv { fill: #2e9e6a; }
  .qp-fig .t-imgv { fill: #c95d8a; }
  .qp-fig .qp-phone { stroke: var(--global-text-color); stroke-width: 1.4; fill: none; }
  .qp-fig .qp-ui { stroke: var(--global-text-color-light); stroke-width: 1.2; fill: none; opacity: 0.8; }
  .qp-fig .qp-pic { fill: var(--global-text-color-light); opacity: 0.3; }
  .qp-fig .qp-dim { opacity: 0.25; }
  .qp-fig .qp-popup { fill: var(--global-bg-color); stroke: var(--global-theme-color); stroke-width: 1.4; }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; opacity: 0.6; }
  .qp-fig .qp-axis { stroke: var(--global-text-color-light); stroke-width: 1; }
  .qp-fig .qp-link { stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-dot-v2a { fill: #e07b39; }
  .qp-fig .qp-dot-a2v { fill: var(--global-theme-color); }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">Looking down at a phone while walking splits attention between the screen and the street. Viago lets you start browsing by looking, keep going by listening with the phone at your side, and pick up where you left off when you look again.</p>

{% include demos/from-screen-to-audio-and-back.html %}

Viago runs as an Android background service on a Pixel 7 Pro. Thirteen people tried it while walking through a coffee shop with chairs, tables and hanging lamps in the way: among 50 posts they had to share Judy Moore's six gardening posts and like her six others, while chimes at unplanned moments told them to switch modes.

<details class="pp-more"><summary>See the paper's scenario, modes and task</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/from-screen-to-audio-and-back/fig1-teaser.png' | relative_url }}" alt="Three comic panels. A seated person wearing headphones taps an orange button on a phone showing a document with orange outlines. The same person walks with the phone held at their side. Back at the seat, the phone shows a pop-up asking to review and submit." loading="lazy"><figcaption>(a) A visual and audio preview before leaving the seat; (b) walking with gestures and audio, an important action held; (c) a visual review back at the seat.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/from-screen-to-audio-and-back/fig3-modes.png' | relative_url }}" alt="A table of Viago's modes from left to right: visual mode, V2A mode, audio mode, A2V mode, and visual mode again. Rows show the input (touch, gestures), visual feedback (normal, enhanced, contrast), and audio feedback (spatial, distinct voices, hierarchical) in each mode." loading="lazy"><figcaption>Input and feedback in each mode.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/from-screen-to-audio-and-back/fig8-tasks.png' | relative_url }}" alt="A timeline from start walking to end of task, alternating between orange visual-mode segments and blue audio-mode segments, with screenshots of the posts to like above the line and the gardening posts to share below it." loading="lazy"><figcaption>The Study 2 task: posts to like (top) and share (bottom). Each dot is a chime that prompted a switch between visual mode (orange) and audio mode (blue).</figcaption></figure>
</div>
</div></details>

## How the hand-offs work

Screen readers already let blind and low-vision people use a phone through touch gestures and audio. Viago borrows that model for anyone on the move and adds the two hand-offs a screen reader does not handle: visual to audio (V2A) before you start walking, and audio to visual (A2V) when you look again.

<div class="qp-fig">
<svg viewBox="0 0 440 290" role="img" aria-label="Three phone states in sequence. V2A mode: after tapping the orange button, the headline is read aloud and the elements that will be available by ear are outlined in orange. Audio mode: the phone is lowered, the screen dims except the focused element, and the user navigates with gestures while spatial audio and two voices read the content; shares are held. A2V mode: when the phone is raised, a blue button jumps back to the first post heard, blue outlines show what the user did, and a pop-up finishes the held share.">
  <text class="qp-bold t-v2a" x="76" y="22" text-anchor="middle">V2A mode</text>
  <text class="qp-bold t-audio" x="220" y="22" text-anchor="middle">Audio mode</text>
  <text class="qp-bold t-a2v" x="364" y="22" text-anchor="middle">A2V mode</text>
  <text class="qp-small qp-muted" x="76" y="40" text-anchor="middle">tap orange button</text>
  <text class="qp-small qp-muted" x="220" y="40" text-anchor="middle">lower the phone</text>
  <text class="qp-small qp-muted" x="364" y="40" text-anchor="middle">raise the phone</text>
  <rect class="qp-phone" x="46" y="54" width="60" height="108" rx="9"/>
  <circle class="qp-ui" cx="57" cy="68" r="3"/>
  <line class="qp-ui" x1="63" y1="68" x2="86" y2="68"/>
  <rect class="qp-v2a" x="51" y="62" width="40" height="12" rx="2"/>
  <line class="qp-ui" x1="54" y1="82" x2="98" y2="82"/>
  <line class="qp-ui" x1="54" y1="88" x2="90" y2="88"/>
  <rect class="qp-v2a" x="51" y="77" width="51" height="16" rx="2"/>
  <rect class="qp-pic" x="54" y="99" width="44" height="28" rx="2"/>
  <rect class="qp-v2a" x="51" y="96" width="50" height="34" rx="2"/>
  <rect class="qp-ui" x="54" y="137" width="11" height="7" rx="1.5"/>
  <rect class="qp-ui" x="69" y="137" width="11" height="7" rx="1.5"/>
  <rect class="qp-ui" x="84" y="137" width="11" height="7" rx="1.5"/>
  <rect class="qp-v2a" x="52" y="135" width="15" height="11" rx="2"/>
  <circle class="qp-dot-v2a" cx="97" cy="153" r="4.5"/>
  <path class="qp-v2a" d="M112,62 Q117,68 112,74"/>
  <path class="qp-v2a" d="M117,58 Q125,68 117,78"/>
  <path class="qp-link" d="M128,108 L170,108"/>
  <path class="qp-link" d="M164,103 L170,108 L164,113"/>
  <rect class="qp-phone" x="190" y="54" width="60" height="108" rx="9"/>
  <g class="qp-dim">
    <circle class="qp-ui" cx="201" cy="68" r="3"/>
    <line class="qp-ui" x1="207" y1="68" x2="230" y2="68"/>
    <rect class="qp-pic" x="198" y="99" width="44" height="28" rx="2"/>
    <rect class="qp-ui" x="198" y="137" width="11" height="7" rx="1.5"/>
    <rect class="qp-ui" x="213" y="137" width="11" height="7" rx="1.5"/>
    <rect class="qp-ui" x="228" y="137" width="11" height="7" rx="1.5"/>
  </g>
  <line class="qp-ui" x1="198" y1="82" x2="242" y2="82"/>
  <line class="qp-ui" x1="198" y1="88" x2="234" y2="88"/>
  <rect class="qp-audio" x="195" y="77" width="51" height="16" rx="2"/>
  <path class="qp-audio" d="M184,98 Q179,104 184,110"/>
  <path class="qp-audio" d="M256,98 Q261,104 256,110"/>
  <path class="qp-audio" d="M262,94 Q270,104 262,114"/>
  <path class="qp-link" d="M272,108 L314,108"/>
  <path class="qp-link" d="M308,103 L314,108 L308,113"/>
  <rect class="qp-phone" x="334" y="54" width="60" height="108" rx="9"/>
  <rect class="qp-a2v" x="338" y="59" width="52" height="74" rx="3"/>
  <circle class="qp-ui" cx="345" cy="68" r="3"/>
  <line class="qp-ui" x1="351" y1="68" x2="374" y2="68"/>
  <line class="qp-ui" x1="342" y1="82" x2="386" y2="82"/>
  <rect class="qp-pic" x="342" y="99" width="44" height="28" rx="2"/>
  <rect class="qp-ui" x="342" y="137" width="11" height="7" rx="1.5"/>
  <rect class="qp-ui" x="357" y="137" width="11" height="7" rx="1.5"/>
  <rect class="qp-ui" x="372" y="137" width="11" height="7" rx="1.5"/>
  <rect class="qp-a2v" x="340" y="135" width="15" height="11" rx="2"/>
  <rect class="qp-a2v" x="370" y="135" width="15" height="11" rx="2"/>
  <rect class="qp-popup" x="344" y="88" width="40" height="22" rx="3"/>
  <text class="qp-small t-a2v" x="364" y="103" text-anchor="middle">Share</text>
  <circle class="qp-dot-a2v" cx="385" cy="153" r="4.5"/>
  <text class="qp-small" x="76" y="186" text-anchor="middle">headline read aloud</text>
  <text class="qp-small" x="76" y="203" text-anchor="middle">orange: kept for audio</text>
  <text class="qp-small" x="76" y="220" text-anchor="middle">tap to add or drop</text>
  <text class="qp-small" x="220" y="186" text-anchor="middle">gestures anywhere</text>
  <text class="qp-small" x="220" y="203" text-anchor="middle">spatial, two voices</text>
  <text class="qp-small" x="220" y="220" text-anchor="middle">shares put on hold</text>
  <text class="qp-small" x="364" y="186" text-anchor="middle">jump to first post</text>
  <text class="qp-small" x="364" y="203" text-anchor="middle">blue: what you did</text>
  <text class="qp-small" x="364" y="220" text-anchor="middle">finish held shares</text>
  <line class="qp-axis" x1="10" y1="246" x2="428" y2="246"/>
  <path class="qp-axis" d="M422,241 L428,246 L422,251"/>
  <line class="qp-axis" x1="148" y1="241" x2="148" y2="251"/>
  <line class="qp-axis" x1="292" y1="241" x2="292" y2="251"/>
  <text class="qp-small qp-muted" x="76" y="270" text-anchor="middle">waiting for an order</text>
  <text class="qp-small qp-muted" x="220" y="270" text-anchor="middle">walking to pick it up</text>
  <text class="qp-small qp-muted" x="364" y="270" text-anchor="middle">back at the seat</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 310" role="img" aria-label="Navigating in audio mode. Posts are stacked; swiping up or down moves between posts and each announces a headline such as Judy Moore, 7 hours ago. Inside the focused post, swiping left or right moves between its elements: name, text, image, Like, and Share. A single tap enters or exits the post and a double tap selects. Text is read in a female voice and image descriptions in a male voice. Share is held until the user looks at the screen.">
  <text class="qp-small qp-muted" x="14" y="20">audio mode, phone at your side</text>
  <line class="qp-link" x1="28" y1="40" x2="28" y2="234"/>
  <path class="qp-link" d="M23,46 L28,40 L33,46"/>
  <path class="qp-link" d="M23,228 L28,234 L33,228"/>
  <text class="qp-small qp-muted" x="17" y="137" text-anchor="middle" transform="rotate(-90 17 137)">swipe up / down: posts</text>
  <rect class="qp-frame" x="40" y="32" width="226" height="26" rx="6"/>
  <text class="qp-small qp-muted" x="50" y="49">headline: author, time</text>
  <rect class="qp-audio" x="40" y="68" width="226" height="138" rx="6"/>
  <text x="50" y="87">"Judy Moore, 7 hours ago"</text>
  <text class="qp-small qp-muted" x="50" y="105">single tap: enter or exit post</text>
  <rect class="qp-frame" x="48" y="114" width="38" height="22" rx="4"/>
  <text class="qp-small" x="67" y="129" text-anchor="middle">name</text>
  <rect class="qp-textv" x="90" y="114" width="34" height="22" rx="4"/>
  <text class="qp-small t-textv" x="107" y="129" text-anchor="middle">text</text>
  <rect class="qp-imgv" x="128" y="114" width="44" height="22" rx="4"/>
  <text class="qp-small t-imgv" x="150" y="129" text-anchor="middle">image</text>
  <rect class="qp-frame" x="176" y="114" width="34" height="22" rx="4"/>
  <text class="qp-small" x="193" y="129" text-anchor="middle">Like</text>
  <rect class="qp-a2v qp-held" x="214" y="114" width="44" height="22" rx="4"/>
  <text class="qp-small t-a2v" x="236" y="129" text-anchor="middle">Share</text>
  <line class="qp-link" x1="58" y1="148" x2="248" y2="148"/>
  <path class="qp-link" d="M64,143 L58,148 L64,153"/>
  <path class="qp-link" d="M242,143 L248,148 L242,153"/>
  <text class="qp-small qp-muted" x="153" y="166" text-anchor="middle">swipe left / right: elements</text>
  <text class="qp-small qp-muted" x="153" y="182" text-anchor="middle">double tap: select</text>
  <text class="qp-small qp-muted" x="153" y="198" text-anchor="middle">name heard left, buttons right</text>
  <rect class="qp-frame" x="40" y="216" width="226" height="26" rx="6"/>
  <text class="qp-small qp-muted" x="50" y="233">headline: author, time</text>
  <rect class="qp-textv" x="40" y="258" width="14" height="10" rx="2"/>
  <text class="qp-small" x="62" y="267">female voice: text</text>
  <rect class="qp-imgv" x="40" y="276" width="14" height="10" rx="2"/>
  <text class="qp-small" x="62" y="285">male voice: image descriptions</text>
  <rect class="qp-a2v qp-held" x="40" y="294" width="14" height="10" rx="2"/>
  <text class="qp-small" x="62" y="303">held until you look again</text>
</svg>
</div>
<div class="caption">Left: one trip through Viago's three modes, with the paper's scenario underneath. Right: audio mode turns a feed into a two-level list you can skim by headline and open on demand.</div>

Two design choices make this work. First, what you hear in audio mode is set up while you can still see: the headline you hear while looking is where audio mode starts, and the orange outlines show exactly which elements you will reach by ear. Second, high-visibility actions taken by ear, such as sharing or reposting, are not sent right away; they wait until you look at the screen and confirm them.

These choices came from a design probe with ten people, who used a screen reader-like audio mode on their own apps in a simulated coffee shop (30 s seated, 60 s walking, 30 s seated again, with chimes marking each switch). It gave five insights: people kept a mental picture of the layout and wanted anchors to it; hearing everything on screen was overwhelming; they wanted control over what is read and when; they wanted visual cues and connected audio to keep their place; and they wanted to review what they did by ear. Social media apps were the most common choice and had the most complex layouts, so we built Viago around them.

<details class="pp-more"><summary>Each mode in detail</summary><div class="pp-more-body">
<p><b>V2A mode.</b> Tapping the orange button outlines the current post (it will be read first) and then the elements available in audio mode: author name, timestamp, post content, images, and the buttons you care about. An element clicked 3 times within 1 minute is added automatically, and a single tap adds or dismisses any element. Each new post you scroll to is announced with an audio headline (author name and timestamp), and tapping a button gives spatial feedback such as "Like button clicked".</p>
<p><b>Audio mode.</b> It starts when Viago detects that you have looked away: no face in the front camera and the phone held down at your side. Gestures work anywhere on the screen: swipe up or down for the next or previous post, left or right between elements in a post, single tap to enter or exit a post, and double tap to select. Spatial audio places sounds where the element sits on screen, text is read in a female voice and image descriptions in a male voice, and vibrations confirm each gesture. For quick glances, the screen dims everything except the focused element. Actions with high visibility, such as sharing or reposting, are cached.</p>
<p><b>A2V mode.</b> When you look again, a blue button jumps to the first post you heard in audio mode, and tapping it again returns to the latest one. Posts you heard and elements you used are outlined in blue, the same audio headlines play again, and cached actions pop up so you can confirm and finish them. Viago reads the screen through Android's Accessibility Service and flattens the interface into a list for gesture navigation, an approach reused from the design probe.</p>
</div></details>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-tasks">People finished the tasks while switching back and forth</h3></div>
<p>P2: "It was always on the post I expected it to be on when I switched based on the feedback." Some gestures took getting used to: "single tap was excessive" (P9), and "up/down and right/left were confusing when the phone is down" (P12).</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">91.67%</span><span class="pp-l">success on like tasks</span></div>
<div class="pp-stat is-good"><span class="pp-v">93.06%</span><span class="pp-l">success on share tasks</span></div>
</div>
{% include pp/bars.html chart=page.charts.use %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-audio">Spatial audio and two voices helped people picture the screen</h3></div>
<p>P2: "In my mental map, I was used to the name being here (pointing left) and the actions being here (pointing right)." The two voices also worked as dividers that told people which part of a post they were in. A few still glanced at the screen, for example to check an image when its description was long.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">4 of 13</span><span class="pp-l">said they pictured the layout while listening (P2, P4, P6, P9)</span></div>
<div class="pp-stat"><span class="pp-v">4 of 13</span><span class="pp-l">found the two voices useful as dividers (P3, P6, P9, P13)</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-handoffs">Both hand-offs worked, but should take less effort</h3></div>
<p>Participants valued choosing which elements to bring to audio, but pressing the orange button every time felt cumbersome, and many would prefer automatic transitions. In the review, P4 said "it had the blue boxes for me to remember where I was," yet people often overlooked the audio headlines and wanted a faster review, such as jumping straight to shared posts or a panel grouping liked, commented and shared posts (P7).</p>
{% include pp/bars.html chart=page.charts.handoff %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-beyond">People want this beyond social media, with caveats</h3></div>
<p>Participants saw uses in news, music, messaging and navigation apps. They also raised real-world concerns such as ambient noise, bumping into people, and busy places that need full attention. P9: "There are uncontrollable factors out there. In here, everything is quiet. You're not going to bump into anything."</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">6.3 / 7</span><span class="pp-l">willing to use Viago with other apps</span></div>
<div class="pp-stat"><span class="pp-v">5.77 / 7</span><span class="pp-l">open to using it on the go</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>See all Likert responses</summary><div class="pp-more-body">
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/from-screen-to-audio-and-back/fig9-likert.png' | relative_url }}" alt="Stacked bar chart of 7-point Likert responses from 13 participants for nine statements. Most responses are Agree or Strongly Agree; only two statements have any disagreement, one response each." loading="lazy"><figcaption>Likert responses from the thirteen participants in Study 2.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Build in</p><ul><li><b>An automatic audio hierarchy.</b> Use UI semantics, datasets or language models to group elements into levels, and let people adjust them.</li><li><b>Context-aware transitions.</b> Location, activity and how busy a place is can set how much goes to audio and how much is automated.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Explore next</p><ul><li><b>Personal gestures</b> per app, through interaction proxies.</li><li><b>Gaze-aware output</b>, so audio fills in what the eyes have not seen.</li><li><b>Other devices:</b> watches and head-worn displays sharing audio, visual and haptic output.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Watch out for</p><ul><li><b>Manual triggers:</b> pressing the orange button every time felt cumbersome.</li><li><b>Long reviews:</b> people skipped the replayed headlines.</li><li><b>Noise and crowds</b> that compete with audio.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>The audio mode followed screen reader conventions, which may not match what sighted users expect; some participants wanted more conversational interaction with the screen. We tested only a simulated social media app, and apps with richer structure (such as Reddit) or tasks that need text input were out of scope. Study 2 was a preliminary first-use study with a small sample in a controlled setting, chosen for safety; field deployments with more people and apps are future work.</p></div>

## Study blueprints

How we designed, ran and analysed each of the 2 studies, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/from-screen-to-audio-and-back.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Ruei-Che Chang (University of Michigan), who led this work during a research internship at Reality Labs Research, Meta, at rueiche [at] umich.edu, or Hemant Bhaskar Surale at hemant.surale [at] gmail.com.</p>

<p class="caption">Figures are from the paper (© 2025 copyright held by the owner/author(s)) and are reproduced here by the authors.</p>
