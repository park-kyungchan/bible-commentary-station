"""Fail when a private term stands in a published file.

The terms come from the environment variable BANNED_PII_TERMS (comma-separated; in CI a repository
secret), so that this public repository never holds them. A finding names file and line, not the term.
"""

from __future__ import annotations

import os
import sys
from pathlib import Path


def banned_terms() -> tuple[str, ...]:
    return tuple(t.strip() for t in os.environ.get("BANNED_PII_TERMS", "").split(",") if t.strip())


def find_terms(paths: list[Path], terms: tuple[str, ...]) -> list[str]:
    needles = [t.encode("utf-8") for t in terms]
    hits = []
    for root in paths:
        if not root.exists():
            raise FileNotFoundError(root)
        files = [root] if root.is_file() else sorted(p for p in root.rglob("*") if p.is_file())
        for path in files:
            for number, line in enumerate(path.read_bytes().split(b"\n"), 1):
                if any(n in line for n in needles):
                    hits.append(f"{path}:{number}")
    return hits


def main(argv: list[str]) -> int:
    if not argv:
        print("usage: check_private_terms.py PATH...", file=sys.stderr)
        return 2
    terms = banned_terms()
    if not terms:
        # Pull requests from forks get no secrets; every other CI run (main, the deploy) must have them.
        in_ci = os.environ.get("GITHUB_ACTIONS") == "true"
        required = in_ci and os.environ.get("GITHUB_EVENT_NAME") != "pull_request"
        level = "error" if required else "warning"
        print(f"::{level}::BANNED_PII_TERMS is not set: the private-term check did not run")
        return 1 if required else 0
    hits = find_terms([Path(a) for a in argv], terms)
    for hit in hits:
        for term in terms:
            hit = hit.replace(term, "<redacted>")
        print(f"private term in {hit}", file=sys.stderr)
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
