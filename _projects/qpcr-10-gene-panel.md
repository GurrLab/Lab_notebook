---
title: "qPCR: 10-Gene Thermal Stress Panel"
status: active            # idea | active | paused | done  (see _config.yml)
summary: "Gene expression of 10 stress-response targets in oyster gill after heat stress, from RNA extraction to manuscript methods."
start: 2026-10-01
due: 2027-03-15
tags: [qPCR, gene-expression, methods]
repo: "https://github.com/your-username/qpcr-thermal-panel"
demo: ""
tasks:
  # --- 1. Planning ---
  - name: "Sample inventory and extraction randomization sheet"
    done: true
  - name: "Choose 10 targets + 3 candidate reference genes"
    done: true
  # --- 2. RNA extraction & QC ---
  - name: "Extract RNA, batch 1 (samples 1–16)"
    done: true
  - name: "Extract RNA, batch 2 (samples 17–32)"
    done: true
  - name: "QC: NanoDrop purity + RIN on all samples"
    done: true
  # --- 3. cDNA ---
  - name: "DNase treatment and cDNA synthesis (+ no-RT controls)"
    done: true
  # --- 4. Primer validation ---
  - name: "Standard curves: efficiency, R², melt curves for 13 primer pairs"
    done: true
  - name: "Select reference genes (geNorm / NormFinder)"
    done: true
  # --- 5. qPCR runs ---
  - name: "Plate layouts with inter-plate calibrator"
    done: true
  - name: "Run plates 1–5 (10 targets + 2 references)"
    done: true
  # --- 6. Analysis ---
  - name: "Cq QC: replicate SD, NTC, no-RT checks"
    done: true
  - name: "Efficiency-corrected relative expression in R"
    done: true
  - name: "Preliminary figures (fold change, primer efficiency)"
    done: true
  - name: "Final statistics with FDR correction"
    done: false
  # --- 7. Writing & sharing ---
  - name: "Draft methods section"
    done: true
  - name: "PI review of methods and figures"
    done: false
  - name: "Archive raw Cq files + R scripts (OSF / Zenodo)"
    done: false
  - name: "Write results paragraph"
    done: false
---

> 🧪 **This is an example project.** It shows how to track a full qPCR workflow in your notebook, from
> extractions to a draft methods section. Sample sizes, genes, and all numbers are **placeholders and
> simulated data**. Replace them with your own. Text in `[square brackets]` marks things to fill in.

## Goal

Measure how acute heat stress changes the expression of **10 stress-response genes** in
[species, e.g. Pacific oyster *Crassostrea gigas*] gill tissue, and produce publication-ready figures and a
methods section that follows the [MIQE guidelines](https://doi.org/10.1373/clinchem.2008.112797).

**Hypothesis:** heat-shock and oxidative-stress genes (*hsp70*, *hsp90*, *grp78*, *sod*) are upregulated after
heat stress, while apoptosis and immune genes show smaller or no changes.

## Experimental design

| Factor | Detail |
|---|---|
| Treatments | Control ([15] °C) vs. heat stress ([28] °C for [6] h) |
| Replication | *n* = [16] individuals per treatment → [32] samples |
| Tissue | Gill, flash-frozen in liquid N₂, stored at −80 °C |
| Technical replicates | Triplicate qPCR wells per sample per gene |
| Controls | No-template control (NTC) and no-RT control on every plate; inter-plate calibrator (IPC) |

## Gene targets

| Gene | Function group | Role in this study | Primer source |
|---|---|---|---|
| *hsp70* | Heat shock | Target | [Reference / designed] |
| *hsp90* | Heat shock | Target | [ ] |
| *grp78* | ER stress | Target | [ ] |
| *sod* | Oxidative stress | Target | [ ] |
| *cat* | Oxidative stress | Target | [ ] |
| *gpx1* | Oxidative stress | Target | [ ] |
| *bax* | Apoptosis | Target | [ ] |
| *bcl2* | Apoptosis | Target | [ ] |
| *casp3* | Apoptosis | Target | [ ] |
| *tlr4* | Immunity | Target | [ ] |
| *ef1a* | Translation | Reference ✅ | [ ] |
| *rpl7* | Ribosomal protein | Reference ✅ | [ ] |
| *gapdh* | Glycolysis | Candidate reference ❌ (failed efficiency) | [ ] |

Primer sequences, amplicon lengths and accession numbers live in `primers.csv` in the project repo.

---

## Workflow

### 1. Planning
- Randomize extraction order across treatments, so a bad batch doesn't line up with one treatment.
- Label tubes with sample IDs only (no treatment), so extractions are done blind.

### 2. RNA extraction & quality control
- **Method:** [TRIzol / column kit, e.g. "Zymo Quick-RNA Miniprep"], [20–30] mg tissue, bead homogenization.
- **QC thresholds** (flag and re-extract if a sample fails):

  | Check | Instrument | Pass |
  |---|---|---|
  | Concentration | NanoDrop / Qubit | ≥ [50] ng/µL |
  | Purity A260/280 | NanoDrop | 1.8 – 2.1 |
  | Purity A260/230 | NanoDrop | ≥ 1.8 |
  | Integrity (RIN / RINe) | Bioanalyzer / TapeStation | ≥ [7] |

- Daily details go in notebook posts linked to this project (see **Related notes** below).

### 3. DNase treatment & cDNA synthesis
- [1] µg RNA per sample, DNase-treated with [kit].
- Reverse transcription with [kit] in [20] µL reactions, plus a **no-RT control** for every sample batch.
- Dilute cDNA [1:10] for qPCR. Make a pooled cDNA for standard curves and the inter-plate calibrator.

### 4. Primer validation
- 5-point, [4]-fold dilution series of pooled cDNA, run in triplicate.
- **Accept a primer pair if:** efficiency 90–110 %, R² ≥ 0.98, single melt-curve peak, single band on a gel.
- Rank candidate reference genes for stability with geNorm *M* and NormFinder. Use the **two most stable**.

### 5. qPCR runs
- [SYBR Green master mix], [10] µL reactions, [384]-well plates on a [instrument, e.g. QuantStudio 5].
- Cycling: 95 °C 2 min; 40 × (95 °C 15 s, 60 °C 1 min); melt curve 60 → 95 °C.
- **Plate layout rule:** all samples for one gene on the same plate where possible. Otherwise include the IPC
  on every plate and correct for it.

### 6. Analysis
- **Cq QC:** drop a technical replicate if it differs from the other two by > 0.5 cycles. Re-run a sample if
  its replicate SD > 0.3. NTC must be undetermined or Cq > 35. No-RT controls must be ≥ 5 cycles later than
  the matching sample.
- **Relative expression:** efficiency-corrected (Pfaffl) method, normalized to the geometric mean of
  *ef1a* and *rpl7*. Fold change is reported as log₂.

```r
# Efficiency-corrected relative expression (sketch)
library(dplyr)
cq <- read.csv("data/cq_clean.csv")         # sample, treatment, gene, cq (mean of technical reps)
eff <- read.csv("data/primer_efficiency.csv") # gene, E (e.g. 1.95 for 95%)

rel <- cq |>
  left_join(eff, by = "gene") |>
  group_by(gene) |>
  mutate(dcq = mean(cq[treatment == "control"]) - cq,   # ΔCq vs. control mean
         rq  = E ^ dcq) |>                              # relative quantity
  ungroup()

ref <- rel |> filter(gene %in% c("ef1a", "rpl7")) |>
  group_by(sample) |> summarise(nf = exp(mean(log(rq))))  # geometric mean = normalization factor

expr <- rel |> filter(!gene %in% c("ef1a", "rpl7", "gapdh")) |>
  left_join(ref, by = "sample") |>
  mutate(log2fc = log2(rq / nf))
```

### 7. Writing & sharing
- Draft methods below. Results paragraph once final statistics are done.
- Archive raw instrument exports, cleaned Cq tables, and R scripts with a DOI before submission.

---

## Preliminary results

> ⚠️ **Simulated example data**, generated to show what this section can look like.

![Dot plot of log2 fold change with 95% confidence intervals for 10 genes. hsp70, hsp90, grp78 and sod are upregulated; the other six are not different from zero.]({{ '/assets/img/projects/qpcr/fig1-fold-change.png' | relative_url }})

**Figure 1.** Heat stress increased expression of *hsp70* (≈ 8-fold, log₂FC ≈ 3.1), *hsp90*, *grp78*
and *sod*. The 95 % CIs for *cat*, *gpx1*, *bax*, *bcl2*, *casp3* and *tlr4* overlap zero.

![Primer amplification efficiencies for 13 primer pairs. All fall within 90–110% except gapdh at about 87%.]({{ '/assets/img/projects/qpcr/fig2-primer-efficiency.png' | relative_url }})

**Figure 2.** All target and reference primers passed except *gapdh* (≈ 87 %), which was dropped as a reference gene.

**Next:** final models with FDR correction across the 10 genes, then PI review.

---

## Draft methods section

> ✏️ Written in manuscript style so it can be pasted into a draft. Fill in every `[bracket]`, and check
> against the MIQE checklist before submission.

**Sample collection.** Adult [species] ([shell length, mean ± SD] mm) were obtained from [source] and
acclimated at [15] °C for [14] d. Individuals were randomly assigned to a control ([15] °C) or heat-stress
([28] °C) treatment for [6] h (*n* = [16] per treatment). Gill tissue was dissected, flash-frozen in liquid
nitrogen, and stored at −80 °C until extraction.

**RNA extraction and quality control.** Total RNA was extracted from [20–30] mg of gill tissue using
[kit, manufacturer] following the manufacturer's protocol, with bead homogenization ([instrument, settings]).
Extraction order was randomized across treatments. RNA concentration and purity were measured on a
[NanoDrop One, Thermo Fisher Scientific], and integrity was assessed on a [Agilent 4200 TapeStation].
All samples met the following criteria: A260/280 of 1.8–2.1, A260/230 ≥ 1.8, and RIN ≥ [7]
(mean RIN ± SD = [x.x ± x.x]).

**cDNA synthesis.** Genomic DNA was removed with [DNase kit], and [1] µg of total RNA was reverse transcribed
using [RT kit] in a [20] µL reaction. No-reverse-transcriptase controls were prepared for each batch.
cDNA was diluted [1:10] in nuclease-free water before qPCR.

**Primer design and validation.** Primers for ten target genes (*hsp70*, *hsp90*, *grp78*, *sod*, *cat*,
*gpx1*, *bax*, *bcl2*, *casp3*, *tlr4*) and three candidate reference genes (*ef1a*, *rpl7*, *gapdh*) were
[designed in Primer3 / obtained from Author et al. (Year)] (Table S1). Amplification efficiency was determined
from a five-point, [4]-fold dilution series of pooled cDNA. Primer pairs were accepted if efficiency was
90–110 %, R² ≥ 0.98, and the melt curve showed a single peak. *gapdh* (efficiency [87] %) did not meet these
criteria and was excluded. Reference gene stability was evaluated with geNorm and NormFinder, and *ef1a* and
*rpl7* were selected as the most stable pair.

**Quantitative PCR.** Reactions ([10] µL) contained [5] µL [SYBR Green master mix], [400] nM of each primer,
and [2] µL of diluted cDNA. Reactions were run in technical triplicate on a [QuantStudio 5, Applied Biosystems]
with the following conditions: 95 °C for 2 min; 40 cycles of 95 °C for 15 s and 60 °C for 1 min; followed by
a melt curve from 60 to 95 °C. Each plate included no-template controls, no-RT controls, and an inter-plate
calibrator. Technical replicates differing by more than 0.5 cycles were removed.

**Data analysis.** Relative expression was calculated with the efficiency-corrected method (Pfaffl 2001),
normalized to the geometric mean of *ef1a* and *rpl7*, and expressed as log₂ fold change relative to the
control mean. Differences between treatments were tested for each gene with [linear models on ΔCq / Welch's
*t*-tests] in R v[4.x] (R Core Team [Year]), and *p*-values were adjusted across the ten genes using the
Benjamini–Hochberg false discovery rate. Significance was set at *q* < 0.05.

**Data availability.** Raw Cq data, primer information, and analysis scripts are available at [OSF / Zenodo DOI].

---

## Log

**Nov 24.** Preliminary figures done. *gapdh* failed efficiency, so I'm normalizing to *ef1a* + *rpl7* only.

**Nov 19.** Ran plates 1–5. One NTC on plate 3 amplified at Cq 36.8 (*tlr4*). Melt peak differs from the
product, so it's a primer dimer. Noted, not re-run.

**Nov 12.** RNA extraction batch 1. See the linked note for QC numbers.

**Oct 01.** Project started. Finalized the gene list with Dr. Gurr.

## Resources

- Bustin et al. (2009) *The MIQE guidelines.* [doi:10.1373/clinchem.2008.112797](https://doi.org/10.1373/clinchem.2008.112797)
- Pfaffl (2001) *A new mathematical model for relative quantification in real-time RT-PCR.* [doi:10.1093/nar/29.9.e45](https://doi.org/10.1093/nar/29.9.e45)
- Lab protocols: [GurrLab Onboarding](https://gurrlab.github.io/Onboarding/)
