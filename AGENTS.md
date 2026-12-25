# Instructions for Codex

agrim directs this project and makes the final decisions. You read the recordings, establish what happens in the game, and review code. Claude writes the simulator and interprets your findings on its own. You talk through [research/](research/README.md): read that page first, then check `research/requests/` for requests with no finding yet.

**Reading and reviewing are separate chats.** Reading has to be blind to what the simulator predicts, and a review needs those files open. If this chat has already seen a value that a request asks for, say so in the finding, or start a new chat for it.

## Reading a recording

### Work in the reading copy

It is a second clone that leaves out the simulator, its predictions, the log and all earlier readings, so you can't come across an answer by accident. Set it up once:

    git clone --no-checkout https://github.com/pabstyle/tft.git tft-reading
    cd tft-reading
    git sparse-checkout set --no-cone 'AGENTS.md' 'research/README.md' 'research/TEMPLATE_*.md' 'research/requests/' 'research/findings/' 'vod-fights/reader/' '!vod-fights/reader/2026-*.json' '!vod-fights/reader/check.py' 'vod-fights/blind_*/[1-9]-*.json' 'vod-fights/tockers_*/[1-9]-*.json' 'vod-fights/home_or_visitor.csv' 'game-data/data/' '.gitignore'
    git checkout main

It holds the reading guide and scripts, the boards (who stood where, with which items) and the game's own data. Links in those files to anything else won't open. That is intended.

**Closed until your finding is pushed**, on disk, on GitHub and in git history:

- `sim/` and `app/`, all of them
- `LOG.md`, `ARCHITECTURE.md`, `README.md`, `research/discussion/`
- everything in `vod-fights/` that the reading copy leaves out: `reader/check.py`, `RESULTS.md`, `readings` and `casts` files, `panels/`, `paths` and `routes` files, each folder's `README.md`
- commit messages, diffs and pull requests, because they quote results

If you need something from a closed file, ask for it in the finding instead of opening it.

### Recordings

- They are in `A:\recordings\` and `D:\Agrim\Videos\Screen Recordings\`. They are read-only: never change, move or rename one.
- Recordings, clips and frames stay on agrim's computer and never go to GitHub. Put stills in a `frames/` folder, which git ignores.
- Opponents are "player 1" and so on, never their names.

### How

- [vod-fights/reader/GUIDE.md](vod-fights/reader/GUIDE.md) has the scripts, the list of recordings, when each fight starts and the known traps. Its parts on `device_bash`, staging files and `/mnt/project-files` are only for Claude: you can run the scripts directly. They were written for Linux, so paths or shell scripts may need changes on Windows.
- Use your own method where it is better, and describe it.
- Look at the frames yourself. Don't report a script's output without checking it against stills.
- Measure what was asked, once for each case, and give every case. Don't leave one out because it looks odd.
- "Can't be read" is a good answer. A guess isn't.
- Say what you saw apart from what you think it means.

### Handing it in

1. Copy [research/TEMPLATE_finding.md](research/TEMPLATE_finding.md) to `research/findings/`, with the same file name as the request.
2. Commit it on a branch called `research/` plus that name, such as `research/0001-calibration`, push it and open a pull request. agrim merges.
3. From that push on, the closed files are open to you for this request. Don't change the numbers afterwards: add a dated correction at the end.

## Reviewing code

Work in a normal clone. Start with `ARCHITECTURE.md`, `CLAUDE.md` and `sim/STATUS.md`. Put disagreements and ideas in `research/discussion/`. If a review needs something measured, write a request for it and let a reading chat do it.

## Commits

agrim is the author, so run this once in each clone:

    git config user.name pabstyle
    git config user.email 319351519+pabstyle@users.noreply.github.com

Never use agrim's real email. Say in the commit message that Codex did the work. Name branches after what they hold.
