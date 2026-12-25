<h1>
  <img src="brand/logo.svg" width="44" height="44" align="absmiddle" alt=""> LeetCode Study Plan Solutions
</h1>

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.gif" width="800" alt="LeetCode Study Plan Solutions: Binary Search in Python, each solution with its own test, in six sections from Standard Search to Math.">
  </picture>
</p>

<p>
  <a href="Binary%20Search"><img src="https://img.shields.io/badge/Python-code-DDD7F4?style=flat-square&labelColor=211B42&logo=python&logoColor=DDD7F4" alt="Written in Python"></a>
  <a href="#test"><img src="https://img.shields.io/badge/unittest-tests-DDD7F4?style=flat-square&labelColor=211B42" alt="Tested with unittest"></a>
  <a href="pyproject.toml"><img src="https://img.shields.io/badge/Black-format-DDD7F4?style=flat-square&labelColor=211B42" alt="Formatted with Black"></a>
  <a href=".flox/env/manifest.toml"><img src="https://img.shields.io/badge/Flox-dev%20env-DDD7F4?style=flat-square&labelColor=211B42" alt="Checked with Flox"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/PolyForm%20Shield%201.0.0-license-DDD7F4?style=flat-square&labelColor=211B42" alt="PolyForm Shield 1.0.0 license"></a>
</p>

This is a repository that contains solutions to 📚 [LeetCode's Study Plans](https://leetcode.com/studyplan).

## Folder Structure

The repository is organized based on the study plans from LeetCode.

- <img src="https://github.com/user-attachments/assets/0b70acb4-2bd5-4fee-8cae-44c3b04a7052" width="25px"> [Binary Search](https://leetcode.com/studyplan/binary-search) is found in [Binary Search/](Binary%20Search)

## Prerequisites

- Python 3.9 or above should be installed.
- Some problems may require [LeetCode Premium](https://leetcode.com/subscribe).
- Only for the Bellows check in the Test section: [Flox](https://flox.dev) and Bellows, the maintainers' local check runner. That check fetches [Black](https://black.readthedocs.io/en/stable/) 25.11.0 itself.

## Test

Clone the repository:

```bash
git clone https://github.com/daily-coding-problem/leetcode-study-plans
```

Change directories into the repository:

```bash
cd leetcode-study-plans
```

Execute tests:

```bash
python -m unittest discover -s . -p "*.py"
```

- `-s`: Specifies the start directory for discovery (`.` means the current directory)
- `-p`: Specifies the pattern of Python files to search for tests (in this case `*.py` meaning all `.py` files)

The maintainers also run the format check and the unit tests with Bellows, their local check runner. Bellows checks committed changes only, so commit first. Refresh `origin/master`, then run:

```bash
git fetch origin
bellows verify --repository daily-coding-problem/leetcode-study-plans --base origin/master --profile local
```

The command runs the two checks in `.bellows.yml` inside the Flox environment in `.flox/`:

- Format: Black 25.11.0 in check mode over the whole repository.
- Unit tests: `python -m unittest discover` on Python 3.9, managed by uv.

The hosted GitHub format check ran by itself on every push and pull request, on Ubuntu. The unit test workflow ran only for a branch named `main`, which this repository does not have, so it never ran here. Bellows runs only when someone runs it on their own computer, and it posts no status on pull requests.

## _Why Python for Coding Interviews?_

Python is often recommended for coding interviews due to several compelling reasons:

-  **Readability**: Python is a high-level language known for its clear and concise syntax, making it easy to read and write. This can be especially helpful during interviews where you need to quickly convey your thought process.

-  **Simplicity**: With its straightforward syntax, Python allows you to focus on solving problems rather than getting bogged down by complex language rules. This simplicity can help you implement solutions more efficiently during an interview.

-  **Extensive Libraries**: Python boasts a vast ecosystem of libraries and frameworks, such as NumPy and pandas, which can be leveraged to solve complex problems more easily. This can be a significant advantage when tackling algorithmic challenges.

-  **Strong Community Support**: Python has a large and active community of developers. This means there are plenty of resources, tutorials, and forums available to help you learn and troubleshoot any issues you might face.

These attributes make Python a preferred choice for many candidates preparing for coding interviews.
To learn more about Python and its applications in coding interviews,
check out the _Python for Coding Interviews_ course on [NeetCode](https://neetcode.io/courses) where you will learn effective Python for coding interviews.

## 🗺️ Cheat Sheets?

For each study plan, a dedicated `CHEAT_SHEET.md` has been included to provide quick references and shortcuts for solving problems efficiently.
These cheat sheets summarize key concepts, common problem-solving patterns, and examples relevant to the respective study plan.

### Available Cheat Sheets

- [Binary Search Cheat Sheet](Binary%20Search/CHEAT_SHEET.md): Covers essential tips and tricks for mastering Binary Search problems, including examples and edge cases.
