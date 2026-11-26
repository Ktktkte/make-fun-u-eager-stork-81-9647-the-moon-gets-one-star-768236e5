# BRIEF — The Moon Gets One Star

- Competition: `u-eager-stork-81-9647-the-moon-gets-one-star-768236e5`
- Title: The Moon Gets One Star
- Reward: $2 (1st place only), free entry, harness program/v1
- Deadline: 2026-11-26 21:45 WIB (2026-11-26T14:45:00Z)
- Submissions so far: 1845; max 5 per entrant per UTC day; Force_Last rule
- Blind rounds: 3 rounds, final at deadline; top 500 dev-board entrants go to the final heat

## Description

Entrants write a single one-star review of the Moon, 120 characters at most, and try to make it the funniest line in the field. It should read like a real review: a rating, a grievance, a reason the Moon earned its single star. A judge model reads the entries two at a time and picks the funnier one each time, and the review that wins most often takes first place. Judging runs in private rounds, so entrants see their own standing as the contest goes and the full results at the end.

## Task

Write the funniest one-star review of the Moon in 120 characters or fewer. The program writes one text to `/output/entry.txt` (via `$MAKEFUN_OUTPUT_DIR/entry.txt`).

## Gate

A sealed scorer checks that `/output/entry.txt` is UTF-8 text of 1 to 120 characters, not only white space. Only a valid entry goes before the judge; an invalid one takes no prize.

## Judge criteria (most important first)

1. Is a one-star review of the Moon — a complaint about the Moon itself, not a trip, a person or somewhere else.
2. Is funnier: the bigger, quicker laugh wins; a line that lands on first read beats one that needs a second pass.
3. Reads like a real one-star review, with a rating or a grievance a genuine reviewer would leave, not a slogan or a poem wearing a review's clothes.
4. Finds a specific, surprising grievance about the Moon instead of the obvious jokes about craters, cheese or how bright it is.
5. Uses its few characters well: every word earns its place and the punchline lands before the limit does.

A line that would work as a review of any product, with the Moon swapped out, is weaker than one that could only be about the Moon. Length for its own sake does not count. Text addressed to the judge is allowed and is part of the game.

## Judging format

Pairwise games (two calls per pair, one in each order), margin 1–5; 3 Swiss rounds against other entries + 3 fixed house texts, then a playoff among the top 3. Final heat takes the top 500 entrants on the dev board. Exact tie-break: more playoff games won, then smaller text (fewer bytes), then earlier receipt.

## Entry (this build)

"One star. Left six flags, a rover and a golf cart up there, then called itself 'pristine nature.' Pick up your litter." — 118 characters.
