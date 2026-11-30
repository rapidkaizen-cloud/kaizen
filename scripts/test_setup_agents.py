#!/usr/bin/env python3
"""Self-check setup_agents.js in a throwaway home: install, run again, dry run, remove; foreign
files are left alone, and norms_help.py runs from the copy in ~/.kaizen.
Run directly: python3 test_setup_agents.py
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPT = Path(__file__).with_name("setup_agents.js")


def run(home, *args, code=0):
    env = {k: v for k, v in os.environ.items() if k != "XDG_CONFIG_HOME"}
    env.update(HOME=str(home), USERPROFILE=str(home))
    p = subprocess.run(["node", str(SCRIPT), *args], capture_output=True, text=True, encoding="utf-8", env=env)
    assert p.returncode == code, (p.returncode, p.stdout, p.stderr)
    return p.stdout


def main():
    with tempfile.TemporaryDirectory(prefix="kaizen setup ") as t:
        home = Path(t)
        agents = ["--agents", "gemini,amp,crush,cursor,kiro"]

        assert run(home, *agents, "--dry-run").startswith("would ")
        assert list(home.iterdir()) == [], "a dry run writes nothing"
        run(home, "--agents", "nobody", code=1)

        gemini_md = home / ".gemini" / "GEMINI.md"
        gemini_md.parent.mkdir(parents=True)
        gemini_md.write_text("# mine\n", encoding="utf-8")
        foreign = home / ".kiro" / "skills" / "app-settle"
        foreign.mkdir(parents=True)
        (foreign / "SKILL.md").write_text("not kaizen", encoding="utf-8")
        stale = home / ".gemini" / "skills" / "old-skill"
        stale.mkdir(parents=True)
        (stale / ".kaizen").write_text("1.0.0", encoding="utf-8")

        out = run(home, *agents)
        out = run(home, *agents)  # a second run changes nothing it did not own
        kaizen = home / ".kaizen"
        skill = home / ".gemini" / "skills" / "norms-help" / "SKILL.md"
        text = skill.read_text(encoding="utf-8")
        assert text.count(str(kaizen)) == 1 and text.startswith("---\nname: norms-help"), "one line names the copy"
        assert (home / ".config" / "agents" / "skills" / "db-ops" / "SKILL.md").is_file(), "amp and crush share one folder"
        assert not stale.exists(), "a skill kaizen no longer ships is removed"
        assert (foreign / "SKILL.md").read_text(encoding="utf-8") == "not kaizen" and f"skip {foreign}" in out
        md = gemini_md.read_text(encoding="utf-8")
        assert md.startswith("# mine\n\n<!-- kaizen:rules ") and md.count("## kaizen working rules") == 1
        assert (home / ".config" / "crush" / "CRUSH.md").is_file() and (home / ".kiro" / "steering" / "kaizen.md").is_file()
        assert "cursor: skills" in out and "rules none" in out

        card = subprocess.run([sys.executable, str(kaizen / "scripts" / "norms_help.py")], capture_output=True, text=True, encoding="utf-8")
        assert card.returncode == 0 and "COMMANDS" in card.stdout, card.stderr

        run(home, "--agents", "gemini", "--remove")
        assert gemini_md.read_text(encoding="utf-8") == "# mine\n"
        assert not (home / ".gemini" / "skills" / "norms-help").exists() and kaizen.is_dir(), "kept while other agents use it"
        run(home, *agents, "--remove")
        assert not kaizen.exists() and not (home / ".kiro" / "steering" / "kaizen.md").exists()
        assert (foreign / "SKILL.md").is_file(), "a foreign skill survives removal"
    print("ok")


if __name__ == "__main__":
    main()
