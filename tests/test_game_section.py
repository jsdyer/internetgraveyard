import subprocess
import sys
import unittest
from pathlib import Path

GAMES = Path(__file__).resolve().parents[1] / "merged/stillplayable"


class GameSection(unittest.TestCase):
    def test_game_sources_and_comparisons(self):
        subprocess.run(["node", "--test", *sorted(GAMES.glob("tests/*.test.mjs"))], cwd=GAMES, check=True)
        subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", "tests"], cwd=GAMES, check=True)
        subprocess.run([sys.executable, "scripts/build.py"], cwd=GAMES, check=True)
        page = (GAMES / "dist/index.html").read_text()
        self.assertIn('rel="canonical" href="https://coolcode.ca/internetgraveyard/stillplayable/"', page)
        self.assertIn('data-tool-id="stillplayable"', page)
        self.assertEqual(1, page.count('src="/assets/tool-metrics.js"'))
