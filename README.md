<div align="center">

<h1>FAWN</h1>

<h3>Future-Aligned World-Model Navigation</h3>

**Shunmei&nbsp;Dong**&emsp;**Kristjan&nbsp;Jurij&nbsp;Tarantelli**&emsp;**Simone&nbsp;Ferrari**&emsp;**Giorgio&nbsp;Grisetti**&emsp;**Luca&nbsp;Di&nbsp;Giammarino**

Sapienza University of Rome

<br>

<a href="https://rvp-group.github.io/fawn/#mp3d"><img src="https://img.shields.io/badge/Interactive_demo-1F4F86?style=for-the-badge" alt="Interactive demo"></a>&nbsp;&nbsp;<a href="https://rvp-group.github.io/fawn/"><img src="https://img.shields.io/badge/Project_page-1E1E1E?style=for-the-badge" alt="Project page"></a>&nbsp;&nbsp;<img src="https://img.shields.io/badge/arXiv-coming_soon-B31B1B?style=for-the-badge" alt="arXiv coming soon">

<br>

Code coming soon.

</div>

<br>

<p align="center"><img src="docs/assets/teaser.gif" alt="FAWN re-plans in a Matterport3D home: at each step it imagines eight future latent states, decodes one waypoint from each, and drives to the third waypoint." width="100%"></p>

**FAWN predicts navigation waypoints directly from future latent visual states.** It generates no images and searches no candidate paths. At each step it imagines eight future latent states, decodes one waypoint from each, drives to the third waypoint, and re-plans.

## Abstract

Image-goal visual navigation requires predicting navigation trajectories toward visually specified targets while generalizing across diverse environments. Existing navigation world models often rely on future visual generation and candidate trajectory evaluation, introducing substantial computational overhead. In this paper, we propose FAWN (Future-Aligned World-Model Navigation) to directly predict navigation waypoints from future latent visual states. Given a goal image and a history of visual observations, a goal-conditioned transition model and an autoregressive forward model predict future latent representations without explicit action inputs or RGB reconstruction. A future-aligned decoder then maps each future latent state to its corresponding waypoint, directly connecting visual dynamics prediction with navigation trajectory generation. The framework is jointly trained using waypoint supervision and latent future prediction objectives. FAWN achieves competitive or superior performance across diverse benchmarks, generalizing effectively to the unseen EgoWalk dataset. In zero-shot closed-loop navigation on Habitat MP3D, it raises success rates at the 1 m and 0.2 m thresholds by about 11 and 30 percentage points over the strongest world-model baseline, RAE-NWM, while running about 8,300× faster.

## Citation

```bibtex
@article{dong2026fawn,
  title  = {FAWN: Future-Aligned World-Model Navigation},
  author = {Dong, Shunmei and Tarantelli, Kristjan Jurij and Ferrari, Simone and Grisetti, Giorgio and Di Giammarino, Luca},
  year   = {2026}
}
```
