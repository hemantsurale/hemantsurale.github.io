---
layout: post
title: Does explaining an AI moderator make it easier to trust?
date: 2026-02-22 10:00:00-0400
description: We showed 31 people an AI threat classifier with three kinds of explanations. Clearer explanations went with more trust, and most preferred LIME.
tags: xai trust moderation
categories: papers
thumbnail: /assets/img/publication_preview/WSDM26_trustm.png
related_posts: false
paper_post: true
paper:
  kind: Workshop paper
  venue: "WEB&amp;GRAPH at WSDM '26 · Best Paper Award"
  authors: Kamalakkannan Ravi, Hemant Surale, Jiann-Shiun Yuan
  affiliation: University of Central Florida; University of Waterloo
  venue_full: "Workshop on Web &amp; Graphs, Responsible Intelligence, and Social Media (WEB&amp;GRAPH 2026) at WSDM 2026, Boise, ID, USA"
  links:
    - { label: PDF, url: /assets/pdf/TRuSTM.pdf, local: true }
    - { label: ACM DL, url: "https://doi.org/10.1145/3779211.3793172" }
    - { label: All publications, url: "/publications/#ravi2026trustm", local: true }
tldr: People who found a threat classifier's explanations clearer also trusted it more (Spearman ρ = 0.49). LIME's word highlights were the favorite, preferred by 18 of 31 participants.
glance:
  - { value: "31", label: "participants, 13 with moderation experience" }
  - { value: "95.8%", label: "classifier accuracy on held-out messages" }
  - { value: "18 of 31", label: "preferred LIME's word highlights" }
  - { value: "ρ = 0.49", label: "between explanation clarity and trust" }
abstract: >-
  As online social platforms face increasing challenges in moderating nuanced threats across web communities, trust in automated moderation systems is critical. TRuST-M examines this problem in web and social-network environments, where moderation occurs under time pressure and public scrutiny. Large language models (LLMs) achieve strong classification performance but remain difficult to interpret, reducing user confidence and accountability in real-world workflows. This work introduces TRuST-M, a human-centered evaluation framework that studies how explanation methods influence trust, understanding, and perceived effectiveness in LLM-based threat moderation. The framework integrates a RoBERTa model pretrained on 1M Telegram posts and fine-tuned on 15,063 labeled messages across three classes (No Threat, Judicial Threat, Non-Judicial Threat), achieving 95.8% accuracy, weighted F1 of 0.96, and Cohen's kappa of 0.94 on a held-out set. A within-subjects study (n=31) evaluated six messages of varying complexity with predictions and three explanation methods: Integrated Gradients, LIME, and attention visualization. LIME was preferred by 58% of participants for its intuitive word-level highlights, though longer response times were noted, while attention visualizations were rated least helpful due to unclear token emphasis. Statistical analysis revealed positive correlations between explanation clarity, user trust, and confidence in moderation decisions. We frame TRuST-M as an interpretable decision-support system for human-in-the-loop moderation, emphasizing calibrated trust and moderator comprehension rather than model replacement. The findings show that explanation clarity and response time meaningfully shape trust and decision confidence in AI-assisted moderation, advancing transparent, usable, and trustworthy moderation tools for the social web.
jump:
  - { id: try-the-task, label: The task }
  - { id: one-verdict-three-explanations, label: The methods }
  - { id: what-we-found, label: Findings }
  - { id: design-implications, label: Implications }
  - { id: limitations, label: Limitations }
  - { id: study-blueprint, label: Study blueprint }
  - { id: cite-this-paper, label: Cite }
charts:
  corr:
    title: How strongly the ratings moved together (Spearman correlation)
    max: 1
    note: All six correlations were significant (p < 0.05). Trust went with explanation clarity more than with usability.
    bars:
      - { label: Usability and moderation, value: 0.72 }
      - { label: Explainability and moderation, value: 0.66 }
      - { label: Trust and moderation, value: 0.62 }
      - { label: Usability and explainability, value: 0.57 }
      - { label: Explainability and trust, value: 0.49, tone: accent }
      - { label: Usability and trust, value: 0.38, tone: alt }
  time:
    title: Mean time per message
    unit: s
    max: 200
    note: Each time covers reading the prediction and all three explanations. Values are the labels printed on the paper's Figure 2.
    bars:
      - { label: "No Threat, easy", value: 112.5 }
      - { label: "No Threat, hard", value: 160.3 }
      - { label: "Judicial, easy", value: 183.2, tone: accent }
      - { label: "Judicial, hard", value: 147.6 }
      - { label: "Non-Judicial, easy", value: 148.3 }
      - { label: "Non-Judicial, hard", value: 166.2 }
  ratings:
    title: Mean rating (1 to 5)
    max: 5
    note: Across all explanation methods. Moderation effectiveness was slightly lower than the rest, but not significantly.
    bars:
      - { label: Usability, value: 4.27 }
      - { label: Trust, value: 4.25 }
      - { label: Explainability, value: 4.16 }
      - { label: Moderation effectiveness, value: 3.99 }
cite:
  text: >-
    Kamalakkannan Ravi, Hemant Surale, and Jiann-Shiun Yuan. 2026. TRuST-M: Evaluating User Trust and Explainability in LLM-Based Web Moderation Systems. In <em>The Nineteenth ACM International Conference on Web Search and Data Mining (WSDM Companion '26)</em>, Boise, ID, USA. ACM, 73–83. <a href="https://doi.org/10.1145/3779211.3793172">https://doi.org/10.1145/3779211.3793172</a>. Presented at the WEB&amp;GRAPH 2026 workshop.
  bibtex: |
    @inproceedings{ravi2026trustm,
      title     = {TRuST-M: Evaluating User Trust and Explainability in LLM-Based Web Moderation Systems},
      author    = {Ravi, Kamalakkannan and Surale, Hemant and Yuan, Jiann-Shiun},
      booktitle = {Proceedings of the Nineteenth ACM International Conference on Web Search and Data Mining},
      series    = {WSDM Companion '26},
      location  = {Boise, ID, USA},
      pages     = {73--83},
      year      = {2026},
      publisher = {ACM},
      doi       = {10.1145/3779211.3793172}
    }
_styles: |
  .qp-fig { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin: 1.5rem 0 0; }
  .qp-fig svg { flex: 1 1 380px; min-width: 0; max-width: 520px; height: auto; }
  .qp-fig svg.qp-side { flex: 1 1 220px; max-width: 300px; }
  .qp-fig text { fill: var(--global-text-color); font-size: 13px; }
  .qp-fig .qp-small { font-size: 12px; }
  .qp-fig .qp-bold { font-weight: 700; font-size: 14px; }
  .qp-fig .qp-muted { fill: var(--global-text-color-light); }
  .qp-fig path, .qp-fig polyline, .qp-fig line { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .qp-fig .qp-box { fill: none; stroke: var(--global-text-color-light); stroke-width: 1; }
  .qp-fig .qp-accent-box { fill: none; stroke: var(--global-theme-color); stroke-width: 1.8; }
  .qp-fig .qp-link { stroke: var(--global-text-color-light); stroke-width: 1.2; }
  .qp-fig .qp-arrowhead { fill: var(--global-text-color-light); }
  .qp-fig .t-accent { fill: var(--global-theme-color); }
  .qp-fig .t-ig { fill: #8e6fd1; }
  .qp-fig .t-lime { fill: #e07b39; }
  .qp-fig .t-att { fill: #2e9e6a; }
  .qp-fig .qp-dot { fill: #8e6fd1; }
  .qp-fig .qp-open { fill: none; stroke: #8e6fd1; stroke-width: 1.5; }
  .qp-fig .qp-bar { fill: #e07b39; }
  .qp-fig .qp-cell { fill: #2e9e6a; }
  .qp-fig .qp-corr { stroke: var(--global-text-color); }
  .qp-fig .qp-w1 { stroke-width: 1.4; }
  .qp-fig .qp-w2 { stroke-width: 2.2; }
  .qp-fig .qp-w3 { stroke-width: 3; }
  .qp-fig .qp-dashed { stroke-dasharray: 5 4; }
---

{% include pp/hero.html %}
{% include pp/jump.html %}

## Try the task

<p class="pp-lede">A threat classifier can be accurate and still hard to act on if moderators cannot see why it chose a label. We put a classifier's prediction next to three explanation methods and asked 31 people how far they trusted it.</p>

{% include demos/explaining-an-ai-moderator.html %}

Each participant reviewed six Telegram replies from the test set, two per class (one easy, one hard), and opened all three explanations for every message. The methods were labelled only XAI Method 1, 2 and 3, and a session took about 30 minutes.

<details class="pp-more"><summary>How the interface and the study worked</summary><div class="pp-more-body">
<p>The Total Freedom Interface is a Streamlit web app. A participant presses Start Timer, selects a message, presses Predict, sees a color-coded label with the score for each class, examines each explanation method, and presses End Timer. Each method used its own view (heatmaps, bar charts, or token highlighting). Participants were 15 women and 16 men aged 18 to 44; thirteen had moderation experience, including two professional moderators, and 81.2% had never used an explainable AI tool. After the six messages they rated trust in the model, how well each explanation clarified its reasoning, and how well the tool supported moderation (1 to 5), completed a 19-item usability assessment, and left open-ended comments. The cleaned data covered 558 explanation interactions and 186 timed tasks.</p>
<div class="pp-figrow" style="grid-template-columns: minmax(0, 1fr)">
<figure><img src="{{ '/assets/img/blog/explaining-an-ai-moderator/fig1-interface.png' | relative_url }}" alt="Screenshot of the Total Freedom Interface. A Telegram message reading 'Go figure they are criminals lock them away for a very long time' is labeled Judicial Threat with probability 0.99. Below it, XAI Method 2 shows prediction probabilities, a bar chart of word contributions led by 'lock' at 0.85, and the message with influential words highlighted." loading="lazy"><figcaption>The interface showing the LIME explanation (XAI Method 2) for the message in the demo above.</figcaption></figure>
</div>
</div></details>

## One verdict, three explanations

TRuST-M stands for Threat Reasoning and User Study of Trust in Moderation. The goal is to support a human moderator, not replace one: the classifier labels a message, and three explanation methods each show which words drove the label.

<div class="qp-fig">
<svg viewBox="0 0 500 384" role="img" aria-label="Pipeline for one message. A Telegram reply goes into a RoBERTa threat classifier, which outputs a score for each of three classes: No Threat 0.01, Judicial Threat 0.99, Non-Judicial Threat 0.00. The prediction is then explained by three methods: Method 1, Integrated Gradients, adds up gradients along a path from a blank input to the message; Method 2, LIME, drops words and fits a simple local model, giving word weights such as lock 0.85; Method 3 shows the last layer's attention weights. Participants saw only the labels XAI Method 1, 2, and 3.">
  <text class="qp-small qp-muted" x="250" y="16" text-anchor="middle">a Telegram reply from the test set</text>
  <rect class="qp-box" x="10" y="24" width="480" height="34" rx="8"/>
  <text class="qp-small" x="250" y="45" text-anchor="middle">“Go figure they are criminals lock them away for a very long time.”</text>
  <line class="qp-link" x1="250" y1="58" x2="250" y2="74"/>
  <polygon class="qp-arrowhead" points="245,74 255,74 250,81"/>
  <rect class="qp-accent-box" x="60" y="82" width="380" height="44" rx="8"/>
  <text class="qp-bold t-accent" x="250" y="101" text-anchor="middle">RoBERTa threat classifier</text>
  <text class="qp-small qp-muted" x="250" y="118" text-anchor="middle">1M Telegram replies + 15,063 labeled messages</text>
  <line class="qp-link" x1="250" y1="126" x2="250" y2="140"/>
  <polygon class="qp-arrowhead" points="245,140 255,140 250,147"/>
  <rect class="qp-box" x="10" y="148" width="118" height="24" rx="6"/>
  <text class="qp-small qp-muted" x="69" y="164" text-anchor="middle">No Threat 0.01</text>
  <rect class="qp-accent-box" x="136" y="148" width="170" height="24" rx="6"/>
  <text class="qp-small t-accent" x="221" y="164" text-anchor="middle">Judicial Threat 0.99</text>
  <rect class="qp-box" x="314" y="148" width="176" height="24" rx="6"/>
  <text class="qp-small qp-muted" x="402" y="164" text-anchor="middle">Non-Judicial Threat 0.00</text>
  <path class="qp-link" d="M221,172 L221,184 M85,198 L85,184 L415,184 L415,198 M250,184 L250,198"/>
  <rect class="qp-box" x="10" y="198" width="150" height="160" rx="8"/>
  <text class="qp-bold" x="85" y="218" text-anchor="middle">Method 1</text>
  <text class="qp-small t-ig" x="85" y="234" text-anchor="middle">Integrated Gradients</text>
  <line class="qp-link" x1="36" y1="268" x2="134" y2="268"/>
  <circle class="qp-open" cx="30" cy="268" r="6"/>
  <circle class="qp-dot" cx="46" cy="268" r="2.5" opacity="0.3"/>
  <circle class="qp-dot" cx="59" cy="268" r="2.5" opacity="0.4"/>
  <circle class="qp-dot" cx="72" cy="268" r="2.5" opacity="0.5"/>
  <circle class="qp-dot" cx="85" cy="268" r="2.5" opacity="0.6"/>
  <circle class="qp-dot" cx="98" cy="268" r="2.5" opacity="0.7"/>
  <circle class="qp-dot" cx="111" cy="268" r="2.5" opacity="0.8"/>
  <circle class="qp-dot" cx="124" cy="268" r="2.5" opacity="0.9"/>
  <circle class="qp-dot" cx="140" cy="268" r="6"/>
  <text class="qp-small qp-muted" x="30" y="292" text-anchor="middle">blank</text>
  <text class="qp-small qp-muted" x="140" y="292" text-anchor="middle">input</text>
  <text class="qp-small" x="85" y="318" text-anchor="middle">adds up gradients on</text>
  <text class="qp-small" x="85" y="333" text-anchor="middle">the way from a blank</text>
  <text class="qp-small" x="85" y="348" text-anchor="middle">input to the message</text>
  <rect class="qp-box" x="175" y="198" width="150" height="160" rx="8"/>
  <text class="qp-bold" x="250" y="218" text-anchor="middle">Method 2</text>
  <text class="qp-small t-lime" x="250" y="234" text-anchor="middle">LIME</text>
  <text class="qp-small" x="240" y="255" text-anchor="end">lock</text>
  <rect class="qp-bar" x="244" y="246" width="45" height="10"/>
  <text class="qp-small qp-muted" x="293" y="255">0.85</text>
  <text class="qp-small" x="240" y="271" text-anchor="end">criminals</text>
  <rect class="qp-bar" x="244" y="262" width="6.4" height="10"/>
  <text class="qp-small qp-muted" x="254" y="271">0.12</text>
  <text class="qp-small" x="240" y="287" text-anchor="end">are</text>
  <rect class="qp-bar" x="244" y="278" width="4.8" height="10"/>
  <text class="qp-small qp-muted" x="253" y="287">0.09</text>
  <text class="qp-small" x="250" y="318" text-anchor="middle">drops words, watches</text>
  <text class="qp-small" x="250" y="333" text-anchor="middle">the score change, and</text>
  <text class="qp-small" x="250" y="348" text-anchor="middle">fits a simple model</text>
  <rect class="qp-box" x="340" y="198" width="150" height="160" rx="8"/>
  <text class="qp-bold" x="415" y="218" text-anchor="middle">Method 3</text>
  <text class="qp-small t-att" x="415" y="234" text-anchor="middle">Attention</text>
  <g>
    <rect class="qp-cell" x="367" y="248" width="13" height="8" opacity="0.8"/><rect class="qp-cell" x="383" y="248" width="13" height="8" opacity="0.2"/><rect class="qp-cell" x="399" y="248" width="13" height="8" opacity="0.4"/><rect class="qp-cell" x="415" y="248" width="13" height="8" opacity="0.15"/><rect class="qp-cell" x="431" y="248" width="13" height="8" opacity="0.6"/><rect class="qp-cell" x="447" y="248" width="13" height="8" opacity="0.25"/>
    <rect class="qp-cell" x="367" y="259" width="13" height="8" opacity="0.3"/><rect class="qp-cell" x="383" y="259" width="13" height="8" opacity="0.7"/><rect class="qp-cell" x="399" y="259" width="13" height="8" opacity="0.2"/><rect class="qp-cell" x="415" y="259" width="13" height="8" opacity="0.5"/><rect class="qp-cell" x="431" y="259" width="13" height="8" opacity="0.15"/><rect class="qp-cell" x="447" y="259" width="13" height="8" opacity="0.4"/>
    <rect class="qp-cell" x="367" y="270" width="13" height="8" opacity="0.15"/><rect class="qp-cell" x="383" y="270" width="13" height="8" opacity="0.45"/><rect class="qp-cell" x="399" y="270" width="13" height="8" opacity="0.85"/><rect class="qp-cell" x="415" y="270" width="13" height="8" opacity="0.2"/><rect class="qp-cell" x="431" y="270" width="13" height="8" opacity="0.35"/><rect class="qp-cell" x="447" y="270" width="13" height="8" opacity="0.6"/>
    <rect class="qp-cell" x="367" y="281" width="13" height="8" opacity="0.5"/><rect class="qp-cell" x="383" y="281" width="13" height="8" opacity="0.15"/><rect class="qp-cell" x="399" y="281" width="13" height="8" opacity="0.3"/><rect class="qp-cell" x="415" y="281" width="13" height="8" opacity="0.75"/><rect class="qp-cell" x="431" y="281" width="13" height="8" opacity="0.2"/><rect class="qp-cell" x="447" y="281" width="13" height="8" opacity="0.45"/>
  </g>
  <text class="qp-small" x="415" y="318" text-anchor="middle">shows the last layer's</text>
  <text class="qp-small" x="415" y="333" text-anchor="middle">attention weights</text>
  <text class="qp-small" x="415" y="348" text-anchor="middle">over the tokens</text>
  <text class="qp-small qp-muted" x="250" y="378" text-anchor="middle">Participants saw only the labels “XAI Method 1, 2, 3”</text>
</svg>
<svg class="qp-side" viewBox="0 0 280 384" role="img" aria-label="What we measured. Ratings of explanation clarity, usability, trust, and moderation effectiveness, connected by Spearman correlations: clarity and trust 0.49, usability and trust 0.38, trust and moderation effectiveness 0.62.">
  <text class="qp-small qp-muted" x="140" y="16" text-anchor="middle">ratings from 31 participants</text>
  <rect class="qp-box" x="10" y="34" width="125" height="48" rx="8"/>
  <text x="72.5" y="54" text-anchor="middle">Explanation</text>
  <text x="72.5" y="71" text-anchor="middle">clarity</text>
  <rect class="qp-box" x="145" y="34" width="125" height="48" rx="8"/>
  <text x="207.5" y="63" text-anchor="middle">Usability</text>
  <line class="qp-corr qp-w2" x1="78" y1="82" x2="118" y2="160"/>
  <text class="qp-small" x="92" y="126" text-anchor="end">ρ = 0.49</text>
  <line class="qp-corr qp-w1 qp-dashed" x1="202" y1="82" x2="162" y2="160"/>
  <text class="qp-small" x="190" y="126">ρ = 0.38</text>
  <rect class="qp-accent-box" x="70" y="160" width="140" height="44" rx="8"/>
  <text class="qp-bold t-accent" x="140" y="187" text-anchor="middle">Trust</text>
  <line class="qp-corr qp-w3" x1="140" y1="204" x2="140" y2="282"/>
  <text class="qp-small" x="150" y="248">ρ = 0.62</text>
  <rect class="qp-box" x="30" y="282" width="220" height="48" rx="8"/>
  <text x="140" y="311" text-anchor="middle">Moderation effectiveness</text>
  <text class="qp-small qp-muted" x="140" y="356" text-anchor="middle">Spearman correlations, all p &lt; 0.05</text>
  <text class="qp-small qp-muted" x="140" y="374" text-anchor="middle">line weight follows ρ</text>
</svg>
</div>
<div class="caption">Left: one message goes through the classifier and three explanation methods. The message and the LIME weights come from the interface screenshot in the paper; the Method 1 and Method 3 sketches are schematic. Right: the ratings we collected and how strongly they correlated.</div>

The classifier uses a three-class taxonomy that separates lawful punitive speech from calls for violence:

- **No Threat:** strongly worded but non-harmful expressions ("Live free or die").
- **Judicial Threat:** advocacy for legal or punitive action ("Lock her up").
- **Non-Judicial Threat:** direct or implied calls for unlawful violence ("It's time to start a civil war"). Mixed cases default to this class.

<details class="pp-more"><summary>How we built the classifier</summary><div class="pp-more-body">
<p>We collected replies from far-left and far-right Telegram channels; far-right content dominated because those channels post more. Of 2.3M replies, 15,076 were annotated with criminology-informed guidelines, and 15,063 remained after resolving borderline cases, split into training (10,554), development (2,248) and test (2,261) sets. We pretrained RoBERTa on 1M unlabeled Telegram replies (12,260 steps, about 137 hours) and fine-tuned it on the labeled set for 100 epochs (about 168 hours). On the held-out test set it reached 95.8% accuracy, a weighted F1 of 0.96, and a Cohen's kappa of 0.94.</p>
</div></details>

## What we found

<div class="pp-findings">
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">1</span><h3 id="finding-clarity">Clearer explanations went with more trust</h3></div>
<p>Participants who found the explanations clearer also trusted the model more (ρ = 0.493, p = 0.005), and trust went with perceived moderation effectiveness (ρ = 0.62, p &lt; 0.01). Even with a 95.8% accurate model, trust went hand in hand with understanding its output.</p>
{% include pp/bars.html chart=page.charts.corr %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">2</span><h3 id="finding-lime">LIME was the favorite, attention the least helpful</h3></div>
<p>Participants liked LIME's color-coded highlights and ranked word importance. P23: "Method 2 was the most helpful, as it clearly separated the words that were important for the label given." The catch was speed; P10: "Faster XAI method 2 implementation would help [for a] real-world use case." Attention drew the most criticism for confusing scores and emphasis on uninformative tokens. Many were also confused when methods highlighted different words for the same message, and a few suggested combining methods.</p>
<div class="pp-pair">
<div class="pp-stat is-good"><span class="pp-v">18 of 31</span><span class="pp-l">preferred Method 2, LIME (58%)</span></div>
<div class="pp-stat is-bad"><span class="pp-v">Method 3</span><span class="pp-l">attention, rated least helpful</span></div>
</div>
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">3</span><h3 id="finding-severe">Messages that looked severe got a second look</h3></div>
<p>Hard messages usually took longer than easy ones, except for judicial threats: the easy judicial threat took the longest of all six. When content looks clearly severe, people may spend extra time checking the AI's output before accepting it.</p>
{% include pp/bars.html chart=page.charts.time %}
</div>
<div class="pp-finding">
<div class="pp-finding-head"><span class="pp-n">4</span><h3 id="finding-usability">Easy to use is not the same as easy to trust</h3></div>
<p>Usability got the highest ratings (mean 4.27, SD 0.56), but comments said the hard part was interpreting the explanations, not using the controls. Education mattered: 83% of PhD holders rated the system "Excellent" or "Best Imaginable", while 50% of Bachelor's degree holders rated it "Good" or "Fair" (χ²(6, N=31) = 20.99, p &lt; 0.05). Gender, age and prior AI/ML experience had no significant effect.</p>
{% include pp/bars.html chart=page.charts.ratings %}
</div>
</div>

<details class="pp-more"><summary>See the paper's time and correlation charts</summary><div class="pp-more-body">
<div class="pp-figrow">
<figure><img src="{{ '/assets/img/blog/explaining-an-ai-moderator/fig2-interaction-time.png' | relative_url }}" alt="Bar chart of mean interaction time for the six messages: No-Threat easy 112.5 s, No-Threat hard 160.3 s, Judicial-Threat easy 183.2 s, Judicial-Threat hard 147.6 s, Non-Judicial-Threat easy 148.3 s, Non-Judicial-Threat hard 166.2 s, with significance brackets between pairs." loading="lazy"><figcaption>Mean interaction time for each of the six messages.</figcaption></figure>
<figure><img src="{{ '/assets/img/blog/explaining-an-ai-moderator/fig5-correlation.png' | relative_url }}" alt="Four by four heatmap of Spearman correlations among usability, trust, explainability, and moderation. Off-diagonal values: usability-trust 0.38, usability-explain 0.57, usability-moderation 0.72, trust-explain 0.49, trust-moderation 0.62, explain-moderation 0.66." loading="lazy"><figcaption>Spearman correlations among the four ratings.</figcaption></figure>
</div>
</div></details>

## Design implications

<div class="pp-use">
<div class="pp-use-card is-yes"><p class="pp-use-k">Do</p><ul><li><b>Keep explanations simple and local.</b> Highlight the words that matter and avoid clutter.</li><li><b>Treat latency as a design constraint.</b> The favorite method was also the slow one.</li></ul></div>
<div class="pp-use-card is-next"><p class="pp-use-k">Consider</p><ul><li><b>Hybrid explanations:</b> word highlights plus a lightweight visual overview.</li><li><b>Depth matched to risk:</b> a quick review for routine items, a deep review for critical or ambiguous ones.</li></ul></div>
<div class="pp-use-card is-no"><p class="pp-use-k">Avoid</p><ul><li><b>Raw attention maps on their own.</b> Pair them with plain-language legends and token filtering.</li><li><b>Unexplained disagreement</b> between methods that highlight different words.</li></ul></div>
</div>

## Limitations

<div class="pp-note"><p>The study had 31 participants and only two professional moderators, so the results may not hold for expert teams or large-scale operations. Message order and the mapping of method labels were fixed, which may have introduced order and framing effects. It was a single-session lab study, and LIME's latency was noted by participants but not quantified. The training data came mostly from far-right channels, which may skew predictions and increase false positives for some ideological groups. Future work includes cohorts of more than 50 moderators across platforms, randomized designs, and field deployments.</p></div>

## Study blueprint

How we designed, ran and analysed the study, in enough detail to follow or replicate it. The reference under each label points to the section and page of the paper. Hypotheses tagged *Inferred* are not stated in the paper; they follow from its goals and design.

{% include blueprints/explaining-an-ai-moderator.html %}

## Cite this paper

{% include pp/cite.html %}

<p class="pp-contact">Questions? Email Kamalakkannan Ravi at Kamalakkannan.Ravi [at] ucf.edu or Hemant Bhaskar Surale at hemant.surale [at] gmail.com.</p>

<p class="caption">Figures from the paper are reproduced under its CC BY 4.0 license.</p>
