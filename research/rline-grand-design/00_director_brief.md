# R!line Grand Design Brief

Started: 2026-07-01

## Mission

Explore R!line as a quiet pixel writing instrument built around uninterrupted writing.
The design process runs in three rounds with three groups, five agents per group.
Each agent writes one design-thinking document per round.

Minimum expected archive:

- 15 documents in round 1
- 15 documents in round 2
- 15 documents in round 3
- Director reviews after every round
- Final 1-2 recommended directions
- Extra synthesis review after final selection

## Core Philosophy

R!line is not a "pixel-style writing app." It is a writing instrument that protects the sentence while it is happening.

Internal principles:

- Protect the sentence in progress.
- Minimum interruption, maximum continuity.
- Pixel is not decoration. Pixel is a low-intrusion expression of technology as smallest unit: bit, code, frame, cursor, state.
- Claude-like means intelligent presence without occupation.
- Ichigo ichie means some ideas appear once; the tool must not break the moment.
- A writing interface should behave like a good keyboard: present through reliability, not spectacle.

## Color Semantics

- Cream: silence, writing air, default world.
- Graphite: primary structure, text, stable command.
- Silver: secondary structure, separators, metadata.
- Halo Cyan: motion, process, focus migration, system working quietly.
- Bianchi Blue: awakening, capture, active sentence, key confirmation.

## Forbidden Directions

- Arcade pixel UI.
- Retro game interface as default.
- Pixel fonts for body prose.
- Large background grids, particles, decorative loops.
- Mascot takeover.
- AI assistant occupying the main writing surface.
- Philosophy slogans inside the writing interface.
- Reward, gamification, streak, dopamine loops.
- Animation that changes body text position, line height, or the writing anchor.

## Round Structure

### Group A: Silence Interface

Focus: main editor, typography, layout, focus, low-noise UI, read/write modes.

### Group B: Pixel Motion System

Focus: pixel assets, state language, writing-depth animation, SRT timeline, save/sync feedback.

### Group C: Writing Instrument & Market Narrative

Focus: keyboard-first interaction, hardware metaphors, user journey, Steam-facing product narrative.

## Round 1 Goal

Diverge. Produce distinct directions, principles, visual language proposals, interaction hypotheses, and asset requests.

## Round 2 Goal

Converge around 1-2 selected foundations from Round 1. Turn them into concrete screen/state/component specifications.

## Round 3 Goal

Prototype-ready finalization. Define final 1-2 candidate design systems, acceptance criteria, risks, and implementation priorities.

## Rika / Asset Policy

Agents may propose pixel assets and write exact prompts.
Rika API execution is centralized by the director because:

- Rika currently limits concurrent generation jobs.
- Static Character/Item endpoints returned HTTP 500 during direct tests.
- The verified fallback path is `/generate` animation endpoint using local seed images, then frame extraction and local alpha cleanup.

No API keys should be written into any design document.

