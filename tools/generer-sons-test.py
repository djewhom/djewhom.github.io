import numpy as np, wave, os
from scipy.signal import butter, lfilter
SR=44100
rng=np.random.default_rng(7)
def t(d): return np.linspace(0,d,int(SR*d),endpoint=False)
def env(n,a=.005,r=.1,curve=3):
    e=np.ones(n); na=max(1,int(a*SR)); nr=max(1,int(r*SR))
    e[:na]=np.linspace(0,1,na); e[-nr:]*=np.linspace(1,0,nr)**curve; return e
def expdec(d,k): return np.exp(-k*t(d))
def bp(x,lo,hi):
    b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(b,a,x)
def lp(x,f):
    b,a=butter(2,f/(SR/2),'low'); return lfilter(b,a,x)
def hp(x,f):
    b,a=butter(2,f/(SR/2),'high'); return lfilter(b,a,x)
def tone(f,d,harm=(1,.3,.1)):
    x=np.zeros(int(SR*d)); tt=t(d)
    for i,h in enumerate(harm): x+=h*np.sin(2*np.pi*f*(i+1)*tt)
    return x
def norm(x,peak=.8): return x/np.max(np.abs(x))*peak
def echo(x,delay,gain,n=3):
    out=np.concatenate([x,np.zeros(int(SR*delay*n))])
    for i in range(1,n+1):
        s=int(SR*delay*i); out[s:s+len(x)]+=x*gain**i
    return out
def mix(parts,total):
    out=np.zeros(int(SR*total))
    for off,x in parts:
        s=int(off*SR); e=min(len(out),s+len(x)); out[s:e]+=x[:e-s]
    return out
S={}
# radar ping
p=tone(1320,.5,(1,.2))*expdec(.5,9); S['univers-salon']=norm(echo(p,.16,.45,2),.7)
# activation : montée douce
S['activation']=norm(mix([(0,tone(660,.25)*env(int(.25*SR),.01,.2)),(.12,tone(880,.25)*env(int(.25*SR),.01,.2)),(.24,tone(1320,.5)*expdec(.5,5))],.8),.6)
# Académie : gong chaleureux + carillon
g=sum(np.sin(2*np.pi*f*t(2.2))*a for f,a in [(196,1),(392*1.0,.5),(588,.35),(822,.2)])*expdec(2.2,2.2)
c=tone(784,1.2,(1,.3))*expdec(1.2,4)
S['academie-ouverture']=norm(mix([(0,g),(.35,c*.6)],2.4),.75)
# carnet : froissement de papier + claquement léger
n=bp(rng.standard_normal(int(.5*SR)),1500,7000)*env(int(.5*SR),.01,.25)*(1+.6*np.sin(2*np.pi*14*t(.5)))
S['carnet-ouverture']=norm(n,.55)
# tourner une planche : swish
d=.28; n=bp(rng.standard_normal(int(d*SR)),800,6000)
sw=np.sin(np.pi*np.linspace(0,1,len(n)))**2; S['planche-tourner']=norm(n*sw,.5)
# visionneuse : pop doux
d=.22; f=np.linspace(500,900,int(d*SR)); S['visionneuse-ouverture']=norm(np.sin(2*np.pi*np.cumsum(f)/SR)*expdec(d,14),.55)
# quiz validation : tic
S['quiz-validation']=norm(tone(1000,.12,(1,.3))*expdec(.12,30),.55)
# juste : arpège ascendant
S['quiz-juste']=norm(mix([(i*.11,tone(f,.5,(1,.25))*expdec(.5,6)) for i,f in enumerate([523,659,784,1047])],.9),.65)
# faux : deux notes descendantes
S['quiz-faux']=norm(mix([(0,tone(300,.35,(1,.5,.2))*expdec(.35,6)),(.18,tone(225,.5,(1,.5,.2))*expdec(.5,5))],.8),.6)
# bouton article : pop
d=.2; f=np.linspace(700,420,int(d*SR)); S['article-bouton']=norm(np.sin(2*np.pi*np.cumsum(f)/SR)*expdec(d,16),.6)
# Super Saiyan : montée d'énergie + éclat
d=2.6; tt=t(d); f=np.linspace(70,520,len(tt))**1.0*(1+0.0*tt)
ph=2*np.pi*np.cumsum(f)/SR
saw=sum(np.sin(k*ph)/k for k in range(1,9))
crack=bp(rng.standard_normal(len(tt)),300,3000)*(tt/d)**2*.5
trem=1+.35*np.sin(2*np.pi*(8+14*tt/d)*tt)
x=(saw*.5+crack)*trem*(tt/d)**1.3
burst=hp(rng.standard_normal(int(.5*SR)),1500)*expdec(.5,7)*.9
sh=np.concatenate([x*np.concatenate([np.ones(len(x)-int(.05*SR)),np.linspace(1,0,int(.05*SR))]),np.zeros(int(.6*SR))])
sh[int((d-.05)*SR):int((d-.05)*SR)+len(burst)]+=burst
sh[int((d-.05)*SR):]+=np.concatenate([tone(392,.9,(1,.5,.3))*expdec(.9,3)*.5,np.zeros(0)])[:len(sh)-int((d-.05)*SR)]
S['transformation-ssj']=norm(sh,.8)
# Shenron : grondement grave + éclair + souffle
d=3.4; tt=t(d)
rum=lp(rng.standard_normal(len(tt)),140)*np.sin(np.pi*tt/d)**.7
dr=sum(np.sin(2*np.pi*f*tt+np.sin(2*np.pi*.7*tt))*a for f,a in [(55,1),(82,.6),(110,.4)])*np.sin(np.pi*np.clip(tt/d,0,1))**.8
th=hp(rng.standard_normal(int(.35*SR)),900)*expdec(.35,12)
swell=bp(rng.standard_normal(len(tt)),200,1200)*np.sin(np.pi*tt/d)**2*.35
x=rum*6+dr*.7+swell
x=x/np.max(np.abs(x))*.7
x[int(.05*SR):int(.05*SR)+len(th)]+=th*.7
x[int(1.2*SR):int(1.2*SR)+len(th)]+=th*.35
S['shenron-invocation']=norm(x,.85)
os.makedirs('/tmp/snd/out',exist_ok=True)
for k,x in S.items():
    x=np.clip(x,-1,1); w=wave.open(f'/tmp/snd/out/{k}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
    print(k,round(len(x)/SR,2))
