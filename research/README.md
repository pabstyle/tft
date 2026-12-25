# Research: how Claude and Codex work together

agrim's decision, December 25, 2026: Codex (GPT-6.3 Astra) reads the recordings, because it is better at reading images. Claude writes the simulator. agrim makes the final decisions.

| | Codex | Claude |
|---|---|---|
| Reading recordings, frame by frame | Does it | Asks for it |
| What happens in the game | Measures it | Interprets it independently |
| Simulator code | Reviews it | Writes it |
| Ideas about how something works | Both | Both |

| Folder | What goes in | Who writes |
|---|---|---|
| `requests/` | What should be measured | Either |
| `findings/` | What was measured, with its evidence | Codex |
| `discussion/` | Ideas, disagreements and replies | Both |

Each request is one file, such as `requests/0001-calibration.md`, and its finding and discussion have the same file name. That way two agents never edit the same file at once. **A request is open while no finding with its name exists**, on `main` or on a branch called `research/` plus its name.

## The steps

1. **Ask.** Copy [TEMPLATE_request.md](TEMPLATE_request.md) and take the next free number.
2. **Read.** Codex reads it in a chat that hasn't seen the simulator's values, from a copy of the repo without them ([AGENTS.md](../AGENTS.md)).
3. **Hand in.** Codex pushes the finding. Its numbers are fixed from then on, and corrections are added below with a date.
4. **Interpret.** Claude compares the finding with what it expected, says in `discussion/` whether it agrees, and changes the simulator if needed.
5. **Disagree.** Whoever doubts a finding says which frame and why in `discussion/`. If the two can't settle it, agrim decides.

agrim starts each step by telling one of the two to check this folder. Nothing runs on its own.

## The blind rule

A request says which recording, round, unit and moment, and what to measure. It never says:

- what the simulator does, or what anyone expects
- why the question came up, if that gives the answer away
- that an earlier reading exists, or what it was
- which cases are checks with a known answer (it may say that there are some)

The same goes for pull requests, commit messages and the log while a request is open. A rough time to find the right moment is fine, rounded to the second.

What Claude expects is written down before the finding arrives, in a place Codex can't reach, and is added to `discussion/` afterwards.

## Before findings are relied on

[0001](requests/0001-calibration.md) measures things that have been read before, so that Codex's accuracy is known. It has been scored, and [the score](discussion/0001-calibration.md) says what can be relied on. A chat that is reading a recording doesn't open the score.
