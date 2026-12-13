# Nến 4 giờ XAU/USD 1/12–11/12/2026 cho bìa và sân khấu A, gộp từ nến 1 giờ COMEX GC=F (Yahoo, không key), trừ 25 USD như 0006.
#   curl -s -A Mozilla/5.0 "https://query1.finance.yahoo.com/v8/finance/chart/GC%3DF?interval=1h&range=1mo" -o gc1h.json
#   python3 nen.py gc1h.json
# ponytail: chênh COMEX−giao ngay cố định 25; có ảnh OANDA thì chốt lại các mốc đỉnh/đáy.
import datetime as dt, json, sys
# ── Nến ngày (sân khấu B): python3 -I nen.py ngay <gc1d.json>
# Lấy nguyên nến ngày 3/8–4/12 của 0006 (assets/xau-d1.json, đã quy về OANDA), nối thêm 7–11/12 từ COMEX GC=F ngày trừ 25, EMA20 tính tiếp.
def ngay(path):
    old = json.load(open("../0006-gia-vang-tuan-4-12/assets/xau-d1.json"))
    r = json.load(open(path))["chart"]["result"][0]
    q = r["indicators"]["quote"][0]
    k, e = 2 / 21, old[-1]["ema"]
    for t, o, h, l, c in zip(r["timestamp"], q["open"], q["high"], q["low"], q["close"]):
        d = dt.datetime.fromtimestamp(t, dt.timezone.utc).date()
        if dt.date(2026, 12, 7) <= d <= dt.date(2026, 12, 11) and c:
            b = [round(v - 25, 1) for v in (o, h, l, c)]
            e = round(b[3] * k + e * (1 - k), 2)
            old.append({"d": d.isoformat(), "b": b, "ema": e})
    json.dump(old, open("assets/xau-d1.json", "w"))
    print(len(old), "nến ngày, cuối", old[-1])

if len(sys.argv) > 2 and sys.argv[1] == "ngay":
    ngay(sys.argv[2])
    sys.exit()

r = json.load(open(sys.argv[1]))["chart"]["result"][0]
q = r["indicators"]["quote"][0]
buckets = {}
for i, t in enumerate(r["timestamp"]):
    if q["close"][i] is None: continue
    u = dt.datetime.fromtimestamp(t, dt.UTC)
    if u < dt.datetime(2026, 11, 30, 22, tzinfo=dt.UTC) or u >= dt.datetime(2026, 12, 11, 22, tzinfo=dt.UTC): continue
    s = u.replace(minute=0, second=0, microsecond=0) - dt.timedelta(hours=(u.hour - 22) % 4)  # phiên OANDA: 22, 2, 6, 10, 14, 18 UTC
    b = buckets.setdefault(s, [q["open"][i], q["high"][i], q["low"][i], q["close"][i]])
    b[1], b[2], b[3] = max(b[1], q["high"][i]), min(b[2], q["low"][i]), q["close"][i]
out, ema = [], None
for s, b in sorted(buckets.items()):
    b = [round(v - 25, 1) for v in b]
    ema = b[3] if ema is None else ema + (b[3] - ema) * 2 / 21
    out.append({"t": (s + dt.timedelta(hours=7)).strftime("%d/%m %H:%M"), "b": b, "ema": round(ema, 2)})
json.dump(out, open("assets/xau-h4.json", "w"))
hi = max(out, key=lambda x: x["b"][1]); lo = min(out[30:], key=lambda x: x["b"][2])
print(len(out), "nến · đỉnh", hi["t"], hi["b"][1], "· đáy cuối tuần", lo["t"], lo["b"][2], "· cuối", out[-1]["t"], out[-1]["b"][3])
