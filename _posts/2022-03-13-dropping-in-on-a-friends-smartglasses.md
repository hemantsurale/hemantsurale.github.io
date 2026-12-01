---
layout: post
title: Dropping in on a friend's smartglasses
date: 2022-03-13 10:00:00-0400
description: ARcall lets a friend on a phone see a smartglasses wearer's view, send AR content into their world, and talk, in short sessions the wearer controls.
tags: ar smartglasses communication
categories: papers
thumbnail: /assets/img/publication_preview/AH23.jpeg
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: AHs '22
  authors: Hemant Bhaskar Surale, Yu Jiang Tham, Brian A. Smith, Rajan Vaish
  affiliation: University of Waterloo; Snap Inc.; Columbia University (Brian A. Smith and Rajan Vaish were co-principal investigators)
  venue_full: Augmented Humans 2022, Kashiwa, Chiba, Japan
  links:
    - { label: PDF (preprint), url: /assets/pdf/Arcall.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3519391.3519398" }
    - { label: arXiv, url: "https://arxiv.org/abs/2203.04358" }
    - { label: All publications, url: "/publications/#surale2022arcall", local: true }
tldr: ARcall lets a friend on a phone drop in on a smartglasses wearer's view, send AR content into it, and talk. In a first-use study with 14 people, Friends sent a median of 11 AR items per drop-in, and Wearers extended drop-ins 48 times.
glance:
  - { value: "14", label: "participants, in 7 pairs of friends" }
  - { value: "1.9 min", label: "median drop-in" }
  - { value: "11", label: "median AR items sent per drop-in" }
  - { value: "48", label: "times Wearers extended a drop-in" }
abstract: >-
  Augmented Reality (AR) smartglasses are increasingly regarded as the next generation personal computing platform. However, there is a lack of understanding about how to design communication systems using them. We present ARcall, a novel Augmented Reality-based real-time communication system that enables an immersive, delightful, and privacy-preserving experience between a smartphone user and a smartglasses wearer. ARcall allows a remote friend (Friend) to send and project AR content to a smartglasses wearer (Wearer). The ARcall system was designed with the practical limits of existing AR glasses in mind, including shorter battery life and a reduced field of view. We conduct a qualitative evaluation of the three main components of ARcall: Drop-In, ARaction, and Micro-Chat. Our results provide novel insights for building future AR-based communication methods, including, the importance of context priming, user control over AR content placement, and the feeling of co-presence while conversing.
jump:
  - { id: see-it-work, label: See it work }
  - { id: drop-in-augment-talk, label: How it works }
  - { id: what-we-found, label: Findings }
  - { id: design-implications, label: Design implications }
  - { id: limitations, label: Limitations }
  - { id: study-blueprint, label: Study blueprint }
  - { id: cite-this-paper, label: Cite }
cite:
  text: >-
    Hemant Bhaskar Surale, Yu Jiang Tham, Brian A. Smith, and Rajan Vaish. 2022. ARcall: Real-Time AR Communication using Smartphones and Smartglasses. In <em>Augmented Humans 2022 (AHs '22)</em>, Kashiwa, Chiba, Japan. ACM, 46-57. <a href="https://doi.org/10.1145/3519391.3519398">https://doi.org/10.1145/3519391.3519398</a>
  bibtex: |
    @inproceedings{surale2022arcall,
      title     = {ARcall: Real-Time AR Communication using Smartphones and Smartglasses},
      author    = {Surale, Hemant Bhaskar and Tham, Yu Jiang and Smith, Brian A. and Vaish, Rajan},
      booktitle = {Augmented Humans 2022},
      series    = {AHs '22},
      location  = {Kashiwa, Chiba, Japan},
      pages     = {46--57},
      year      = {2022},
      publisher = {ACM},
      doi       = {10.1145/3519391.3519398}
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
  .qp-fig .qp-wearer { stroke: #2e9e6a; stroke-width: 2.5; fill: none; }
  .qp-fig .qp-friend { stroke: var(--global-theme-color); stroke-width: 2.5; fill: none; }
  .qp-fig .t-wearer { fill: #2e9e6a; }
  .qp-fig .t-friend { fill: var(--global-theme-color); }
  .qp-fig .qp-video { stroke: #2e9e6a; stroke-width: 2.5; }
  .qp-fig .qp-ar { stroke: #8e6fd1; stroke-width: 2.5; }
  .qp-fig .qp-voice { stroke: #e07b39; stroke-width: 2.5; }
  .qp-fig .h-video { fill: #2e9e6a; stroke: none; }
  .qp-fig .h-ar { fill: #8e6fd1; stroke: none; }
  .qp-fig .h-voice { fill: #e07b39; stroke: none; }
  .qp-fig .t-video { fill: #2e9e6a; }
  .qp-fig .t-ar { fill: #8e6fd1; }
  .qp-fig .t-voice { fill: #e07b39; }
  .qp-fig .qp-session { fill: var(--global-text-color-light); opacity: 0.3; }
  .qp-fig .qp-dropin { fill: #2e9e6a; }
  .qp-fig .qp-extend { fill: #e07b39; }
  .qp-fig .t-extend { fill: #e07b39; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">Sharing AR with a friend today often means sending a pre-recorded video with effects on top, without knowing where they are. ARcall instead lets a friend on a phone see a smartglasses wearer's view, place AR content directly into it and talk, in short sessions the wearer controls.</p>

{% include demos/dropping-in-on-a-friends-smartglasses.html %}

We built ARcall on Snap's 4th generation AR Spectacles (2021) and tried it with 14 people who came as 7 pairs of friends: the Wearer walked outside while the Friend stayed in a conference room.

<details class="pp-more"><summary>See the paper's figures of a call (Figures 1 and 4)</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/dropping-in-on-a-friends-smartglasses/fig1-teaser.png' | relative_url }}" alt="Five illustrated panels. A friend holds a phone showing a mountain trail seen through a smartglasses wearer's eyes, taps a rainbow in a carousel, and the rainbow appears over the trail in the wearer's view. The friend laughs 'HAHA!!' and the wearer says 'WOAH!!!'." loading="lazy"><figcaption>Drop-In (a), ARaction (b, c) and Micro-Chat (d, e): the Friend sends a rainbow, laughs, and the Wearer reacts while the Friend stays dropped in.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/dropping-in-on-a-friends-smartglasses/fig4-phoenix.png' | relative_url }}" alt="Left: a phone shows the wearer's view of an apartment with a phoenix flying across it, a '23 s left' timer, and a carousel of AR items. Right: the same phoenix seen through smartglasses in front of a city building." loading="lazy"><figcaption>The Friend selects an AR phoenix from the carousel, and it is immediately projected into the Wearer's view.</figcaption></figure>
</div>
</div></details>

## Drop in, augment, talk

The Wearer starts an ARcall session and invites one Friend. During that session the Friend can drop in at any time, see what the Wearer sees, send AR content into the Wearer's glasses and talk. Each drop-in is short to save the glasses' battery, and only the Wearer can extend it.

<div class="qp-fig">
<svg viewBox="0 70 440 225" role="img" aria-label="Smartglasses for the Wearer on one side and a smartphone for the Friend on the other. Three arrows connect them: the live view goes from glasses to phone (Drop-In), AR content goes from phone to glasses (ARaction), and voice goes both ways (Micro-Chat). Under the glasses: invites one Friend, sets blur 0 to 10, taps temple for 30 more seconds. Under the phone: drops in any time, picks from 10 AR items, can mute the mic.">
  <text class="qp-bold t-wearer" x="90" y="118" text-anchor="middle">Wearer</text>
  <rect class="qp-wearer" x="38" y="134" width="44" height="32" rx="10"/>
  <rect class="qp-wearer" x="98" y="134" width="44" height="32" rx="10"/>
  <path class="qp-wearer" d="M82,142 Q90,135 98,142"/>
  <path class="qp-wearer" d="M38,140 L26,134"/>
  <path class="qp-wearer" d="M142,140 L154,134"/>
  <text class="qp-small qp-muted" x="90" y="188" text-anchor="middle">smartglasses</text>
  <text class="qp-bold t-friend" x="356" y="88" text-anchor="middle">Friend</text>
  <rect class="qp-friend" x="330" y="100" width="52" height="96" rx="8"/>
  <line class="qp-friend" x1="348" y1="186" x2="364" y2="186"/>
  <text class="qp-small qp-muted" x="356" y="214" text-anchor="middle">smartphone</text>
  <text class="qp-small t-video" x="243" y="108" text-anchor="middle">Drop-In: live view</text>
  <line class="qp-video" x1="168" y1="118" x2="310" y2="118"/>
  <path class="h-video" d="M308,112 L318,118 L308,124 Z"/>
  <text class="qp-small t-ar" x="243" y="142" text-anchor="middle">ARaction: AR content</text>
  <line class="qp-ar" x1="176" y1="152" x2="318" y2="152"/>
  <path class="h-ar" d="M178,146 L168,152 L178,158 Z"/>
  <text class="qp-small t-voice" x="243" y="176" text-anchor="middle">Micro-Chat: voice</text>
  <line class="qp-voice" x1="176" y1="186" x2="310" y2="186"/>
  <path class="h-voice" d="M178,180 L168,186 L178,192 Z"/>
  <path class="h-voice" d="M308,180 L318,186 L308,192 Z"/>
  <text class="qp-small t-wearer" x="12" y="244">invites one Friend</text>
  <text class="qp-small t-wearer" x="12" y="262">sets blur 0 to 10</text>
  <text class="qp-small t-wearer" x="12" y="280">taps temple: +30 s</text>
  <text class="qp-small t-friend" x="428" y="244" text-anchor="end">drops in any time</text>
  <text class="qp-small t-friend" x="428" y="262" text-anchor="end">picks from 10 AR items</text>
  <text class="qp-small t-friend" x="428" y="280" text-anchor="end">can mute the mic</text>
</svg>
<svg class="qp-narrow" viewBox="0 0 280 300" role="img" aria-label="A vertical bar for one ARcall session, with time running downward. Short green segments inside it are drop-ins of 30 seconds to 1 minute. One drop-in has an orange extension of 30 seconds from a temple tap. The session lasts 5 minutes to 1 hour, then expires.">
  <text class="qp-bold" x="20" y="28">One ARcall session</text>
  <rect class="qp-session" x="24" y="44" width="14" height="232" rx="4"/>
  <rect class="qp-dropin" x="24" y="80" width="14" height="28" rx="2"/>
  <rect class="qp-dropin" x="24" y="148" width="14" height="28" rx="2"/>
  <rect class="qp-extend" x="24" y="176" width="14" height="16" rx="2"/>
  <rect class="qp-dropin" x="24" y="226" width="14" height="28" rx="2"/>
  <text class="qp-small qp-muted" x="50" y="56">Wearer starts it, Friend invited</text>
  <text x="50" y="92">Friend drops in</text>
  <text class="qp-small qp-muted" x="50" y="108">30 s to 1 min: view, AR, voice</text>
  <text x="50" y="160">Drops in again</text>
  <text class="qp-small t-extend" x="50" y="188">Wearer taps temple: +30 s</text>
  <text x="50" y="238">And again</text>
  <text class="qp-small qp-muted" x="50" y="254">as often as the Friend likes</text>
  <text class="qp-small qp-muted" x="20" y="294">session: 5 min to 1 h, then expires</text>
</svg>
</div>
<div class="caption">What flows between the two devices, and what each person controls. Time runs downward in the session view: an ARcall session holds any number of short drop-ins, and the Wearer can extend a drop-in in 30-second steps.</div>

Each component answers a practical problem with AR glasses. Drop-In lets the Friend check the Wearer's context before doing anything, the way a caller might ask "is this a good time?". ARaction augments the Wearer's world directly, instead of sending pre-recorded AR content or streaming the caller. Micro-Chat keeps voice short, because streaming video and audio drains smartglasses batteries quickly.

<details class="pp-more"><summary>Design considerations, architecture and implementation</summary><div class="pp-more-body">
<p><b>Design considerations.</b> We designed ARcall around five considerations: give the Wearer control and the Friend freedom (D1), respect the Wearer's privacy (D2), make AR content relevant and well placed (D3), accommodate the narrow field of view (D4), and handle power constraints (D5). For example, invitations are for a single Friend and expire automatically, the Wearer can blur their video feed, and AR content is restricted to virtual objects rather than whole-world reskins, since Wearers found partial augmentation more compelling.</p>
<p><b>Drop-In length.</b> We tested how long the glasses could stream video before getting too hot, and limited each drop-in to between 30 seconds and one minute.</p>
<p><b>Implementation.</b> The Glass App is written in Java for Android, and the Wearer and Friend Apps in Swift for iOS (the Friend App renders AR with ARKit, SceneKit and SpriteKit). Video calls use the Sinch API, settings are stored in Firebase, and end-to-end latency is around 100 ms.</p>
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/dropping-in-on-a-friends-smartglasses/fig3-system-diagram.png' | relative_url }}" alt="System diagram with four parts: the Friend App on a smartphone, a web server with Sinch video call APIs and a Firebase database of friendships, call settings, and lens triggers, the Glass App showing rainbows on sunglasses, and the Wearer App with sliders for session duration, Drop-In duration, and blur level." loading="lazy"><figcaption>(a) The Friend App to drop in, send AR content and talk; (b) a web server for video streaming, friendships and call settings; (c) the Wearer App to configure and start sessions, and the Glass App that displays the AR content.</figcaption></figure>
</div>
</div></details>

## What we found

A qualitative first-use study. We analysed app logs, a post-experience questionnaire with 7-point Likert items (1 = strongly disagree, 7 = strongly agree) and a semi-structured interview; two researchers coded the responses and merged their findings into themes.

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-use">People kept dropping in and extending</h3></div>
<p>Drop-ins could be set to at most one minute, yet the median drop-in lasted 1.9 minutes: Wearers extended drop-ins 48 times in total. Overall, participants felt ARcall would add great value to smartglasses (median 6 of 7).</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">1.9 min</span><span class="pp-l">median drop-in</span></div>
<div class="pp-stat"><span class="pp-v">11</span><span class="pp-l">median AR items per drop-in</span></div>
<div class="pp-stat"><span class="pp-v">200+</span><span class="pp-l">AR items sent in total</span></div>
<div class="pp-stat is-good"><span class="pp-v">48</span><span class="pp-l">extensions by Wearers</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-context">Seeing the Wearer's view made AR content feel personal</h3></div>
<p>Friends picked up on the artifacts we had placed on the path, so Wearers felt the content was hand-picked for them, and both sides found it surprising and fun. <em>"Based on what I was looking at, they augmented the AR content to my reality, and it was pretty spot on"</em> (W3).</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">6 of 7</span><span class="pp-l">Wearers: content was relevant to my context (median)</span></div>
<div class="pp-stat is-good"><span class="pp-v">6 of 7</span><span class="pp-l">Wearers: I understood the intent behind it (median)</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-privacy">Invite-only felt safe, but Wearers wanted to know when a Friend arrived</h3></div>
<p>Most Wearers set drop-ins to the maximum of one minute and chose "No Blur"; one started at full blur and switched to no blur once they began using ARcall. ARcall gave no signal when a Friend dropped in, on purpose, and some Wearers wanted one: <em>"unless my friend [projected] an AR experience, I couldn't tell if they had joined"</em> (W7).</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">7 of 7</span><span class="pp-l">Wearers: invite-only is important for my privacy (median)</span></div>
<div class="pp-stat is-good"><span class="pp-v">6 of 7</span><span class="pp-l">Friends: I did not feel I was invading their privacy (median)</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-voice">Voice turned AR into a shared moment</h3></div>
<p>A few Friends found the time limit short, although the Wearer could always extend it. <em>"I think more than the AR experience, the voice chat was fantastic"</em> (W3).</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">6 of 7</span><span class="pp-l">Wearers: felt together as soon as I heard my Friend (median)</span></div>
<div class="pp-stat is-good"><span class="pp-v">6 of 7</span><span class="pp-l">Friends: getting the Wearer's reaction was important (median)</span></div>
</div>
</div>
</div>

<details class="pp-more"><summary>How the study ran, and the artifacts on the Wearer's path</summary><div class="pp-more-body">
<p>Participants were 4 women and 10 men (2 in their 20s, 12 in their 30s); six had used smartglasses before. After a 20-minute onboarding, the Wearer took a walk outside and invited the Friend, and the pair used ARcall for 10 to 15 minutes. Since the study ran during the holiday season, the AR content was holiday and fantasy themed. To see whether context shaped what Friends sent, we placed six visual artifacts along the Wearer's path, each subtly matching a piece of AR content (for example, a news poster with a dragon). Each session took about an hour.</p>
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/dropping-in-on-a-friends-smartglasses/fig6-visual-artifacts.png' | relative_url }}" alt="Top: a holiday cartoon framed by ornaments, and a news article about a Chinese New Year dragon dance. Bottom: matching AR content, large ornaments floating in the sky, and a dragon on a beach path." loading="lazy"><figcaption>Visual artifacts on the Wearer's path (top) and the AR content they matched (bottom): (a) holiday ornaments; (b) a dragon.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Do</p><ul><li><b>Tell Wearers when a Friend drops in</b>, for example with a "John just dropped-in!" message, a snooze option, or an LED-like notification instead of the content itself.</li><li><b>Make AR content movable</b> and anchor it to real-world objects and surfaces.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Consider</p><ul><li><b>More AR content and scene-based suggestions</b>, such as a beach ball or a sandcastle at the beach, balancing automation with freedom of expression.</li><li><b>Short Micro-Chats as a social feature</b>, like a hallway chat or office hours, not only a battery saver.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Content that looks different on each side.</b> Snow filled the Friend's phone edge to edge but not the Wearer's view, which made the display edge obvious and broke immersion.</li><li><b>Content that takes over the view</b> while the Wearer is doing something, such as reading.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>ARcall is a proof of concept evaluated in a first-use study with 14 participants who came as pairs of friends. Their trust in each other may be why most did not use the blur setting, which may matter more in other contexts or relationships. The AR content was limited to ten themed items that were positioned automatically and could not be moved. We also did not investigate other ways to save power, such as lowering display brightness or using only one side of the display, or sessions with more than one Friend.</p></div>

## Study blueprint

How we designed, ran and analysed the study, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/dropping-in-on-a-friends-smartglasses.html %}

## Cite this paper

The PDF linked here is the arXiv preprint (arXiv:2203.04358), which this post follows; the published version in the ACM Digital Library may differ.

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Hemant Bhaskar Surale at hemant.surale [at] gmail.com.</p>

<p class="caption">Figures are from the paper (© 2022 ACM) and are reproduced here by the authors.</p>
