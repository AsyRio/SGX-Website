#!/usr/bin/env python3
"""Ambil rank dan karakter utama pemain SGX dari API Wavu Wank.

Pemakaian: python fetch_players.py [--days 7]
Run pertama mundur sejauh --days. Run berikutnya hanya mengambil data baru.
"""
import argparse
import gzip
import json
import os
import time
import urllib.error
import urllib.request
from pathlib import Path

API = os.environ.get("WAVU_API", "https://wank.wavu.wiki/api/replays")
ROOT = Path(__file__).resolve().parent
INPUT = ROOT / "players.json"
OUTPUT = ROOT / "site" / "data" / "players.json"
WINDOW = 700      # detik data per request
DELAY = 1.0       # jeda antar request
LAG = 600         # sisakan 10 menit terakhir agar data sudah lengkap

# Sumber ID: github.com/williamsjokvist/cfn-tracker (conv.go, model.go)
CHARACTERS = {0: "Paul", 1: "Law", 2: "King", 3: "Yoshimitsu", 4: "Hwoarang", 5: "Xiaoyu", 6: "Jin", 7: "Bryan", 8: "Kazuya", 9: "Steve", 10: "Jack-8", 11: "Asuka", 12: "Devil Jin", 13: "Feng", 14: "Lili", 15: "Dragunov", 16: "Leo", 17: "Lars", 18: "Alisa", 19: "Claudio", 20: "Shaheen", 21: "Nina", 22: "Lee", 23: "Kuma", 24: "Panda", 28: "Zafina", 29: "Leroy", 32: "Jun", 33: "Reina", 34: "Azucena", 35: "Victor", 36: "Raven", 38: "Eddy", 39: "Lidia", 40: "Heihachi", 41: "Clive", 42: "Anna", 43: "Fahkumram", 44: "Armor King", 45: "Miary Zo", 46: "Kunimitsu", 47: "Bob", 116: "Practice Dummy", 117: "Angel Jin", 118: "True Devil Kazuya", 119: "Jack-7", 120: "Soldier", 121: "Devil Jin (Jin's Voice)"}
RANKS = [
    "Beginner",
    "1st Dan",
    "2nd Dan",
    "Fighter",
    "Strategist",
    "Combatant",
    "Brawler",
    "Ranger",
    "Cavalry",
    "Warrior",
    "Assailant",
    "Dominator",
    "Vanquisher",
    "Destroyer",
    "Eliminator",
    "Garyu",
    "Shinryu",
    "Tenryu",
    "Mighty Ruler",
    "Flame Ruler",
    "Battle Ruler",
    "Fujin",
    "Raijin",
    "Kishin",
    "Bushin",
    "Tekken King",
    "Tekken Emperor",
    "Tekken God",
    "Tekken God Supreme",
    "God of Destruction",
    "God of Destruction I",
    "God of Destruction II",
    "God of Destruction III",
    "God of Destruction IV",
    "God of Destruction V",
    "God of Destruction VI",
    "God of Destruction VII",
    "God of Destruction ∞",
]


def get_replays(before):
    request = urllib.request.Request(
        f"{API}?before={before}",
        headers={"Accept-Encoding": "gzip", "User-Agent": "sgx-player-catalog"},
    )
    for attempt in range(5):
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                body = response.read()
                if response.headers.get("Content-Encoding") == "gzip":
                    body = gzip.decompress(body)
                return json.loads(body)
        except (urllib.error.URLError, OSError, ValueError) as error:
            if attempt == 4:
                raise SystemExit(f"Gagal mengambil data (before={before}): {error}")
            time.sleep(5 * 2 ** attempt)


def record(player, replay, side):
    chara = replay[f"{side}_chara_id"]
    rank = replay[f"{side}_rank"]
    when = replay["battle_at"]
    stats = player["characters"].setdefault(
        str(chara), {"matches": 0, "last_seen": 0, "rank_id": rank}
    )
    stats["matches"] += 1
    if when >= stats["last_seen"]:
        stats["last_seen"] = when
        stats["rank_id"] = rank
    if when >= player["last_seen"]:
        player["last_seen"] = when
        player["name"] = replay[f"{side}_name"]


def summarize(player):
    if not player["characters"]:
        player["main"] = None
        return
    chara, stats = max(
        player["characters"].items(),
        key=lambda item: (item[1]["matches"], item[1]["last_seen"]),
    )
    rank = stats["rank_id"]
    player["main"] = {
        "character": CHARACTERS.get(int(chara), f"Karakter #{chara}"),
        "rank": RANKS[rank] if 0 <= rank < len(RANKS) else f"Rank #{rank}",
        "matches": stats["matches"],
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--days", type=float, default=7)
    args = parser.parse_args()

    ids = [p["tekken_id"].replace("-", "").strip() for p in json.loads(INPUT.read_text("utf-8"))]
    if not ids or any(i.startswith("GANTI") for i in ids):
        raise SystemExit("Isi dulu players.json dengan Tekken ID asli.")

    old = json.loads(OUTPUT.read_text("utf-8")) if OUTPUT.exists() else {}
    old_players = {p["tekken_id"]: p for p in old.get("players", [])}
    players = {
        i: old_players.get(i, {"tekken_id": i, "name": None, "last_seen": 0, "characters": {}})
        for i in ids
    }

    end = int(time.time()) - LAG
    first_start = end - int(args.days * 86400)
    # Pemain baru di daftar baru terhitung sejak run saat ia ditambahkan,
    # kecuali file output dihapus untuk mengambil ulang semuanya.
    start = old.get("fetched_until", first_start)
    total = max(0, -(-(end - start) // WINDOW))
    seen = set()

    for number in range(total):
        before = end - number * WINDOW
        for replay in get_replays(before):
            # API tidak mengirim ID match, jadi pakai waktu + kedua pemain.
            match = (replay["battle_at"], replay["p1_polaris_id"], replay["p2_polaris_id"])
            if not start < replay["battle_at"] <= end or match in seen:
                continue
            for side in ("p1", "p2"):
                player = players.get(replay[f"{side}_polaris_id"])
                if player:
                    seen.add(match)
                    record(player, replay, side)
        if (number + 1) % 25 == 0 or number + 1 == total:
            print(f"{number + 1}/{total} request, {len(seen)} match ditemukan", flush=True)
        time.sleep(DELAY)

    for player in players.values():
        summarize(player)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    result = {"fetched_until": end, "players": list(players.values())}
    OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), "utf-8")
    print(f"Tersimpan: {OUTPUT}")


if __name__ == "__main__":
    main()
