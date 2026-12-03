# Canh giọng TTS liền (CapCut) theo câu, không cần nhận dạng giọng: python3 scripts/vo-align.py videos/<kênh>/NNNN-<slug>
# Vào: tts.txt (mỗi cụm một đoạn, đúng thứ tự block trong script.md), assets/vo/vo.mp3. Ra: assets/vo.json.
# ponytail: dựa vào việc TTS ngắt đúng ở mọi dấu . , : ? (CapCut 12/2026); giọng người đọc thì cần nhận dạng giọng thật
# Canh cụm từ (ngắt ở . , : ?) với khoảng lặng bằng DP kiểu edit-distance:
# ranh giới có thể không có khoảng lặng (phạt P), khoảng lặng có thể thừa (phạt Q); chi phí = độ dài nói lệch so với số tiếng.
import re,subprocess,json,sys,statistics
vdir=sys.argv[1]; mp3=vdir+'/assets/vo/vo.mp3'
blocks=re.findall(r'<!-- block:(B\d+) -->',open(vdir+'/script.md').read())
paras=[p.strip() for p in open(vdir+'/tts.txt').read().split('\n\n') if p.strip()]
assert len(paras)==len(blocks)
S0=[(b,s) for b,p in zip(blocks,paras) for s in re.split(r'(?<=[.?!])\s+',p) if s]
PH=[];own=[]
for si,(b,s) in enumerate(S0):
  for ph in re.split(r'(?<=[,:])\s+',s): PH.append(ph); own.append(si)
e=subprocess.run(['npx','remotion','ffmpeg','-hide_banner','-i',mp3,'-af','silencedetect=noise=-35dB:d=0.1','-f','null','-'],capture_output=True,text=True,cwd='/Users/hungkieu/Desktop/pr/studio-v2').stderr
st=[float(x) for x in re.findall(r'silence_start: (-?[\d.]+)',e)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
m_=re.search(r'Duration: (\d+):(\d+):([\d.]+)',e); total=int(m_.group(2))*60+float(m_.group(3))
sil=list(zip(st,en+[total]*(len(st)-len(en))))
onset=sil[0][1] if sil[0][0]<0.05 else 0.0; sil=[x for x in sil if x[0]>=0.05]
end=sil[-1][0] if sil and sil[-1][1]>=total-0.05 else total; sil=[x for x in sil if x[1]<total-0.05]
# điểm: 0 = đầu, 1..m = khoảng lặng, m+1 = cuối
pts=[(onset,onset)]+sil+[(end,end)]; M=len(pts)-1
syl=[len(p.split()) for p in PH]; N=len(PH)
speech=(end-onset)-sum(b-a for a,b in sil); rate=sum(syl)/speech
P,Q,K=4.0,2.0,4
INF=1e18; D={(0,0):0}; B={}
for i in range(1,N+1):
  for j in range(1,M+1):
    if (i==N)!=(j==M): continue
    best=INF;arg=None
    for di in range(1,K+1):
      for dj in range(1,K+1):
        pi,pj=i-di,j-dj
        if (pi,pj) not in D: continue
        exp=sum(syl[pi:i])/rate; act=pts[j][0]-pts[pj][1]
        c=D[(pi,pj)]+((act-exp)/(0.2*exp+0.3))**2+P*(di-1)+Q*(dj-1)
        if c<best: best,arg=c,(pi,pj)
    if arg: D[(i,j)]=best;B[(i,j)]=arg
# truy vết, nội suy ranh giới không có khoảng lặng theo số tiếng
i,j=N,M;seg=[]
while (i,j)!=(0,0): pi,pj=B[(i,j)]; seg.append((pi,i,pj,j)); i,j=pi,pj
seg.reverse(); PS=[None]*N; skipped=0; extra=0
for pi,i,pj,j in seg:
  a,b=pts[pj][1],pts[j][0]; tot=sum(syl[pi:i]); c=0
  skipped+=i-pi-1; extra+=j-pj-1
  for k in range(pi,i):
    s0=a+(b-a)*c/tot; c+=syl[k]; PS[k]=(s0,a+(b-a)*c/tot)
rates=[syl[k]/(PS[k][1]-PS[k][0]) for k in range(N)]
print(f'tốc độ nói {rate:.2f} t/s · cụm từ {N} · khoảng lặng {len(sil)} · ranh giới không lặng {skipped} · lặng thừa {extra}')
for k in range(N):
  if not 0.6<rates[k]/rate<1.6: print('  lệch',round(PS[k][0],2),round(rates[k],1),PH[k])
out=[];cnt={}
for si,(b,s) in enumerate(S0):
  ks=[k for k in range(N) if own[k]==si]; a=PS[ks[0]][0]; z=PS[ks[-1]][1]
  cnt[b]=cnt.get(b,0)+1; out.append(dict(block=b,i=cnt[b],text=s,start=round(a,3),dur=round(z-a,3)))
json.dump(out,open(vdir+'/assets/vo.json','w'),ensure_ascii=False,indent=1)
for b in blocks:
  xs=[o for o in out if o['block']==b]; print(b,f"{xs[0]['start']:7.2f} → {xs[-1]['start']+xs[-1]['dur']:7.2f}",'|',xs[0]['text'][:45])
