---
layout: post
title: Moving work across devices, apps, people, and time
date: 2020-10-20 10:00:00-0400
description: SurfaceFleet lets content, tools, and even unfinished actions travel between devices, applications, and collaborators, backed by a resilient distributed-systems log.
tags: cross-device distributed-systems collaboration
categories: papers
thumbnail: /assets/img/publication_preview/UIST20.png
related_posts: false
paper_post: true
paper:
  kind: Conference paper
  venue: UIST '20
  authors: Frederik Brudy, David Ledo, Michel Pahud, Nathalie Henry Riche, Christian Holz, Anandghan Waghmare, Hemant Bhaskar Surale, Marcus Peinado, Xiaokuan Zhang, Shannon Joyner, Badrish Chandramouli, Umar Farooq Minhas, Jonathan Goldstein, William Buxton, Ken Hinckley
  affiliation: Microsoft Research, Redmond; University College London; University of Calgary; ETH Zürich; Georgia Institute of Technology; University of Waterloo; Ohio State University; Cornell University (the first two authors contributed equally)
  venue_full: ACM Symposium on User Interface Software and Technology, Virtual Event, USA
  links:
    - { label: PDF, url: /assets/pdf/Surfacefleet.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3379337.3415874" }
    - { label: All publications, url: "/publications/#brudy2020surfacefleet", local: true }
tldr: SurfaceFleet lets content, tools and even placeholders for content that does not exist yet move between devices, apps, people and time. Every change goes to a replayable cloud log, so moving to another device is a fail-over.
glance:
  - { value: "4", label: "cornerstones: device, application, user, time" }
  - { value: "5", label: "interaction mechanisms, from Portfolios to Containers" }
  - { value: "~60 ms", label: "latency for shared state data" }
  - { value: "~15 ms", label: "latency for transient data, which bypasses the log" }
abstract: >-
  Knowledge work increasingly spans multiple computing surfaces. Yet in status quo user experiences, content as well as tools, behaviors, and workflows are largely bound to the current device: running the current application, for the current user, and at the current moment in time. SurfaceFleet is a system and toolkit that uses resilient distributed programming techniques to explore cross-device interactions that are unbounded in these four dimensions of device, application, user, and time. As a reference implementation, we describe an interface built using Surface Fleet that employs lightweight, semi-transparent UI elements known as Applets. Applets appear always-on-top of the operating system, application windows, and (conceptually) above the device itself. But all connections and synchronized data are virtualized and made resilient through the cloud. For example, a sharing Applet known as a Portfolio allows a user to drag and drop unbound Interaction Promises into a document. Such promises can then be fulfilled with content asynchronously, at a later time (or multiple times), from another device, and by the same or a different user.
jump:
  - { id: see-it-work, label: See it work }
  - { id: how-it-works, label: How it works }
  - { id: what-the-system-shows, label: What it shows }
  - { id: what-this-means, label: What this means }
  - { id: limitations, label: Limitations }
  - { id: cite-this-paper, label: Cite }
cite:
  text: >-
    Frederik Brudy, David Ledo, Michel Pahud, Nathalie Henry Riche, Christian Holz, Anandghan Waghmare, Hemant Bhaskar Surale, Marcus Peinado, Xiaokuan Zhang, Shannon Joyner, Badrish Chandramouli, Umar Farooq Minhas, Jonathan Goldstein, William Buxton, and Ken Hinckley. 2020. SurfaceFleet: Exploring Distributed Interactions Unbounded from Device, Application, User, and Time. In <em>Proceedings of the 33rd Annual ACM Symposium on User Interface Software and Technology (UIST '20)</em>, Virtual Event, USA. ACM, 7-21. <a href="https://doi.org/10.1145/3379337.3415874">https://doi.org/10.1145/3379337.3415874</a>
  bibtex: |
    @inproceedings{brudy2020surfacefleet,
      title     = {SurfaceFleet: Exploring Distributed Interactions Unbounded from Device, Application, User, and Time},
      author    = {Brudy, Frederik and Ledo, David and Pahud, Michel and Henry Riche, Nathalie and Holz, Christian and Waghmare, Anandghan and Surale, Hemant Bhaskar and Peinado, Marcus and Zhang, Xiaokuan and Joyner, Shannon and Chandramouli, Badrish and Minhas, Umar Farooq and Goldstein, Jonathan and Buxton, William and Hinckley, Ken},
      booktitle = {Proceedings of the 33rd Annual ACM Symposium on User Interface Software and Technology},
      series    = {UIST '20},
      location  = {Virtual Event, USA},
      pages     = {7--21},
      year      = {2020},
      publisher = {ACM},
      doi       = {10.1145/3379337.3415874}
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
  .qp-fig .qp-box { fill: var(--global-bg-color); stroke-width: 1.5; }
  .qp-fig .b-alice { stroke: var(--global-theme-color); }
  .qp-fig .b-john { stroke: #2e9e6a; }
  .qp-fig .b-log { stroke: #8e6fd1; }
  .qp-fig .b-app { stroke: #e07b39; }
  .qp-fig .b-muted { stroke: var(--global-text-color-light); }
  .qp-fig .t-alice { fill: var(--global-theme-color); }
  .qp-fig .t-john { fill: #2e9e6a; }
  .qp-fig .t-log { fill: #8e6fd1; }
  .qp-fig .t-app { fill: #e07b39; }
  .qp-fig .qp-guide { stroke: var(--global-text-color-light); stroke-width: 1; stroke-dasharray: 3 4; opacity: 0.7; }
  .qp-fig .qp-arrow { stroke: var(--global-text-color-light); stroke-width: 1.5; }
  .qp-fig .qp-head { fill: var(--global-text-color-light); }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## See it work

<p class="pp-lede">The things we work with, such as a clipboard, a colour picker or a photo we still need, are usually tied to one device, one app, one person and the present moment. SurfaceFleet is a working Windows system that loosens all four ties at once, through a few small floating Applets.</p>

{% include demos/moving-work-across-devices.html %}

The scenario follows Alice, an architect writing a report on a building under construction at a far-flung site. SurfaceFleet was built at Microsoft Research, led by Frederik Brudy and David Ledo.

<details class="pp-more"><summary>See the paper's storyboard and overview (Figures 1 and 2)</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/moving-work-across-devices/fig2-usage-scenario.png' | relative_url }}" alt="Four-row illustrated storyboard: S1, main interface and Portfolio creation from the SurfaceFleet taskbar; S2, dragging images on a tablet into a Container in a Portfolio that syncs to a desktop; S3, Alice drags an empty image Applet into Word and shares it, John takes a photo to fulfill it, and her document auto-updates; S4, colleagues share telepointers on a large display and extract copies of a page." loading="lazy"><figcaption>The usage scenario, spanning devices, applications, users and time with Portfolios, Containers, Interaction Promises and Tools.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/moving-work-across-devices/fig1-teaser.png' | relative_url }}" alt="Illustration of a tablet with floating semi-transparent Applets, including image cards, a color picker, and a red and blue Portfolio case, connected by lines to a desktop monitor, a laptop, and a document page. Labels read Applets, Portfolios, and Promises." loading="lazy"><figcaption>Applets unbind controls from applications, Portfolios unbind content and tools from devices and people, and Promises unbind actions from time.</figcaption></figure>
</div>
</div></details>

## How it works

Services like Dropbox, OneDrive and Google Drive sync whole files and folders, and Slack and Teams share inside their own app. SurfaceFleet works at a finer grain: single pieces of content, tools and inputs. Every change to shared state is written to a durable, replayable log in the cloud, so any device in a group (a *federation*) can catch up by replaying it, right away or later.

<div class="qp-fig">
<svg viewBox="0 0 440 380" role="img" aria-label="Sequence diagram of one Interaction Promise. Alice, on her desktop in Word, drags an empty image Applet into her document, creating promise P, then drops P into a shared Portfolio; both steps are written to the cloud log. Later, John's device on site replays the log and P appears in the Portfolio. John snaps a photo to fulfill P, which is written to the log. Alice's desktop replays the log and the Word placeholder updates by its ID.">
  <text class="qp-bold t-alice" x="85" y="24" text-anchor="middle">Alice</text>
  <text class="qp-bold t-log" x="220" y="24" text-anchor="middle">cloud log</text>
  <text class="qp-bold t-john" x="355" y="24" text-anchor="middle">John</text>
  <text class="qp-small qp-muted" x="85" y="40" text-anchor="middle">desktop, Word</text>
  <text class="qp-small qp-muted" x="220" y="40" text-anchor="middle">replayable</text>
  <text class="qp-small qp-muted" x="355" y="40" text-anchor="middle">on site, camera</text>
  <line class="qp-guide" x1="85" y1="50" x2="85" y2="345"/>
  <line class="qp-guide" x1="220" y1="50" x2="220" y2="345"/>
  <line class="qp-guide" x1="355" y1="50" x2="355" y2="345"/>
  <rect class="qp-box b-alice" x="20" y="57" width="130" height="42" rx="6"/>
  <text class="qp-small" x="85" y="74" text-anchor="middle">drags empty image</text>
  <text class="qp-small" x="85" y="90" text-anchor="middle">Applet into Word</text>
  <line class="qp-arrow" x1="150" y1="78" x2="182" y2="78"/>
  <polygon class="qp-head" points="188,78 180,74 180,82"/>
  <rect class="qp-box b-log" x="188" y="67" width="64" height="22" rx="4"/>
  <text class="qp-small" x="220" y="82" text-anchor="middle">P created</text>
  <rect class="qp-box b-alice" x="20" y="113" width="130" height="42" rx="6"/>
  <text class="qp-small" x="85" y="130" text-anchor="middle">drops P into a</text>
  <text class="qp-small" x="85" y="146" text-anchor="middle">shared Portfolio</text>
  <line class="qp-arrow" x1="150" y1="134" x2="182" y2="134"/>
  <polygon class="qp-head" points="188,134 180,130 180,138"/>
  <rect class="qp-box b-log" x="188" y="123" width="64" height="22" rx="4"/>
  <text class="qp-small" x="220" y="138" text-anchor="middle">P shared</text>
  <line class="qp-guide" x1="20" y1="172" x2="420" y2="172"/>
  <text class="qp-small qp-muted" x="420" y="166" text-anchor="end">later</text>
  <rect class="qp-box b-log" x="188" y="193" width="64" height="22" rx="4"/>
  <text class="qp-small" x="220" y="208" text-anchor="middle">replay</text>
  <line class="qp-arrow" x1="252" y1="204" x2="284" y2="204"/>
  <polygon class="qp-head" points="290,204 282,200 282,208"/>
  <rect class="qp-box b-john" x="290" y="183" width="130" height="42" rx="6"/>
  <text class="qp-small" x="355" y="200" text-anchor="middle">device catches up:</text>
  <text class="qp-small" x="355" y="216" text-anchor="middle">P is in Portfolio</text>
  <rect class="qp-box b-john" x="290" y="239" width="130" height="42" rx="6"/>
  <text class="qp-small" x="355" y="256" text-anchor="middle">snaps a photo</text>
  <text class="qp-small" x="355" y="272" text-anchor="middle">to fulfill P</text>
  <line class="qp-arrow" x1="290" y1="260" x2="258" y2="260"/>
  <polygon class="qp-head" points="252,260 260,256 260,264"/>
  <rect class="qp-box b-log" x="188" y="249" width="64" height="22" rx="4"/>
  <text class="qp-small" x="220" y="264" text-anchor="middle">P = photo</text>
  <rect class="qp-box b-log" x="188" y="305" width="64" height="22" rx="4"/>
  <text class="qp-small" x="220" y="320" text-anchor="middle">replay</text>
  <line class="qp-arrow" x1="188" y1="316" x2="156" y2="316"/>
  <polygon class="qp-head" points="150,316 158,312 158,320"/>
  <rect class="qp-box b-alice" x="20" y="295" width="130" height="42" rx="6"/>
  <text class="qp-small" x="85" y="312" text-anchor="middle">Word placeholder</text>
  <text class="qp-small" x="85" y="328" text-anchor="middle">updates by its ID</text>
  <text class="qp-small qp-muted" x="220" y="368" text-anchor="middle">every step is one state change in the log</text>
</svg>
<svg class="qp-narrow" viewBox="0 0 280 380" role="img" aria-label="Layers on one device: an Applet floats above unmodified app windows, which sit on the Windows window manager and the device. Synchronizable state changes flow between the device and a durable cloud log of state changes s1 to s6, built on Ambrosia, CRA, and Azure. A new device replays the log, so switching devices is a fail-over.">
  <text class="qp-small qp-muted" x="20" y="24">on each device</text>
  <rect class="qp-box b-app" x="40" y="38" width="90" height="30" rx="6"/>
  <text class="t-app" x="85" y="58" text-anchor="middle">Applet</text>
  <text class="qp-small" x="160" y="50">floats above any</text>
  <text class="qp-small" x="160" y="64">app window</text>
  <rect class="qp-box b-muted" x="20" y="82" width="130" height="32" rx="4"/>
  <text x="85" y="103" text-anchor="middle">unmodified apps</text>
  <text class="qp-small qp-muted" x="160" y="95">drag &amp; drop, COM,</text>
  <text class="qp-small qp-muted" x="160" y="109">clipboard formats</text>
  <rect class="qp-box b-muted" x="20" y="126" width="130" height="28" rx="4"/>
  <text x="85" y="145" text-anchor="middle">window manager</text>
  <text class="qp-small qp-muted" x="160" y="145">Windows</text>
  <rect class="qp-box b-muted" x="20" y="166" width="130" height="28" rx="4"/>
  <text x="85" y="185" text-anchor="middle">device</text>
  <text class="qp-small qp-muted" x="160" y="178">desktop, tablet,</text>
  <text class="qp-small qp-muted" x="160" y="192">or large display</text>
  <line class="qp-arrow" x1="85" y1="204" x2="85" y2="234"/>
  <polygon class="qp-head" points="85,197 81,205 89,205"/>
  <polygon class="qp-head" points="85,241 81,233 89,233"/>
  <text class="qp-small qp-muted" x="97" y="216">[Synchronizable]</text>
  <text class="qp-small qp-muted" x="97" y="230">state changes</text>
  <rect class="qp-box b-log" x="20" y="244" width="250" height="36" rx="6"/>
  <rect class="qp-box b-log" x="30" y="252" width="30" height="20" rx="3"/>
  <rect class="qp-box b-log" x="70" y="252" width="30" height="20" rx="3"/>
  <rect class="qp-box b-log" x="110" y="252" width="30" height="20" rx="3"/>
  <rect class="qp-box b-log" x="150" y="252" width="30" height="20" rx="3"/>
  <rect class="qp-box b-log" x="190" y="252" width="30" height="20" rx="3"/>
  <rect class="qp-box b-log" x="230" y="252" width="30" height="20" rx="3"/>
  <text class="qp-small" x="45" y="266" text-anchor="middle">s1</text>
  <text class="qp-small" x="85" y="266" text-anchor="middle">s2</text>
  <text class="qp-small" x="125" y="266" text-anchor="middle">s3</text>
  <text class="qp-small" x="165" y="266" text-anchor="middle">s4</text>
  <text class="qp-small" x="205" y="266" text-anchor="middle">s5</text>
  <text class="qp-small" x="245" y="266" text-anchor="middle">s6</text>
  <text class="qp-small t-log" x="145" y="300" text-anchor="middle">durable log of state changes</text>
  <text class="qp-small qp-muted" x="145" y="316" text-anchor="middle">(Ambrosia, CRA, Azure)</text>
  <text class="qp-small" x="145" y="344" text-anchor="middle">a new device replays the log,</text>
  <text class="qp-small" x="145" y="360" text-anchor="middle">so switching devices is a fail-over</text>
</svg>
</div>
<div class="caption">One Interaction Promise from creation to fulfillment, crossing an application (Word), a second device and user (John, on site), and time (it is filled later). The layer view shows where an Applet sits on a device and where its state lives.</div>

Each of the four cornerstones maps to one part of the design:

- **Device:** each client keeps a local copy of shared state, and a device that joins replays the log. Moving activity to another machine is a special case of fail-over.
- **Application:** Applets are independent programs that float above the window manager. They reach unmodified programs through drag and drop, the system clipboard and COM plugins.
- **User:** the Portfolio that carries your own work between devices also passes it to a collaborator. Individual tools are collaborative tools, and vice versa.
- **Time:** an Interaction Promise is a placeholder for content that does not exist yet. It can be fulfilled later, and more than once.

<details class="pp-more"><summary>Inside the system and toolkit</summary><div class="pp-more-body">
<p><b>Platform.</b> SurfaceFleet runs on Windows and is written in C# with the .NET Framework and Windows Presentation Foundation (WPF).</p>
<p><b>Shared state.</b> We built a custom infrastructure on top of Ambrosia, an open-source system that captures state changes in a deterministically replayable log, persisted through Azure. Ambrosia uses CRA, which virtualizes connections between devices, so the system is robust to IP address changes. Clients in a federation reach the shared state through a federation-specific connection string.</p>
<p><b>Programming model.</b> Developers tag a property as <code>[Synchronizable]</code> and subscribe to <code>ModelUpdated</code> events for remote changes. They write no extra logic for distributed failure cases. The toolkit handles basic types, images, colours, lists and dictionaries, and developers can add their own classes with a C# <code>DataContract</code>.</p>
<p><b>Working with existing apps.</b> Dragging an image Applet puts three formats on the drag: a file path to a copy of the image, a bitmap in several formats for unmodified programs, and an internal ID for SurfaceFleet components. Plugins use COM to integrate with Word, Illustrator, Photoshop and PowerPoint. In Word, a Promise is an invisible bookmark with a unique ID around a placeholder image; on fulfillment, SurfaceFleet finds the ID and replaces the content.</p>
<p><b>Trust.</b> Clients must run an organizationally approved operating system image. Windows device attestation through the CPU's Trusted Platform Module (TPM) checks this before a device receives the key to a federation's shared state.</p>
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/moving-work-across-devices/fig5-architecture.png' | relative_url }}" alt="Layered architecture diagram. Top: Applets such as Portfolios, Tools, and Media primitives. Below: cross-application features (access through WPF, Win32, and COM APIs, multiple formats in the system clipboard, SurfaceFleet plugins) connecting to Word, Illustrator, PowerPoint, and others. Middle: client devices. Bottom: API and tools (Synchronizeable tagging, data contracts, property change notification, state data at about 60 ms latency and transient data at about 15 ms), over Ambrosia, CRA, and Azure." loading="lazy"><figcaption>The system, toolkit and underlying components. State data has a latency of about 60 ms; transient data bypasses the log at about 15 ms.</figcaption></figure>
</div>
</div></details>

<details class="pp-more"><summary>The five mechanisms</summary><div class="pp-more-body">
<ol>
<li><b>Portfolios:</b> like an art portfolio case, a shared portal for content and tools. A Portfolio wiggles when something is dragged over it, shows its contents sticking out on every device that has access, and gives an item back as a floating Applet on a double-tap.</li>
<li><b>Interaction Promises:</b> placeholders for content that is not available yet. All placeholders linked to the same Applet update when it changes, locally, on another device or by another user. A Promise can also return a Container with several options to choose from.</li>
<li><b>Tools:</b> Applets for generic commands, such as a Color Picker that samples a pixel from any device, a Camera tool, Tele-point and Tele-type for passing your mouse or keyboard to another device, Screen Grab, Extract (a snapshot of the visible page), and a Clipboard tool.</li>
<li><b>Media Primitives:</b> single pieces of content (images, rich text or colours) lifted into floating Applets that can be dropped into Word, Illustrator, PowerPoint, Photoshop, File Explorer or other Applets.</li>
<li><b>Containers:</b> a fanned-out sheaf of items that works as a multi-object visual clipboard. Linked to the Clipboard tool and shared through a Portfolio, it becomes a distributed clipboard.</li>
</ol>
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/moving-work-across-devices/fig8-promises.png' | relative_url }}" alt="Three steps. Instantiation: an empty image Applet is dragged into a Word document, creating a dynamic link. First fulfillment: an image is dropped from File Explorer onto the Applet. Update: all placeholders in the Word document show the new image." loading="lazy"><figcaption>Interaction Promises: (1) drag an empty placeholder into a document, (2) populate it with an initial image, or (3) receive updates when the linked Applet is fulfilled from other devices or by other users.</figcaption></figure>
</div>
</div></details>

## What the system shows

The paper presents design probes rather than a controlled study. These lessons come from building and using the system ourselves and from preliminary pilot feedback.

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-combine">A few concepts combine into many workflows</h3></div>
<p>The four steps of the scenario draw on four of the five mechanisms. Because sharing is split into small Applets and Tools rather than whole files, people can share parts of documents and other intermediate work, and defer actions to later or hand them to someone else.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">4 of 5</span><span class="pp-l">mechanisms used in one four-step scenario</span></div>
<div class="pp-stat"><span class="pp-v">Same</span><span class="pp-l">interactions for your own devices and for collaborators</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-failover">Moving to another device is a fail-over</h3></div>
<p>Every change to shared state lands in a replayable log, so a device that joins simply replays it, now or later. Developers tag a property <code>[Synchronizable]</code> and write no code for distributed failures. Transient data bypasses the log.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">~60 ms</span><span class="pp-l">latency for state data, through the log</span></div>
<div class="pp-stat is-good"><span class="pp-v">~15 ms</span><span class="pp-l">latency for transient data, bypassing the log</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-apps">It works with the apps people already use</h3></div>
<p>Applets float above the window manager instead of living inside a browser or one sharing app, and they reach unmodified programs through drag and drop, clipboard formats and COM plugins.</p>
<div class="pp-pair">
<div class="pp-stat"><span class="pp-v">3</span><span class="pp-l">formats on every image drag: file path, bitmap, internal ID</span></div>
<div class="pp-stat"><span class="pp-v">4</span><span class="pp-l">apps with COM plugins: Word, Illustrator, Photoshop, PowerPoint</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-gap">Current tools each cover only part of the problem</h3></div>
<p>File sync (Dropbox, OneDrive, Google Drive), messaging silos (Slack, Teams), handoff (Apple Continuity) and editing inside one app (Office 365, Google Docs) each handle one kind of unbinding. SurfaceFleet is the first distributed system to address all four cornerstones at once, for both tools and pieces of content.</p>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">5</span><h3 id="finding-scale">The current design suits small, active work</h3></div>
<p>The probes are meant for transient work-objects in active use: a single active project rather than an archive, small groups rather than large meetings, and semi-private sharing among trusted peers. A messy desk of Applets might not scale to hundreds of them. These choices belong to the probes, not to the cornerstones, the log or the toolkit.</p>
</div>
</div>

<details class="pp-more"><summary>Compare SurfaceFleet with current tools (Figure 3)</summary><div class="pp-more-body">
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/moving-work-across-devices/fig3-comparison.png' | relative_url }}" alt="Comparison grid with four columns: Device unbound, App unbound, User unbound, Time unbound. The top row shows SurfaceFleet's approach in each (Portfolios and Containers, Applets, Promises, Promises). The bottom row shows current approaches: file-centric sync such as Dropbox, application-centric silos, separate tools for single and multiple users, and collaboration within application silos." loading="lazy"><figcaption>SurfaceFleet (top row) compared with current approaches (bottom row) for each cornerstone.</figcaption></figure>
</div>
</div></details>

## What this means

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">For designers</p><ul><li>Use the same drag and drop for moving your own work between devices and handing it to a collaborator.</li><li>Let people insert placeholders for content they do not have yet, to be filled later, by someone else, or more than once.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">For toolkit builders</p><ul><li>Build on a replayable log of state changes, so moving devices needs no extra failure logic.</li><li>Interoperate with existing apps through drag and drop, clipboard formats and plugins rather than replacing them.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Still missing</p><ul><li>Feedback on who a Portfolio is shared with and who is connected.</li><li>Sensing nearby devices to form federations automatically.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>There is no formal evaluation: we make no strong claims that SurfaceFleet makes distributed work "better", and it is not yet developed enough to deploy for real work or longitudinal studies. The interface does not show which devices or users a Portfolio is shared with, so we rely on social protocol, which leaves room for dragging something private into the wrong Applet. The system does not discover nearby devices, runs on Windows only, and its many technical layers would need better packaging to be usable and maintainable. At the time, we were investigating distributed interactions for JavaScript and Android through Ambrosia and CRA.</p></div>

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Frederik Brudy (f.brudy [at] cs.ucl.ac.uk), David Ledo (david.ledo [at] ucalgary.ca) or Hemant Bhaskar Surale (hemant.surale [at] gmail.com).</p>

<p class="caption">Figures are from the paper (© 2020 ACM) and are reproduced here by the authors.</p>
