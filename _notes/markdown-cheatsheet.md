---
title: "Markdown cheat sheet"
date: 2026-09-02
course: Meta
tags: [start-here, reference]
summary: "Everything you can write in a note: headings, lists, code, tables, math, images."
math: true
---

## Text

**Bold**, *italic*, ~~strikethrough~~, `inline code`, and [a link](https://github.com).

> Blockquotes are great for definitions or quotes from the textbook.

## Lists

- Bullet point
  - Nested bullet
1. Numbered
2. List

- [x] Checklists work too
- [ ] Unchecked item

## Code

```python
def fib(n):
    """Return the n-th Fibonacci number."""
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

## Tables

| Big-O | Name | Example |
|---|---|---|
| O(1) | Constant | Array index |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Loop over a list |

## Math

Add `math: true` to the front matter, then write LaTeX inline like $e^{i\pi} + 1 = 0$ or as a block:

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$

## Images

Put the image in `assets/img/` and reference it:

```markdown
![Diagram of a linked list](/assets/img/linked-list.png)
```

## Headings

Use `##` for sections and `###` for subsections. The title at the top comes from the front matter, so skip `#`.
