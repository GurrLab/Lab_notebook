---
title: "RNA extraction: batch 1 (samples 1–16)"
date: 2026-11-12
course: "qPCR"
tags: [qPCR, RNA, extraction]
summary: "First extraction batch for the 10-gene panel. 15 of 16 samples passed QC."
project: "qPCR: 10-Gene Thermal Stress Panel"
---

> 🧪 **Example notebook post** with simulated numbers, showing a typical day's entry linked to a project.

## Plan
Extract RNA from gill samples 1–16 (randomized order, treatment-blind) with [kit].

## Setup
- Bench and pipettes wiped with RNaseZap; fresh filter tips
- Tissue: [20–30] mg per sample, bead-beaten [2 × 30 s]
- Eluted in 50 µL nuclease-free water

## QC results

| Sample | ng/µL | A260/280 | A260/230 | RIN | Pass? |
|---|---|---|---|---|---|
| S01 | 212 | 2.05 | 2.10 | 8.4 | ✅ |
| S02 | 188 | 2.03 | 1.95 | 8.1 | ✅ |
| S03 | 64 | 1.98 | 1.42 | 7.6 | ❌ low 260/230 |
| … | … | … | … | … | … |
| S16 | 241 | 2.06 | 2.12 | 8.9 | ✅ |

**15 / 16 passed.** Mean RIN 8.3.

## Problems / next time
- [ ] Re-extract S03. Likely guanidine carry-over, so add an extra wash step.
- [x] Store RNA at −80 °C in two aliquots to avoid repeated freeze–thaw

## Next
Batch 2 (samples 17–32) on Nov 14.
