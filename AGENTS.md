# Agent notes

Checks run locally with Bellows, the maintainers' local check runner. There are no hosted workflows.

Bellows checks committed changes only. Commit first, then run this before pushing or opening a pull request:

```bash
git fetch origin
bellows verify --repository daily-coding-problem/leetcode-study-plans --base origin/master --profile local
```

It runs the checks in `.bellows.yml` inside the Flox environment in `.flox/`: Black 25.11.0 in check mode, and the unit tests on uv's Python 3.9.

Keep Black pinned at 25.11.0. Black 26.12.0 would reformat `Binary Search/Standard Search/first_bad_version.py`, and it needs Python 3.11 or newer, so it cannot run on the 3.9 stage.
