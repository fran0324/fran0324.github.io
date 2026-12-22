---
title: Formatting example
date: 2026-12-22
description: A reference for writing posts, with an equation, code and a footnote.
draft: true
---

This file is a reference, not a post. It has `draft: true` at the top, so it is
never published. To publish a note, add a file next to this one with a `title`,
a `date` and a `description`, and leave `draft` out.

## An equation

Wrap LaTeX in double dollar signs on its own line for a displayed equation:

$$
\tau \frac{d\mathbf{x}}{dt} = -\mathbf{x} + W \tanh(\mathbf{x}) + \mathbf{b}
$$

Single dollar signs keep it inside the sentence, as in $\tau = 1$ and
$\mathbf{b} = 0$. To write an actual dollar sign, put a backslash before it: \$5.

Matrices work too:

$$
W = \begin{pmatrix} 1.6 & -2.2 \\ 2.2 & 1.6 \end{pmatrix}
$$

Linearizing this two-unit recurrent network at the origin gives eigenvalues
$0.6 \pm 2.2i$, an unstable spiral, and because $\tanh$ saturates the
trajectories stay bounded and settle onto a limit cycle.[^1]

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
