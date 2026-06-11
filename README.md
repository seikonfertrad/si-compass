# SI Compass

Theory of change & bet assessment tool for the [Simon Institute for Longterm Governance](https://simoninstitute.ch).

A single self-contained HTML file — no build step, no dependencies, no backend. Open `index.html` in any browser, or serve it from any static host.

## What it does

- **Theory of change map** — bets → intermediate goals → outcomes → mission, with traceable causal paths. Goal contributions feed directly into scoring.
- **Multi-participant scoring** — each person scores six criteria per bet independently; team views aggregate by mean or median.
- **Divergence analysis** — dot plot of per-person totals, a disagreement queue of the widest bet × criterion splits, and contested-bet ranking. Built for structured disagreement, not premature consensus.
- **Portfolio view** — FTE capacity line, goal-coverage check (orphaned goals = holes in the theory of change), impact-vs-cost scatter.
- **Method guide** — a 60–90 min agenda for running the quarterly check-in, with kill-criteria discipline.

## Collaboration

State persists in each browser's `localStorage`. To work asynchronously:

1. Each colleague opens the tool (hosted URL or local file), enters their name on first visit, and scores.
2. They export their state (Method tab → *Export state*).
3. One maintainer merges the JSON exports (Method tab → *Merge colleague's export*). Merging unions participants, scores, and proposed opportunities; it never overwrites the maintainer's own data.
4. Export the merged state and file it with the meeting notes — quarter-over-quarter diffs show how beliefs moved.

## Hosting / embedding

Any static host works. To embed on a website:

```html
<iframe src="/si-compass/index.html" style="width:100%;height:100vh;border:0"></iframe>
```

Note: each browser keeps its own local state. The merge workflow above is the synchronization mechanism; there is deliberately no server.

## License

MIT
