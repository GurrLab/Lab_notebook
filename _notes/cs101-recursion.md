---
title: "Week 3: Recursion"
date: 2026-09-15
course: CS 101
tags: [python, recursion]
summary: "Base cases, recursive cases, and why the call stack matters."
---

## Key idea

A recursive function solves a problem by calling itself on a **smaller** version of the same problem.

Every recursive function needs:

1. **A base case**: the input small enough to answer directly.
2. **A recursive case**: break the problem down and call yourself.

```python
def countdown(n):
    if n == 0:          # base case
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)    # recursive case: smaller input
```

## Things I got wrong at first

- Forgetting the base case → `RecursionError: maximum recursion depth exceeded`.
- Not making the input smaller, so it never reaches the base case.

## Questions to ask in office hours

- [ ] When is recursion slower than a loop?
- [ ] What is tail-call optimization, and why doesn't Python do it?
