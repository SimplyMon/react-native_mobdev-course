import os
import subprocess
import random
from datetime import datetime, timedelta, timezone

AUTHOR_NAME = "mon"
AUTHOR_EMAIL = "mon.dev005@gmail.com"
REPO_DIR = "react"
DRY_RUN = False
PUSH = True
REMOTE_URL = "https://github.com/SimplyMon/react-native_mobdev-course.git"

MESSAGES = [
    "Update code",
    "Minor fix",
    "Refactor function",
    "Tweak performance",
    "Docs update",
    "Add tests",
    "Cleanup",
    "Improve logging",
    "Experiment",
    "Adjust formatting",
]


def run_git(args, env=None, cwd=None):
    cmd = ["git"] + args
    subprocess.run(cmd, env=env, cwd=cwd, check=True)


def iso_for_git(dt):
    return dt.strftime("%Y-%m-%d %H:%M:%S +0000")


def ensure_dir(path):
    if os.path.exists(path) and os.listdir(path):
        raise SystemExit(f"Error: {path} already exists and is not empty")
    os.makedirs(path, exist_ok=True)


def main():
    ensure_dir(REPO_DIR)
    print(f"Creating repo in {REPO_DIR}  (DRY_RUN={DRY_RUN}, PUSH={PUSH})")

    run_git(["init"], cwd=REPO_DIR)
    run_git(["config", "user.name", AUTHOR_NAME], cwd=REPO_DIR)
    run_git(["config", "user.email", AUTHOR_EMAIL], cwd=REPO_DIR)

    with open(os.path.join(REPO_DIR, "README.md"), "w") as f:
        f.write("# Mobile Dev Course\n")
    run_git(["add", "README.md"], cwd=REPO_DIR)
    run_git(["commit", "-m", "Initial commit"], cwd=REPO_DIR)

    # Updated date range: August 1 → September 30, 2024
    start = datetime(2024, 8, 1, tzinfo=timezone.utc)
    end = datetime(2024, 9, 30, tzinfo=timezone.utc)
    cur = start
    total = 0

    while cur <= end:
        weekday = cur.weekday()

        # Weekday vs weekend commit pattern
        if weekday < 5:  # Mon–Fri
            commits_today = random.choices(
                [0, 1, 2, 3, 4, 5, 6, 7], weights=[1, 1, 2, 2, 2, 1, 1, 1]
            )[0]
        else:  # Sat–Sun
            commits_today = random.choices([0, 1, 2, 3], weights=[3, 1, 1, 1])[0]

        for _ in range(commits_today):
            hour = min(max(int(random.normalvariate(13, 2)), 9), 20)
            minute = random.randint(0, 59)
            second = random.randint(0, 59)
            dt = datetime(
                cur.year, cur.month, cur.day, hour, minute, second, tzinfo=timezone.utc
            )

            git_ts = iso_for_git(dt)
            msg = random.choice(MESSAGES)

            env = os.environ.copy()
            env.update(
                {
                    "GIT_AUTHOR_NAME": AUTHOR_NAME,
                    "GIT_AUTHOR_EMAIL": AUTHOR_EMAIL,
                    "GIT_COMMITTER_NAME": AUTHOR_NAME,
                    "GIT_COMMITTER_EMAIL": AUTHOR_EMAIL,
                    "GIT_AUTHOR_DATE": git_ts,
                    "GIT_COMMITTER_DATE": git_ts,
                }
            )

            run_git(["commit", "--allow-empty", "-m", msg], env=env, cwd=REPO_DIR)
            total += 1

        cur += timedelta(days=1)

    print(f"Done. Created {total} commits between Aug–Sep 2024.")

    if not DRY_RUN:
        run_git(["branch", "-M", "main"], cwd=REPO_DIR)
        if REMOTE_URL:
            run_git(["remote", "add", "origin", REMOTE_URL], cwd=REPO_DIR)
        if PUSH:
            print("Pushing to GitHub...")
            run_git(["push", "-u", "origin", "main"], cwd=REPO_DIR)
            print("Push complete.")


if __name__ == "__main__":
    main()
