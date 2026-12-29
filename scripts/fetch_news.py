#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
広島・岩国・島根 観光＆趣味（歴史・食べ歩き・温泉・神社仏閣・自転車・アニメ・映画聖地）
毎朝自動ニュース収集スクリプト（標準ライブラリのみ・完全無料・個人情報ゼロ）
"""

import datetime
import email.utils
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

JST = datetime.timezone(datetime.timedelta(hours=9))

CATEGORIES = [
    {
        "id": "hiroshima",
        "label": "広島・廿日市・宮島",
        "icon": "⛩️",
        "query": "広島 OR 廿日市 OR 宮島 観光 OR ホテル OR イベント",
    },
    {
        "id": "iwakuni",
        "label": "岩国・山口",
        "icon": "🌉",
        "query": "岩国 OR 錦帯橋 OR 山口県 観光 OR 空港 OR 旅行",
    },
    {
        "id": "shimane",
        "label": "島根・山陰",
        "icon": "♨️",
        "query": "島根 観光 OR 温泉 OR 出雲 OR 石見銀山 OR 旅行",
    },
    {
        "id": "history",
        "label": "歴史・毛利氏・城",
        "icon": "🏯",
        "query": "(毛利元就 OR 広島城 OR 郡山城 OR 安芸高田 OR 厳島) 歴史 OR 城 OR 観光",
    },
    {
        "id": "gourmet",
        "label": "食べ歩き・グルメ",
        "icon": "🍽️",
        "query": "(広島 OR 廿日市 OR 尾道 OR 呉 OR 西条) グルメ OR お好み焼き OR 酒蔵 OR 蒸留所 OR 食べ歩き",
    },
    {
        "id": "onsen",
        "label": "温泉",
        "icon": "🛁",
        "query": "(宮浜温泉 OR 湯来温泉 OR 島根 温泉 OR 広島 温泉 OR 界 宮島) 観光 OR 宿",
    },
    {
        "id": "shrine",
        "label": "神社仏閣",
        "icon": "🔔",
        "query": "(厳島神社 OR 出雲大社 OR 尾道 寺 OR 広島 神社 OR 広島 寺) 観光 OR 行事",
    },
    {
        "id": "bicycle",
        "label": "自転車・しまなみ",
        "icon": "🚴",
        "query": "(しまなみ海道 OR とびしま海道 OR 尾道 OR 廿日市) サイクリング OR 自転車",
    },
    {
        "id": "anime",
        "label": "アニメ聖地巡礼",
        "icon": "✨",
        "query": "(この世界の片隅に 呉 OR ぽんのみち 尾道 OR たまゆら 竹原 OR 広島 アニメ 聖地)",
    },
    {
        "id": "movie",
        "label": "映画ロケ地・聖地",
        "icon": "🎬",
        "query": "(ドライブ・マイ・カー 広島 OR 広島 映画 ロケ地 OR 尾道 映画 OR 島根 映画 ロケ地 OR 山口 映画 ロケ地)",
    },
]

MAX_ITEMS_PER_CATEGORY = 8


def clean_html(text: str) -> str:
    if not text:
        return ""
    text = html.unescape(text)
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def parse_pubdate(pub_str: str):
    if not pub_str:
        return datetime.datetime.now(JST)
    try:
        dt = email.utils.parsedate_to_datetime(pub_str)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=datetime.timezone.utc)
        return dt.astimezone(JST)
    except Exception:
        return datetime.datetime.now(JST)


def fetch_category_news(cat: dict) -> list:
    encoded_q = urllib.parse.quote(cat["query"])
    url = (
        f"https://news.google.com/rss/search?q={encoded_q}"
        "&hl=ja&gl=JP&ceid=JP:ja"
    )
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/131.0.0.0 Safari/537.36"
            ),
            "Accept": "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
            "Accept-Language": "ja,en-US;q=0.9,en;q=0.8",
        },
    )
    last_err = None
    xml_bytes = b""
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                xml_bytes = resp.read()
            last_err = None
            break
        except Exception as exc:
            last_err = exc
            if attempt < 2:
                time.sleep(2.0 * (attempt + 1))
    if last_err is not None:
        raise last_err

    root = ET.fromstring(xml_bytes)
    items = []
    seen_titles = set()

    for item in root.findall("./channel/item"):
        raw_title = clean_html(item.findtext("title") or "")
        link = (item.findtext("link") or "").strip()
        pub_raw = item.findtext("pubDate") or ""
        source_el = item.find("source")
        source = clean_html(source_el.text) if source_el is not None and source_el.text else ""

        # Googleニュースのタイトル末尾「 - 媒体名」を分離して見やすくする
        title = raw_title
        if source and title.endswith(f" - {source}"):
            title = title[: -(len(source) + 3)].strip()
        elif " - " in title and not source:
            parts = title.rsplit(" - ", 1)
            title, source = parts[0].strip(), parts[1].strip()

        norm_key = re.sub(r"\W+", "", title)
        if not title or not link or norm_key in seen_titles:
            continue
        seen_titles.add(norm_key)

        dt = parse_pubdate(pub_raw)
        stable_id = hashlib.md5(title.encode("utf-8")).hexdigest()[:8]
        items.append(
            {
                "id": f"{cat['id']}_{stable_id}",
                "category": cat["id"],
                "title": title,
                "source": source or "Googleニュース",
                "url": link,
                "publishedAt": dt.strftime("%Y-%m-%d %H:%M"),
                "timestamp": int(dt.timestamp()),
            }
        )

    items.sort(key=lambda x: x["timestamp"], reverse=True)
    return items[:MAX_ITEMS_PER_CATEGORY]


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(script_dir)
    out_path = os.path.join(project_root, "news.json")

    now_jst = datetime.datetime.now(JST)
    result = {
        "updatedAt": now_jst.strftime("%Y-%m-%d %H:%M JST"),
        "categories": [
            {"id": c["id"], "label": c["label"], "icon": c["icon"]}
            for c in CATEGORIES
        ],
        "items": [],
        "errors": [],
    }

    for idx, cat in enumerate(CATEGORIES):
        if idx > 0:
            time.sleep(0.8)
        try:
            cat_items = fetch_category_news(cat)
            result["items"].extend(cat_items)
            print(f"[OK] {cat['id']} ({cat['label']}): {len(cat_items)} 件")
        except Exception as exc:
            msg = f"{cat['id']}: {exc}"
            result["errors"].append(msg)
            print(f"[WARN] {msg}", file=sys.stderr)

    # 既存ファイルがあり今回1件も取れなかった場合は既存を壊さない
    if not result["items"] and os.path.exists(out_path):
        print("[WARN] 取得件数が0件のため既存の news.json を維持します。", file=sys.stderr)
        sys.exit(1)

    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)

    print(f"[DONE] 合計 {len(result['items'])} 件を {out_path} に保存しました。")


if __name__ == "__main__":
    main()
