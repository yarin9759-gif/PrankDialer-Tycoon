"""Make redeem codes for the coin store.

Every code is random and single use. The codes themselves go to a PRIVATE list on your
computer (outside the project, so it never gets uploaded); index.html only gets their
SHA-256 hashes, which can't be turned back into codes.

    python tools/make-codes.py              # 25 new codes for every pack
    python tools/make-codes.py --count 10   # 10 per pack
    python tools/make-codes.py --list       # show the codes you haven't sent yet

When someone pays you on PayPal: open the private list, send them an unused code for the
pack they bought, and mark it as sent (put a date or their email in the "sent_to" column).
After adding codes, upload the new index.html so the game knows them.
"""
import argparse, csv, datetime, hashlib, os, re, secrets, sys

GAME = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "index.html")
PRIVATE = os.path.join(os.path.expanduser("~"), "PrankDialer-codes-PRIVATE.csv")
SALT = "pdt-v1:"                      # must match CODE_SALT in index.html
PACKS = [(1000, 5), (3000, 12), (8000, 25), (20000, 50)]  # coins, price in ILS (match COIN_PACKS)
ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"  # no 0/O, 1/I/L


def new_code():
    body = "".join(secrets.choice(ALPHABET) for _ in range(12))
    return f"PD-{body[:4]}-{body[4:8]}-{body[8:]}"


def code_hash(code):
    norm = re.sub(r"[^A-Z0-9]", "", code.upper())
    return hashlib.sha256((SALT + norm).encode()).hexdigest()


def read_private():
    if not os.path.exists(PRIVATE):
        return []
    with open(PRIVATE, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--count", type=int, default=25, help="codes per pack")
    ap.add_argument("--list", action="store_true", help="show unsent codes and exit")
    args = ap.parse_args()

    rows = read_private()
    if args.list:
        for r in rows:
            if not r.get("sent_to"):
                print(f'{r["code"]}  {int(r["coins"]):>6} coins  ₪{r["price"]}')
        return

    html = open(GAME, encoding="utf-8").read()
    m = re.search(r"const CODE_HASHES = \{\n(.*?)\};", html, re.S)
    if not m:
        sys.exit("Couldn't find CODE_HASHES in index.html")
    table = dict(re.findall(r'"([0-9a-f]{64})": (\d+),', m.group(1)))

    today = datetime.date.today().isoformat()
    added = []
    for coins, price in PACKS:
        for _ in range(args.count):
            code = new_code()
            table[code_hash(code)] = str(coins)
            added.append({"code": code, "coins": coins, "price": price, "created": today, "sent_to": ""})

    body = "".join(f'  "{h}": {c},\n' for h, c in table.items())
    html = html[:m.start()] + "const CODE_HASHES = {\n" + body + "};" + html[m.end():]
    open(GAME, "w", encoding="utf-8", newline="").write(html)

    new_file = not os.path.exists(PRIVATE)
    with open(PRIVATE, "a", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["code", "coins", "price", "created", "sent_to"])
        if new_file:
            w.writeheader()
        w.writerows(added)

    print(f"Added {len(added)} codes ({args.count} per pack). The game now knows {len(table)} codes.")
    print(f"Private list (keep it to yourself!): {PRIVATE}")


if __name__ == "__main__":
    main()
