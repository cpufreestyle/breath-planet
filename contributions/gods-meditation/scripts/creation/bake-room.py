"""Build the editable bedroom and offline room bundle using one two-thread CPU lease."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys


root = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser()
parser.add_argument("--render", action="store_true", help="Also render the seated reference view")
parser.add_argument("--blender", default=os.getenv("BLENDER_EXE") or shutil.which("blender")
                    or "D:/blender-5.2.3-windows-x64/blender.exe")
args = parser.parse_args()
factory = Path(os.getenv("LOCALAPPDATA", ".")) / "CodexResourceFactory/resource_factory.py"
job = [args.blender, "-b", "--factory-startup", "-t", "2", "--python-exit-code", "1",
       "-P", "art/blender/seated_bedroom.py"]
if args.render:
    job.extend(["--", "--render"])
if factory.is_file():
    job = [sys.executable, str(factory), "run", "--owner", "codex", "--task",
           "seated-bedroom-blender", "--cpu-slots", "2", subprocess.list2cmdline(job)]
subprocess.run(job, cwd=root, check=True)
