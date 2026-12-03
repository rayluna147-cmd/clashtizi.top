#!/usr/bin/env python3
"""
CLASHTIZI.TOP IndexNow Batch Submitter
Reads INDEXNOW_KEY from environment variable (never hardcoded in frontend code).
"""

import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

HOST = "clashtizi.top"
ENDPOINT = "https://api.indexnow.org/indexnow"
SCRIPT_DIR = Path(__file__).resolve().parent
URLS_FILE = SCRIPT_DIR / "urls.txt"
LOG_FILE = SCRIPT_DIR / "indexnow.log"


def load_urls(path: Path) -> list[str]:
    if not path.exists():
        raise FileNotFoundError(f"URL list not found: {path}")
    urls = []
    for line in path.read_text(encoding="utf-8").splitlines():
        item = line.strip()
        if item and not item.startswith("#"):
            urls.append(item)
    return urls


def main() -> int:
    key = os.environ.get("INDEXNOW_KEY", "").strip()
    if not key:
        print("ERROR: 环境变量 INDEXNOW_KEY 未设置。请先设置您的 IndexNow Key。")
        return 1

    urls = load_urls(URLS_FILE)
    if not urls:
        print("WARN: urls.txt 中没有可提交的 URL。")
        return 0

    payload = {
        "host": HOST,
        "key": key,
        "keyLocation": f"https://{HOST}/{key}.txt",
        "urlList": urls,
    }

    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )

    ts = datetime.now(timezone.utc).isoformat()
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            status = resp.status
            body = resp.read().decode("utf-8", errors="replace")
            msg = f"[{ts}] HTTP {status} | submitted={len(urls)} | body={body[:200]}"
            print(msg)
            with LOG_FILE.open("a", encoding="utf-8") as f:
                f.write(msg + "\n")
            return 0
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")
        msg = f"[{ts}] HTTP ERROR {e.code} | {err_body[:200]}"
        print(msg, file=sys.stderr)
        with LOG_FILE.open("a", encoding="utf-8") as f:
            f.write(msg + "\n")
        return 2
    except Exception as e:
        msg = f"[{ts}] REQUEST FAILED | {e}"
        print(msg, file=sys.stderr)
        with LOG_FILE.open("a", encoding="utf-8") as f:
            f.write(msg + "\n")
        return 3


if __name__ == "__main__":
    raise SystemExit(main())
