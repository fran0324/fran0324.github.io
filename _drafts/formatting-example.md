---
title: Formatting example
description: A reference for writing posts, with an equation, code and a footnote.
---

This file is a reference, not a post. Nothing in `_drafts/` is published on the site.
To publish a note, create a file in `_posts/` named `YYYY-MM-DD-some-title.md`
with the same three lines at the top (`title`, `description`, and the `---` fences).

## An equation

Wrap LaTeX in double dollar signs. On its own line it becomes a displayed equation:

$$
\tau \frac{d\mathbf{x}}{dt} = -\mathbf{x} + W \tanh(\mathbf{x}) + \mathbf{b}
$$

Inside a sentence it stays inline, as in $$\tau = 1$$ and $$\mathbf{b} = 0$$. Matrices work too:

$$
W = \begin{pmatrix} 1.6 & -2.2 \\ 2.2 & 1.6 \end{pmatrix}
$$

This is the network drawn on the home page. Linearizing at the origin gives
eigenvalues $$0.6 \pm 2.2i$$, an unstable spiral, and because $$\tanh$$ saturates
the trajectories stay bounded and settle onto a limit cycle.[^1]

## Some code

```python
import numpy as np

W = np.array([[1.6, -2.2],
              [2.2,  1.6]])

def step(x, dt=0.02):
    """One Euler step of dx/dt = -x + W tanh(x)."""
    return x + dt * (-x + W @ np.tanh(x))
```

[^1]: A footnote. In two dimensions this follows from the Poincaré–Bendixson theorem: a bounded trajectory that does not approach a fixed point must approach a periodic orbit.
