---
title: "Vectors and the dot product"
date: 2026-09-10
course: MATH 221
tags: [vectors]
summary: "Geometric meaning of the dot product and how to compute angles."
math: true
project: "Weather Dashboard"
---

The dot product of $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$ is

$$
\mathbf{u} \cdot \mathbf{v} = \sum_{i=1}^{n} u_i v_i = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta
$$

So the angle between two vectors is $\theta = \arccos\left(\dfrac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}\right)$.

## Takeaways

- $\mathbf{u}\cdot\mathbf{v} = 0$ means the vectors are **orthogonal** (perpendicular).
- A positive dot product means they point in roughly the same direction.

*(This note is linked to a project with `project: "Weather Dashboard"` in its front matter, so it shows up on that project's page.)*
