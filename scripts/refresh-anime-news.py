#!/usr/bin/env python3
"""Refresh Dreaming Anime's cached headlines from ANN's public RSS feed."""
from __future__ import annotations

import datetime as dt
import email.utils
import html
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "assets" / "anime-news.json"
FEED_URL = "https://www.animenewsnetwork.com/news/rss.xml?ann-edition=us"
ANN_HOSTS = {"animenewsnetwork.com", "www.animenewsnetwork.com"}


def clean_text(value: str, limit: int = 320) -> str:
    value = re.sub(r"(?is)<(script|style).*?>.*?</\1>", " ", value or "")
    value = re.sub(r"(?s)<[^>]*>", " ", value)
    value = html.unescape(value)
    value = re.sub(r"\s+", " ", value).strip()
    return value[:limit].rstrip()


def child_text(node: ET.Element, name: str) -> str:
    child = node.find(name)
    if child is None:
        child = next((x for x in node if x.tag.rsplit("}", 1)[-1] == name), None)
    if child is None:
        return ""
    return "".join(child.itertext()).strip()


def parse_date(value: str) -> str | None:
    if not value:
        return None
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=dt.timezone.utc)
        return parsed.astimezone(dt.timezone.utc).isoformat().replace("+00:00", "Z")
    except (TypeError, ValueError, OverflowError):
        return None


def fetch_items() -> list[dict[str, str | None]]:
    req = urllib.request.Request(
        FEED_URL,
        headers={"User-Agent": "DreamingAnimeNews/1.0 (+https://dreaminganime.com/news/)"},
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        payload = response.read(3_000_000)
    root = ET.fromstring(payload)
    raw_items = root.findall(".//item")
    if not raw_items:
        raw_items = [node for node in root.iter() if node.tag.rsplit("}", 1)[-1] == "entry"]

    items: list[dict[str, str | None]] = []
    seen: set[str] = set()
    for node in raw_items:
        categories = [
            clean_text("".join(child.itertext()), 80).casefold()
            for child in node
            if child.tag.rsplit("}", 1)[-1] == "category"
        ]
        if "anime" not in categories:
            continue

        title = clean_text(child_text(node, "title"), 240)
        link = child_text(node, "link")
        if not link and node.tag.rsplit("}", 1)[-1] == "entry":
            link_node = next((c for c in node if c.tag.rsplit("}", 1)[-1] == "link"), None)
            link = link_node.get("href", "") if link_node is not None else ""
        link = html.unescape(link.strip())
        parsed_url = urllib.parse.urlparse(link)
        if not title or not link or parsed_url.scheme != "https" or parsed_url.hostname not in ANN_HOSTS:
            continue
        if link in seen:
            continue
        seen.add(link)

        summary = clean_text(child_text(node, "description") or child_text(node, "summary"), 320)
        published = parse_date(child_text(node, "pubDate") or child_text(node, "published") or child_text(node, "updated"))
        items.append({
            "title": title,
            "url": link,
            "summary": summary,
            "published_at": published,
            "category": "Anime",
        })

    items.sort(key=lambda item: item["published_at"] or "", reverse=True)
    if not items:
        raise RuntimeError("The ANN feed returned no usable stories tagged Anime; keeping the previous cache.")
    return items[:18]


def main() -> int:
    try:
        items = fetch_items()
    except (urllib.error.URLError, TimeoutError, ET.ParseError, RuntimeError) as exc:
        print(f"Feed refresh failed safely: {exc}", file=sys.stderr)
        return 1

    data = {
        "source": {
            "name": "Anime News Network",
            "url": "https://www.animenewsnetwork.com/",
            "feed_url": FEED_URL,
        },
        "updated_at": dt.datetime.now(dt.timezone.utc).isoformat().replace("+00:00", "Z"),
        "items": items,
    }
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Cached {len(items)} Anime-tagged ANN stories at {OUTPUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
