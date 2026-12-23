# Credits and design references

## Included software

- **pdf.js** (Mozilla), Apache 2.0. Shows the lecture slides inside the app. Its fonts, image decoders and licences are in `app/public/pdfjs/`.
- **Kokoro-82M** (hexgrad), Apache 2.0. Neural voice used by `app/scripts/narrate.py` to record the lab narration ahead of time. The model itself is not shipped.
- **Atlas** (Gruenstein, Schneider, Hirschfeld, Cherna, 2019), MIT. Framing the loss surface around the optimum and the path, the projected contour map and the path coloured by step in Lab 2.1. Licence: `third_party/atlas/LICENSE`.
- **Firebase JavaScript SDK** (Google), Apache 2.0. Optional sign-in and synced progress.

## Course sources

- Slides: the instructor's own lecture files. They are shown as they are in the slide panel; the figures and animations beside them are our own.
- Reading: Goodfellow, Bengio & Courville, *Deep Learning*, and Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 4th ed. Cited by section and page; the books are not included.
- History notes in the Math Engine link to the source they were checked against.
- Videos and simulation sites are linked or embedded, never copied.
- The SOC data (30 days of log volume and alerts) and the SOC case are made up for this course.

## Design references for the labs

Prismind's labs are original code written for this project. The following open projects and
explainers shaped their designs. Where code was adapted, the project is listed under "Included software"
above and its licence file is in `third_party/`; nothing else here contains their code.

| Project | Licence | What Prismind learned from it |
|---|---|---|
| TensorFlow Playground (Smilkov, Carter et al.) | Apache 2.0 | Live training with a decision surface (lab 5.3) |
| Transformer Explainer (Poloclub, Georgia Tech) | MIT | Attention as search, temperature on next-token bars (7.2, 7.4) |
| LLM Visualization (Brendan Bycroft) | MIT | Step-through of a GPT's operations in 3D (7.4) |
| TensorSpace | Apache 2.0 | Feature maps stacked in 3D (5.2) |
| CNN Explainer (Poloclub) | MIT | Sliding kernel tied to its output cell (5.2) |
| Harley's CNN node-link view | not stated | Draw-and-watch interaction (5.2) — inspiration only |
| AnimatedLLM | MIT | Beginner step script for generation (7.4) |
| GAN Lab (Poloclub / Google) | Apache 2.0 | Generator points moving over a discriminator surface (9.3) |
| Diffusion Explainer (Poloclub) | MIT | Denoising timeline (10.4) |
| Embedding Projector (Google) | not stated | Words as points in 3D, neighbours (7.3) — inspiration only |
| BertViz (Jesse Vig) | Apache 2.0 | Attention line view (7.2) |
| Tiktokenizer | MIT | Token boundaries shown on text (7.4) |
| MLU-Explain (AWS) | text CC BY-SA 4.0, code modified MIT | Tree/forest chapters (4.1, 4.2) — no text reused |
| REINFORCEjs (Andrej Karpathy) | MIT | Gridworld with values and policy (8.2, 8.3) |
| LSTM gates playground (Nipun Batra) | not stated | Gate presets (7.1) — inspiration only |
| adversarial.js (Kenny Song) | not stated | Attack picker (9.1) — inspiration only |
| AI Prompt CTF (c-goosen) | MIT | Levels of prompt-injection defence (10.3) |
| Red Blob Games (Amit Patel) | articles © author | Frontier and came-from arrows (8.1) — inspiration only |
| Bartosz Ciechanowski | articles © author | Explanatory 3D style — inspiration only |
| 3Blue1Brown, StatQuest, Illustrated LSTM | © authors | Storyboards only; videos are embedded, not copied |
