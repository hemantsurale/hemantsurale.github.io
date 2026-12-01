---
layout: post
title: Steering a voice assistant with a tap
date: 2025-04-26 10:00:00-0400
description: We added ring gestures and wristband haptics to an LLM voice assistant so people can dig deeper, skip, and interrupt without talking over it.
tags: voice gestures haptics llm
categories: papers
thumbnail: /assets/img/publication_preview/thumbnail_puffin.png
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: CHI '25
  authors: Shwetha Rajaram, Hemant Bhaskar Surale, Codie McConkey, Carine Rognon, Hrim Mehta, Michael Glueck, Christopher Collins
  affiliation: Reality Labs Research, Meta
  venue_full: ACM Conference on Human Factors in Computing Systems, Yokohama, Japan
  links:
    - { label: PDF, url: /assets/pdf/gesturellm.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3706598.3714310" }
    - { label: All publications, url: "/publications/#rajaram2025gesturellm", local: true }
tldr: With ring gestures and wristband haptics, people interrupted an LLM voice assistant 58 times instead of 8 and made 248 interactions instead of 137. They still rated voice alone as more likeable and less demanding.
glance:
  - { value: "14", label: "participants, two tasks in each condition" }
  - { value: "3 poses", label: "Wrist Roll, Tap A and Tap B, for 7 functions" }
  - { value: "58 vs 8", label: "interruptions, gestures vs voice only" }
  - { value: "248 vs 137", label: "interactions, gestures vs voice only" }
abstract: >-
  Advances in large language models (LLMs) empower new interactive capabilities for wearable voice interfaces, yet traditional voice-and-audio I/O techniques limit users' ability to flexibly navigate information and manage timing for complex conversational tasks. We developed a suite of gesture and audio-haptic guidance techniques that enable users to control conversation flows and maintain awareness of possible future actions, while simultaneously contributing and receiving conversation content through voice and audio. A 14-participant exploratory study compared our parallelized I/O techniques to a baseline of voice-only interaction. The results demonstrate the efficiency of gestures and haptics for information access, while allowing system speech to be redirected and interrupted in a socially acceptable manner. The techniques also raised user awareness of how to leverage intelligent capabilities. Our findings inform design recommendations to facilitate role-based collaboration between multimodal I/O techniques and reduce users' perception of time pressure when interleaving interactions with system speech.
jump:
  - { id: see-it-work, label: See it work }
  - { id: talk-for-content-tap-for-control, label: The idea }
  - { id: what-we-found, label: Findings }
  - { id: design-implications, label: Design implications }
  - { id: limitations, label: Limitations }
  - { id: study-blueprint, label: Study blueprint }
  - { id: cite-this-paper, label: Cite }
charts:
  int:
    title: Interruptions of the assistant's speech, all 14 participants
    max: 64
    note: Wake word or gestures that immediately stopped or changed the assistant's speech (Z = -3.18, p = 0.002). Interactions overall were 137 vs 248 (Z = -3.296, p = 0.001).
    bars:
      - { label: Voice only, value: 8, tone: alt }
      - { label: Gesture + haptics, value: 58, tone: accent }
  sassi:
    title: SASSI ratings where the conditions differed (7-point scale, higher is better)
    max: 7
    note: "Wilcoxon signed-rank tests: Likeability Z = 2.731, p = 0.007; Cognitive Demand Z = 2.605, p = 0.01. System Response Accuracy, Annoyance, Habitability and Speed did not differ significantly."
    bars:
      - { label: "Likeability, voice only", value: 6.016, tone: alt }
      - { label: "Likeability, gesture + haptics", value: 5.071, tone: accent }
      - { label: "Cognitive demand, voice only", value: 5.329, tone: alt }
      - { label: "Cognitive demand, gesture + haptics", value: 4.114, tone: accent }
cite:
  text: >-
    Shwetha Rajaram, Hemant Bhaskar Surale, Codie McConkey, Carine Rognon, Hrim Mehta, Michael Glueck, and Christopher Collins. 2025. Gesture and Audio-Haptic Guidance Techniques to Direct Conversations with Intelligent Voice Interfaces. In <em>Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25)</em>, Yokohama, Japan. ACM, 1-20. <a href="https://doi.org/10.1145/3706598.3714310">https://doi.org/10.1145/3706598.3714310</a>
  bibtex: |
    @inproceedings{rajaram2025gesturellm,
      title     = {Gesture and Audio-Haptic Guidance Techniques to Direct Conversations with Intelligent Voice Interfaces},
      author    = {Rajaram, Shwetha and Surale, Hemant Bhaskar and McConkey, Codie and Rognon, Carine and Mehta, Hrim and Glueck, Michael and Collins, Christopher},
      booktitle = {Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems},
      series    = {CHI '25},
      location  = {Yokohama, Japan},
      pages     = {1--20},
      year      = {2025},
      publisher = {ACM},
      doi       = {10.1145/3706598.3714310}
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
  .qp-fig .qp-audio { stroke: var(--global-theme-color); stroke-width: 1.8; fill: none; }
  .qp-fig .qp-voice { stroke: #2e9e6a; stroke-width: 1.8; fill: none; }
  .qp-fig .qp-haptic { stroke: #e07b39; stroke-width: 1.8; fill: none; }
  .qp-fig .qp-ring { stroke: #8e6fd1; stroke-width: 2; fill: none; }
  .qp-fig .qp-dashed { stroke-dasharray: 4 3; }
  .qp-fig .qp-kw { fill: #e07b39; opacity: 0.35; }
  .qp-fig .t-audio { fill: var(--global-theme-color); }
  .qp-fig .t-voice { fill: #2e9e6a; }
  .qp-fig .t-haptic { fill: #e07b39; }
  .qp-fig .t-ring { fill: #8e6fd1; }
  .qp-fig .d-audio { fill: var(--global-theme-color); }
  .qp-fig .d-voice { fill: #2e9e6a; }
  .qp-fig .d-haptic { fill: #e07b39; }
  .qp-fig .d-ring { fill: #8e6fd1; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.8; }
  .qp-fig .qp-axis { stroke: var(--global-text-color-light); stroke-width: 1; }
  .qp-fig .qp-frame { stroke: var(--global-text-color-light); stroke-width: 1; fill: none; stroke-dasharray: 5 4; opacity: 0.7; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">LLM voice assistants can now hold long, open-ended conversations, but speech is linear: you sit through long answers, interrupt out loud, and time your pauses so the assistant does not drop the thread. We kept voice and audio for the content and added a ring for gestures and a wristband for haptics to steer the flow.</p>

{% include demos/steering-a-voice-assistant-with-a-tap.html %}

14 participants (5 women, 7 men, 2 not reported; ages 21 to 61, 11 of them daily voice interface users) had one 2-minute conversation per condition in each of two tasks: learning about an unfamiliar topic, and preparing for a meeting while commuting. Shwetha Rajaram (University of Michigan) led the work during a research internship at Reality Labs Research, Meta.

<details class="pp-more"><summary>The tasks, and the paper's version of these two conversations</summary><div class="pp-more-body">
<p>In <em>Task 1 (Learning)</em>, people picked a topic from a list (such as "how manual clocks work" or "uses of coriander") and then taught it back to the researchers. In <em>Task 2 (Meeting Prep)</em>, they asked about two meeting transcripts, one on social media strategy for a new breakfast cereal and one on a library summer reading program; this task added Replay, Skip and Wrap it Up for faster-paced conversations. Condition order was counterbalanced and reversed between tasks. The voice-only baseline used the wake word "Hey Roger" to start or interrupt.</p>
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/steering-a-voice-assistant-with-a-tap/fig13-timelines.png' | relative_url }}" alt="Two conversation timelines from one participant. The voice-driven conversation about the rules of curling alternates evenly between spoken questions starting with Hey Roger and the assistant's answers. The gesture and haptic-guided conversation about how mirrors are made has a single spoken prompt followed by many gestures (Select Keyword, Tell me More, Play Followups, Select Followup) and denser assistant speech." loading="lazy"><figcaption>P6's two Task 1 conversations. Light blue bubbles are user speech, white bubbles are system speech, and blue dotted lines are interruptive gestures.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/steering-a-voice-assistant-with-a-tap/fig1-teaser.png' | relative_url }}" alt="A woman wearing glasses, a ring, and a wristband asks: Remind me, what happened in last week's meeting? Along a timeline, the assistant's spoken answer highlights the word activities, a haptic pulse on the wrist lines up with that word, and a thumb tap on the ring selects it; the assistant then describes two activities." loading="lazy"><figcaption>A haptic pulse lines up with the keyword "activities"; a tap on the ring selects it, and the assistant goes on to specific activities.</figcaption></figure>
</div>
</div></details>

## Talk for content, tap for control

Gestures and haptics carry less information than speech, but they are more efficient to perform and to process. So we gave each modality a role. Voice and audio carry the content: your prompts and the assistant's answers. Ring gestures steer the flow, and wristband haptics confirm your input and point out what you can do next. Because the two pairs of channels run in parallel, you can act while the assistant is still talking.

<div class="qp-fig">
<svg viewBox="0 0 440 305" role="img" aria-label="Timeline of a short conversation in four lanes. A wrist roll on the ring wakes the mic and the user speaks a prompt. The assistant answers; a haptic nudge on the wristband lines up with a keyword. A Tap A gesture at that moment cuts the answer off and the assistant gives a deeper answer on the keyword. A double Tap B adds more detail at the end without interrupting. Small haptic pulses confirm each gesture.">
  <text class="qp-small qp-muted" x="12" y="20">conversation content: voice and audio</text>
  <text class="qp-bold t-audio" x="12" y="62">Assistant</text>
  <text class="qp-small qp-muted" x="12" y="78">audio</text>
  <text class="qp-small t-haptic" x="266" y="43" text-anchor="middle">keyword</text>
  <rect class="qp-audio" x="196" y="51" width="90" height="20" rx="5"/>
  <rect class="qp-kw" x="256" y="53" width="20" height="16" rx="3"/>
  <text class="qp-small t-audio" x="226" y="65" text-anchor="middle">answer</text>
  <rect class="qp-audio" x="292" y="51" width="100" height="20" rx="5"/>
  <text class="qp-small t-audio" x="342" y="65" text-anchor="middle">deeper answer</text>
  <rect class="qp-audio qp-dashed" x="394" y="51" width="38" height="20" rx="5"/>
  <text class="qp-small t-audio" x="413" y="65" text-anchor="middle">more</text>
  <text class="qp-bold t-voice" x="12" y="117">You</text>
  <text class="qp-small qp-muted" x="12" y="133">voice</text>
  <rect class="qp-voice" x="118" y="106" width="70" height="20" rx="5"/>
  <text class="qp-small t-voice" x="153" y="120" text-anchor="middle">prompt</text>
  <line class="qp-guide" x1="12" y1="150" x2="430" y2="150"/>
  <text class="qp-small qp-muted" x="12" y="172">conversation control: gestures and haptics</text>
  <text class="qp-bold t-haptic" x="12" y="209">Wristband</text>
  <text class="qp-small qp-muted" x="12" y="225">haptics</text>
  <text class="qp-small t-haptic" x="266" y="190" text-anchor="middle">nudge</text>
  <circle class="d-haptic" cx="266" cy="205" r="4.5"/>
  <path class="qp-haptic" d="M257,198 Q253,205 257,212"/>
  <path class="qp-haptic" d="M275,198 Q279,205 275,212"/>
  <text class="qp-small qp-muted" x="130" y="209">confirm</text>
  <circle class="qp-haptic" cx="122" cy="205" r="3"/>
  <circle class="qp-haptic" cx="298" cy="205" r="3"/>
  <circle class="qp-haptic" cx="370" cy="205" r="3"/>
  <text class="qp-bold t-ring" x="12" y="260">Ring</text>
  <text class="qp-small qp-muted" x="12" y="276">gestures</text>
  <line class="qp-guide" x1="108" y1="249" x2="108" y2="182"/>
  <line class="qp-guide" x1="108" y1="160" x2="108" y2="110"/>
  <line class="qp-guide" x1="286" y1="249" x2="286" y2="73"/>
  <line class="qp-guide" x1="358" y1="249" x2="358" y2="73"/>
  <circle class="qp-ring" cx="108" cy="256" r="6"/>
  <circle class="d-ring" cx="108" cy="256" r="2"/>
  <circle class="qp-ring" cx="286" cy="256" r="6"/>
  <circle class="d-ring" cx="286" cy="256" r="2"/>
  <circle class="qp-ring" cx="358" cy="256" r="6"/>
  <circle class="d-ring" cx="358" cy="256" r="2"/>
  <text class="qp-small t-ring" x="108" y="280" text-anchor="middle">wake</text>
  <text class="qp-small t-ring" x="286" y="280" text-anchor="middle">go deeper</text>
  <text class="qp-small t-ring" x="358" y="280" text-anchor="middle">tell me more</text>
  <text class="qp-small qp-muted" x="108" y="296" text-anchor="middle">wrist roll</text>
  <text class="qp-small qp-muted" x="286" y="296" text-anchor="middle">Tap A</text>
  <text class="qp-small qp-muted" x="358" y="296" text-anchor="middle">Tap B ×2</text>
</svg>
<svg class="qp-plane" viewBox="0 0 280 290" role="img" aria-label="Chart of expressiveness against time cost. Voice input and audio output sit at high expressiveness and high time cost and are grouped as content. Gesture input and haptic output sit at medium expressiveness and low time cost and are grouped as control.">
  <text class="qp-small qp-muted" x="14" y="20">I/O modality properties</text>
  <line class="qp-axis" x1="60" y1="36" x2="60" y2="230"/>
  <line class="qp-axis" x1="60" y1="230" x2="266" y2="230"/>
  <line class="qp-axis" x1="55" y1="84" x2="60" y2="84"/>
  <line class="qp-axis" x1="55" y1="190" x2="60" y2="190"/>
  <line class="qp-axis" x1="110" y1="230" x2="110" y2="235"/>
  <line class="qp-axis" x1="224" y1="230" x2="224" y2="235"/>
  <text class="qp-small qp-muted" x="22" y="133" text-anchor="middle" transform="rotate(-90 22 133)">expressiveness</text>
  <text class="qp-small qp-muted" x="51" y="88" text-anchor="end">high</text>
  <text class="qp-small qp-muted" x="51" y="194" text-anchor="end">med</text>
  <text class="qp-small qp-muted" x="110" y="250" text-anchor="middle">low</text>
  <text class="qp-small qp-muted" x="224" y="250" text-anchor="middle">high</text>
  <text class="qp-small qp-muted" x="163" y="272" text-anchor="middle">time cost</text>
  <text class="qp-small" x="196" y="52" text-anchor="middle">content</text>
  <rect class="qp-frame" x="140" y="58" width="112" height="52" rx="8"/>
  <circle class="d-voice" cx="240" cy="74" r="5"/>
  <text class="qp-small t-voice" x="230" y="78" text-anchor="end">voice input</text>
  <circle class="d-audio" cx="240" cy="96" r="5"/>
  <text class="qp-small t-audio" x="230" y="100" text-anchor="end">audio output</text>
  <text class="qp-small" x="141" y="158" text-anchor="middle">control</text>
  <rect class="qp-frame" x="82" y="164" width="118" height="52" rx="8"/>
  <circle class="d-ring" cx="96" cy="180" r="5"/>
  <text class="qp-small t-ring" x="106" y="184">gesture input</text>
  <circle class="d-haptic" cx="96" cy="202" r="5"/>
  <text class="qp-small t-haptic" x="106" y="206">haptic output</text>
</svg>
</div>
<div class="caption">Left: a wrist roll wakes the mic, a haptic nudge marks a keyword while the assistant talks, Tap A cuts in to go deeper on that keyword, and a double Tap B asks for more without interrupting. Right: voice and audio are expressive but slow, while gestures and haptics are quick but less expressive, which is why each got its role.</div>

**The gesture set.** Three poses cover seven functions. A Wrist Roll wakes the mic, and also interrupts. Tap A selects a keyword or follow-up topic; Tap B plays follow-up topics. Holding Tap A replays the current response and holding Tap B skips to the next sentence; a double Tap A wraps the answer up at the next sentence, and a double Tap B (Tell me More) extends it. Tap B sequences move the conversation forward, and Tap A sequences backtrack or stall it.

**The system.** Four GPT-4o agents power the assistant: one answers prompts, one highlights important words in each answer, one suggests follow-up topics, and one extends the current answer. The Meta Voice SDK reports the timing of every spoken word, which lets nudges and taps line up with specific words. The ring senses when the thumb taps the index finger, and where: A (the distal phalanx) or B (the proximal phalanx); the wristband's 4 vibrotactile actuators play haptic patterns matched to audio cues, all designed to be just noticeable. Audio goes to Ray-Ban Meta glasses.

<details class="pp-more"><summary>See the gesture mapping and system architecture figures</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/steering-a-voice-assistant-with-a-tap/fig12-gestures.png' | relative_url }}" alt="Eight hand illustrations, each labeled with a function and a gesture: Wake Mic, Wrist Roll; Select Keyword or Follow-up Topic, Tap A; Play Follow-up Topics, Tap B; Replay, Tap A Hold; Skip, Tap B Hold; Wrap it Up, Tap A twice; Tell me More, Tap B twice." loading="lazy"><figcaption>The gesture set used in the study. Gestures marked (*) were introduced in Task 2.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/steering-a-voice-assistant-with-a-tap/fig10-system.png' | relative_url }}" alt="System diagram: an illustrated person wearing Ray-Ban Meta glasses, a ring, and a wristband, with photos of the ring and wristband hardware, connected to a screenshot of the Unity voice assistant client, which connects to GPT-4o and the Meta Voice SDK." loading="lazy"><figcaption>A Unity client with GPT-4o and the Meta Voice SDK, audio on Ray-Ban Meta glasses, and in-house ring and wristband.</figcaption></figure>
</div>
</div></details>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-interruptions">With gestures, people interrupted seven times as often</h3></div>
<p>With voice, people let the assistant finish even when it repeated itself, because cutting it off felt rude: "it felt like I'm talking to somebody... so I let him finish the sentence" (P4). A gesture felt different: "I don't have to commit the act of interrupting by voice. I just kind of send a signal" (P13). Error rates did not differ significantly (0.137 for voice input, 0.203 for gestures; p = 0.132).</p>
{% include pp/bars.html chart=page.charts.int %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-access">Information was easier to reach, but the assistant felt in charge</h3></div>
<p>Gestures felt like "having information at your fingertips" (P7), and the scoped gestures showed people what the assistant could do. But conversations felt system-driven ("the leader in the conversation is the voice assistant," P5), people stuck to gestures instead of speaking, and some were unsure how the system had read a tap, especially when selecting keywords.</p>
<div class="pp-pair">
<div class="pp-stat is-bad"><span class="pp-v">28.36%</span><span class="pp-l">of gestures, on average, woke the mic to speak; the rest were non-verbal commands</span></div>
<div class="pp-stat is-good"><span class="pp-v">5 of 14</span><span class="pp-l">reused the moves by voice in the voice-only condition, saying "Tell me More" or "Replay"</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-pressure">Haptic nudges added time pressure, and voice was rated higher</h3></div>
<p>Combined with fast gestures, the nudges made people feel they had to act at once or miss their chance. P6 described being "in a chase" with the system, and P13 felt like "multi-tasking between hearing and feeling". Participants put the higher voice ratings down to familiarity and expected gestures to get easier with practice.</p>
{% include pp/bars.html chart=page.charts.sassi %}
</div>
</div>

<details class="pp-more"><summary>See all six SASSI dimensions</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/steering-a-voice-assistant-with-a-tap/fig14-sassi.png' | relative_url }}" alt="Box plots of SASSI scores for voice-driven (blue) and gesture plus haptic (orange) interaction across six dimensions. Voice is significantly higher for Likeability and Cognitive Demand; the other four dimensions overlap." loading="lazy"><figcaption>SASSI ratings on a 7-point scale, where higher is more favorable. Asterisks mark the two significant differences.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Do</p><ul><li><b>Give voice the content and gestures the control</b>: a tap is a socially acceptable way to interrupt.</li><li><b>Keep cues that overlap speech haptic-only</b>, so they do not compete with the answer.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Add next</p><ul><li><b>Open the mic right after a gesture</b>, so a few words can clarify it, and let audio prompt voice and haptics prompt gestures.</li><li><b>Confirm the interpretation</b>, not just receipt: during Go Deeper, repeat the keyword the system thinks you picked.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Watch out</p><ul><li><b>Nudges that demand an instant reply</b>: ramp haptics up before a keyword, and let gestures queue an action for later.</li><li><b>Gesture tunnel vision</b>: people kept tapping even when a conversation went off track.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>We used a ring that supports subtle on-skin gestures, and the finding that gestures are a socially acceptable way to interrupt may not hold for camera-based gesture recognition. The study ran in a controlled lab, while speech and gesture recognition would be less reliable in noisy, busy settings. Most participants were experienced voice interface users, and people with hearing or motor impairments still need to be studied. Results may include novelty effects, although participants rated the voice baseline higher on two SASSI dimensions, which suggests no bias toward the new techniques.</p></div>

## Study blueprint

How we designed, ran and analysed the study, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/steering-a-voice-assistant-with-a-tap.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Shwetha Rajaram at shwethar [at] umich.edu or Hemant Bhaskar Surale at hemant.surale [at] gmail.com. Another project of ours moves between looking and listening: <a href="{{ '/blog/2025/from-screen-to-audio-and-back/' | relative_url }}">from screen to audio and back</a>.</p>

<p class="caption">Figures from the paper © 2025 copyright held by the owner/author(s), reproduced by the authors.</p>
