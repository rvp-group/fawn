<div align="center">

<h1>FAWN</h1>

<h3>Future-Aligned World-Model Navigation</h3>

**Shunmei&nbsp;Dong**&emsp;**Kristjan&nbsp;Jurij&nbsp;Tarantelli**&emsp;**Simone&nbsp;Ferrari**&emsp;**Giorgio&nbsp;Grisetti**&emsp;**Luca&nbsp;Di&nbsp;Giammarino**

Sapienza University of Rome

<br>

<a href="https://rvp-group.github.io/fawn/#mp3d"><img src="https://img.shields.io/badge/Interactive_demo-1F4F86?style=for-the-badge" alt="Interactive demo"></a>&nbsp;&nbsp;<a href="https://rvp-group.github.io/fawn/"><img src="https://img.shields.io/badge/Project_page-1E1E1E?style=for-the-badge" alt="Project page"></a>&nbsp;&nbsp;<a href="https://arxiv.org/abs/2612.14854"><img src="https://img.shields.io/badge/arXiv-2612.14854-B31B1B?style=for-the-badge" alt="arXiv 2612.14854"></a>

<br>

Code and pretrained checkpoints coming soon.

</div>

<br>

<p align="center"><img src="docs/assets/teaser.jpg" alt="FAWN in a Matterport3D home: from the last four views and a goal image, a goal-conditioned world model predicts future latent states, which are decoded into waypoints; the robot drives to the third waypoint and re-plans." width="100%"></p>

**FAWN predicts navigation waypoints directly from future latent visual states.** From recent observations and a goal image, a goal-conditioned world model predicts future latent states, which are decoded into waypoints. The robot drives only to the third predicted waypoint, then uses its new observation to re-plan.

## Abstract

Image-goal visual navigation requires predicting navigation trajectories toward visually specified targets while generalizing across diverse environments. Existing navigation world models often rely on future visual generation and candidate trajectory evaluation, introducing substantial computational overhead. In this paper, we propose FAWN (Future-Aligned World-Model Navigation) to directly predict navigation waypoints from future latent visual states. Given a goal image and a history of visual observations, a goal-conditioned transition model and an autoregressive forward model predict future latent representations without explicit action inputs or RGB reconstruction. A future-aligned decoder then maps each future latent state to its corresponding waypoint, directly connecting visual dynamics prediction with navigation trajectory generation. The framework is jointly trained using waypoint supervision and latent future prediction objectives. FAWN achieves competitive or superior performance across diverse benchmarks, generalizing effectively to the unseen EgoWalk dataset. In zero-shot closed-loop navigation on Habitat MP3D, it raises success rates at the 1 m and 0.2 m thresholds by about 11 and 30 percentage points over the strongest world-model baseline, RAE-NWM, while running about 8,300× faster.

## Citation

```bibtex
@misc{dong2026fawn,
  title         = {FAWN: Future-Aligned World-Model Navigation},
  author        = {Dong, Shunmei and Tarantelli, Kristjan Jurij and Ferrari, Simone and Grisetti, Giorgio and Di Giammarino, Luca},
  year          = {2026},
  eprint        = {2612.14854},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV}
}
```
