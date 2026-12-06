#!/usr/bin/env python3
# Dựng nến cho sân khấu A (4 giờ) và B (ngày) → assets/xau-h4.json, assets/xau-d1.json. Chạy một lần 5/12/2026, kết quả đã lưu.
#   python3 nen.py <yahoo-GC-1h.json> <yahoo-GC-1d.json> <studio cũ 0031 xau-h4.json>
# Yahoo: https://query1.finance.yahoo.com/v8/finance/chart/GC%3DF?interval=1h&range=1mo (và interval=1d&range=6mo), không cần key.
# COMEX GC=F là hợp đồng kỳ hạn, cao hơn giá giao ngay OANDA một khoản chênh đổi theo ngày tới hạn. Quy về OANDA bằng khoản chênh
# đo ở các mốc OANDA đã biết (ảnh người dùng gửi), nội suy tuyến tính giữa các mốc. Nến thứ Sáu 4/12 ghi đè bằng OHLC OANDA.
# ponytail: chênh nội suy tay, sai vài chục USD ở giữa các mốc; đủ cho hình dạng chart, số đọc trên hình lấy từ SPEC.
import datetime as dt, json, sys

def load(path):
    r = json.load(open(path))["chart"]["result"][0]
    q = r["indicators"]["quote"][0]
    return [(dt.datetime.utcfromtimestamp(t), o, h, l, c) for t, o, h, l, c in zip(r["timestamp"], q["open"], q["high"], q["low"], q["close"]) if c is not None]

def ema(xs, n=20):
    k, e = 2 / (n + 1), xs[0]
    out = []
    for x in xs:
        e = x * k + e * (1 - k)
        out.append(round(e, 2))
    return out

r2 = lambda b: [round(v, 2) for v in b]
OANDA_FRI = [3732.195, 3796.83, 3630.72, 3794.59]

# ── Nến ngày từ 3/8. Mốc chênh (COMEX − OANDA): đỉnh 25/8 4.755↔4.690, 3/9 4.558↔4.500, 18/9 4.440↔4.400, 9/11 4.158↔4.150,
# đáy 25/11 3.425↔3.427, đóng 27/11 3.640↔3.652; từ 30/11 hợp đồng tháng 2: ~25 (đáy, đỉnh, mở thứ Sáu 4/12).
ANCHOR = [(dt.date(2026, 8, 25), 65), (dt.date(2026, 9, 3), 58), (dt.date(2026, 9, 18), 40), (dt.date(2026, 11, 9), 8), (dt.date(2026, 11, 25), -2), (dt.date(2026, 11, 27), -13)]
def gap(d):
    if d >= dt.date(2026, 11, 30): return 25
    if d <= ANCHOR[0][0]: return ANCHOR[0][1]
    for (a, x), (b, y) in zip(ANCHOR, ANCHOR[1:]):
        if a <= d <= b: return x + (y - x) * (d - a).days / (b - a).days
    return ANCHOR[-1][1]

d1 = [(t.date(), [v - gap(t.date()) for v in b]) for t, *b in load(sys.argv[2]) if t.date() >= dt.date(2026, 6, 1)]
d1[-1] = (d1[-1][0], OANDA_FRI)
e = ema([b[3] for _, b in d1])
keep = [k for k, (d, _) in enumerate(d1) if d >= dt.date(2026, 8, 3)]  # EMA tính từ tháng 6 cho ổn định, chart từ tháng 8
D1 = [{"d": d1[k][0].isoformat(), "b": r2(d1[k][1]), "ema": e[k]} for k in keep]

# ── Nến 4 giờ: 0031 (OANDA 13–27/11) + tuần này từ nến 1 giờ COMEX gộp theo phiên OANDA (mốc 22, 2, 6, 10, 14, 18 giờ UTC), trừ 25.
old = json.load(open(sys.argv[3]))
h1 = [x for x in load(sys.argv[1]) if x[0] >= dt.datetime(2026, 11, 29, 22) and x[0] < dt.datetime(2026, 12, 4, 21)]  # bỏ giờ cuối 21h UTC: tụt 28 USD lúc chốt phiên, OANDA không có
buckets = {}
for t, o, h, l, c in h1:
    s = t - dt.timedelta(hours=(t.hour - 22) % 4, minutes=t.minute)
    b = buckets.setdefault(s, [o, h, l, c])
    b[1], b[2], b[3] = max(b[1], h), min(b[2], l), c
new = [(s, [v - 25 for v in b]) for s, b in sorted(buckets.items())]
new[-1][1][1], new[-1][1][3] = OANDA_FRI[1], OANDA_FRI[3]  # nến cuối: cao, đóng OANDA
fri = [k for k, (s, _) in enumerate(new) if s >= dt.datetime(2026, 12, 3, 22)]
k = min(fri, key=lambda k: new[k][1][2])
for j in fri: new[j][1][2] = max(new[j][1][2], OANDA_FRI[2])  # không nến nào thứ Sáu thấp hơn đáy OANDA
new[k][1][2] = OANDA_FRI[2]
bars = [r2(b) for b in old] + [r2(b) for _, b in new]
e4 = ema([b[3] for b in bars])
START = 44  # 0031 nến 44 = sáng 25/11 giờ VN (nến 48 là đáy 3.427)
times = [None] * len(old) + [(s + dt.timedelta(hours=7)).strftime("%d/%m %H:%M") for s, _ in new]  # giờ VN
H4 = [{"t": times[k], "b": bars[k], "ema": e4[k]} for k in range(START, len(bars))]

json.dump(H4, open("assets/xau-h4.json", "w"))
json.dump(D1, open("assets/xau-d1.json", "w"))
print(f"4 giờ: {len(H4)} nến, EMA20 cuối {e4[-1]} (OANDA 3.691,18) · ngày: {len(D1)} nến, EMA20 cuối {e[-1]} (OANDA 3.747,40)")
lo = min(range(len(old), len(bars)), key=lambda k: bars[k][2])
print("đáy tuần", bars[lo][2], times[lo], "· đỉnh thứ Năm", max(b[1] for _, b in new if _ < dt.datetime(2026, 12, 3, 22)))
