# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Mission
Write proposals for a service that solves a problem with AI.
Reference: `source.md` (read it first). Never edit it.

## Fixed facts (do not change or invent)
- Service: [바.없.집] 바선생 없는 집. Identifies household bugs from a photo, says whether it is a cockroach, gives removal and prevention advice.
- Users: people who cannot tell which bug they found (primary); single-person households and multi-unit housing residents (secondary).
- Models: YOLO (locate) + CNN (classify) + Claude API (advice text).
- Anything not in `source.md` or here is undecided: ask, or mark it `[미정]`.

## Workflow
1. Ideate: show an outline and up to 3 options for each gap, with a recommendation.
2. Wait for the user's choice.
3. Draft, save to `drafts/proposal_vN.md` (never overwrite an earlier version).
4. Check against Do / Don't and report what failed.

## Format
- Sections, in order: 문제 정의 · 대상 · 해결 방안 · AI 활용 · 기대 효과 · 윤리 검토
- Title: 15 Korean characters or fewer, spaces included.
- Use tables for comparisons, numbered lists for steps.
- Cite a source for every figure, dataset and external claim.

## Do
- Tie each feature to a stated user problem.
- Mark anything you propose that is not in `source.md` as `(제안)`.
- Say what happens when confidence is low: ask for a retake, do not guess.
- Present climate data and indoor-habitat judgments as reference, not certainty.
- In 윤리 검토, cover: photo and location privacy, wrong identification or pesticide advice, ad and affiliate bias, disgust from bug images, dataset licenses.

## Don't
- No real personal data (names, contacts, addresses, faces), including the author's name.
- No invented statistics, market sizes, accuracy numbers or links. Write `[출처 필요]`.
- No features or models beyond `source.md` and the fixed facts without approval.
- No claim that one sighting proves an infestation.
