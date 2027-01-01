"""Automatic live blog posts. Checks Sleeper every 45 seconds from half an hour before kickoff until the games end, and quits when nothing is close to starting.
Every post comes from the box score: nothing is guessed, a play has to hold up on a second look, and nobody is called a winner."""
import base64,datetime as dt,json,os,time,urllib.error,urllib.request
from zoneinfo import ZoneInfo
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
ET=ZoneInfo('America/Indiana/Indianapolis');REPO=os.environ.get('GITHUB_REPOSITORY','');BRANCH='live-blog';EVERY=45;LIMIT=340*60
# Cody turned this on for week 17 of 2026 only. Any other week needs Cody's yes first.
WEEKS=['2026-17']
LEAGUE={2026:'1380263736232656896'}
NICK={'Cameron':'Cam','Scott A':'Scotty'}
KEYS=['pass_td','rush_td','rec_td','pass_2pt','rush_2pt','rec_2pt','pass_int','fum_lost','fgm','def_td','def_st_td','st_td','int','safe','pass_yd','rush_yd','rec_yd']
SAY={'pass_td':('threw a touchdown','threw {n} touchdowns'),'rush_td':('ran in a touchdown','ran in {n} touchdowns'),'rec_td':('caught a touchdown','caught {n} touchdowns'),
 'pass_2pt':('threw a two-point conversion',)*2,'rush_2pt':('ran in a two-point conversion',)*2,'rec_2pt':('caught a two-point conversion',)*2,
 'pass_int':('threw an interception','threw {n} interceptions'),'fum_lost':('lost a fumble','lost {n} fumbles'),'fgm':('made a field goal','made {n} field goals'),
 'def_td':('scored a touchdown','scored {n} touchdowns'),'def_st_td':('scored on special teams',)*2,'st_td':('scored on a return',)*2,'int':('got an interception','got {n} interceptions'),'safe':('got a safety',)*2}
MARKS={'pass_yd':(300,'passing'),'rush_yd':(100,'rushing'),'rec_yd':(100,'receiving')}
# A few reaction GIFs, each used once a week: touchdowns left on a bench and matchups that change hands.
GIFS={'bench':[['q8C0Ljmy4F6Ss','Homer Simpson backing slowly into a hedge','The Simpsons','200/150'],['WRQBXSCnEFJIuxktnw','A confused woman surrounded by math formulas','Math lady meme','200/128'],['BO6BfA7TZBipy','Andy Dwyer insisting on not crying, while crying','Parks and Recreation','200/216']],
 'lead':[['6nWhy3ulBL7GSCvKw6','Pikachu looking shocked','Surprised Pikachu','200/174'],['GHl7ywzbuT8KQ','Jordan Peele sweating a lot','Key and Peele','200/124'],['i8rIOxZ1kO2l7ybjdt','Sal Vulcano wiping sweat off and saying phew','Sal Vulcano','200/200']]}
TDS=('pass_td','rush_td','rec_td','def_td','def_st_td','st_td')

def get(u): return json.load(urllib.request.urlopen(urllib.request.Request('https://api.sleeper.app/'+u,headers={'User-Agent':'live-blog'}),timeout=30))
def load(n): return json.load(open(os.path.join(ROOT,n)))
def nm(m): return NICK.get(m,m)
def join(a): return a[0] if len(a)==1 else ', '.join(a[:-1])+' and '+a[-1]

def matchups(L,y,w):
  """This week's real matchups. Knocked-out teams and consolation games are left out, the same way the site does it."""
  out=set();gs=[]
  for g in sorted((g for g in L['games'] if g[0]==y and g[1]<=w and g[2]!='Consolation'),key=lambda g:g[1]):
    if g[2]=='Toilet Bowl':
      if g[3] in out or g[4] in out: continue
      if g[1]<w: out.add(g[3] if g[5]<g[6] else g[4])
    if g[1]==w: gs.append({'a':g[3],'b':g[4],'t':g[2],'hs':g[8] if len(g)>8 and g[8] else None})
  return gs

def fetch(y,w,lid): return {'games':get(f'scores/nfl/regular/{y}/{w}'),'mu':get(f'v1/league/{lid}/matchups/{w}'),'stats':get(f'v1/stats/nfl/regular/{y}/{w}'),'tx':get(f'v1/league/{lid}/transactions/{w}')}

def standing(g,pts):
  """One line on the matchup, or on both teams being level."""
  a,b=sorted((g['a'],g['b']),key=lambda m:-pts[m]);x,z=pts[a],pts[b]
  return f"{nm(a)} and {nm(b)} are tied at {x:.2f}." if x==z else f"{nm(a)} leads {nm(b)} {x:.2f} to {z:.2f}."

def moves(st,D,P,tm,inn,by,first,name):
  """Lineup changes and pickups by teams that are still playing. A lineup has to look the same twice before it counts."""
  out=[]
  for t in sorted((t for t in D.get('tx') or [] if t.get('status')=='complete'),key=lambda t:t.get('status_updated') or t['created']):
    i=str(t['transaction_id'])
    if i in st['tx']: continue
    st['tx'].append(i)
    if first: continue
    for r in t.get('roster_ids') or []:
      m=tm.get(r);a=[name(p) for p,x in (t.get('adds') or {}).items() if x==r and p in P];d=[name(p) for p,x in (t.get('drops') or {}).items() if x==r and p in P]
      if m not in inn or not(a or d): continue
      if t['type']=='trade': out.append(f"Trade: {nm(m)} gets {join(a) if a else 'nobody'}.")
      else: out.append(f"{nm(m)} "+' and '.join(([f'added {join(a)}'] if a else [])+([f'dropped {join(d)}'] if d else []))+'.')
  for m in inn:
    now=sorted(p for p in by[m].get('starters') or [] if p in P);L=st['line'].setdefault(m,{'s':now,'n':now})
    if now!=L['s'] and now==L['n']:
      a=[name(p) for p in now if p not in L['s']];d=[name(p) for p in L['s'] if p not in now]
      out.append(f"Lineup change: {nm(m)} "+(f"is starting {join(a)} instead of {join(d)}." if a and d else f'is starting {join(a)}.' if a else f'took {join(d)} out of the lineup.'));L['s']=now
    L['n']=now
  return out

def pregame(st,D,own,P,name,first):
  """One post when a group of games is half an hour away: who has somebody in it."""
  t=time.time();new=[g for g in D['games'] if state(g)=='pre' and 0<g['start_time']/1000-t<=1830 and str(g['game_id']) not in st['soon']]
  if not new: return []
  st['soon']+=[str(g['game_id']) for g in new]
  teams={x for g in new for x in (g['metadata']['away_team'],g['metadata']['home_team'])};at=dt.datetime.fromtimestamp(min(g['start_time'] for g in new)/1000,ET).strftime('%I:%M').lstrip('0')
  byM={}
  for p,o in own.items():
    if o[1] and p in P and P[p][2] in teams: byM.setdefault(o[0],[]).append(name(p))
  what=f"{new[0]['metadata']['away_team']} at {new[0]['metadata']['home_team']} starts at {at}." if len(new)==1 else f'{len(new)} games start around {at}.'
  return [what+' '+(' '.join(f"{nm(m)} has {join(a)}." for m,a in byM.items()) if byM else 'Nobody who is still playing for anything has a starter in '+('it.' if len(new)==1 else 'them.'))]

def tick(st,D,P,tm,gs,used):
  """Compare the box scores with the last look. Returns the new posts and the new state. The first look only takes notes."""
  first='seen' not in st;st=json.loads(json.dumps(st)) if not first else {'seen':{},'wait':{},'lead':{},'game':{},'tx':[],'line':{},'soon':[]}
  for k,v in (('tx',[]),('line',{}),('soon',[])): st.setdefault(k,v)
  by={tm[m['roster_id']]:m for m in D['mu'] if m['roster_id'] in tm};inn=[m for g in gs for m in (g['a'],g['b']) if m in by]
  gm={m:g for g in gs for m in (g['a'],g['b'])}
  pts={m:round(sum(by[m].get('starters_points') or []),2)+next((g['hs']['hs'] for g in gs if g['hs'] and g['hs'].get('m')==m),0) for m in inn}
  own={p:(m,p in (by[m].get('starters') or [])) for m in inn for p in (by[m].get('players') or [])}
  val=lambda p:(by[own[p][0]].get('players_points') or {}).get(p,0) or 0
  name=lambda p:P[p][0] if p in P else p
  posts=pregame(st,D,own,P,name,first)+moves(st,D,P,tm,inn,by,first,name);lines=[];touched=[]
  # Plays. A new one waits for a second look, so a flag or a stat fix never makes it in.
  for p,(m,on) in own.items():
    if p not in P: continue
    s=D['stats'].get(p) or {};old=st['seen'].get(p,{});now={k:s[k] for k in KEYS if s.get(k)};wait=st['wait'].pop(p,{})
    if P[p][1]=='DEF': now={k:v for k,v in now.items() if k in('def_td','def_st_td','int','safe')}
    else: now={k:v for k,v in now.items() if k not in('def_td','def_st_td','int','safe')}
    if first: st['seen'][p]=now;continue
    did=[];hold={}
    for k,v in now.items():
      o=old.get(k,0)
      if v<=o: continue
      if k in MARKS and not(o<MARKS[k][0]<=v): old[k]=v;continue
      if k not in wait: hold[k]=v;continue
      if k in MARKS:
        if min(v,wait[k])>=MARKS[k][0]:
          old[k]=v
          if on: did.append(f'went over {MARKS[k][0]} {MARKS[k][1]} yards')
        continue
      n=int(min(v,wait[k])-o)
      if n>0:
        old[k]=o+n
        if on or k in TDS: did.append(SAY[k][0] if n==1 else SAY[k][1].format(n=n))
      if v>wait[k]: hold[k]=v
    if hold: st['wait'][p]=hold
    st['seen'][p]=old
    if did:
      if on: lines.append((m,f"{name(p)} {join(did)} for {nm(m)} and is up to {val(p):.2f}."));touched.append(m)
      else: lines.append((m,f"{name(p)} {join(did)} on {nm(m)}'s bench."))
  kind={}
  # Lead changes, held for a second look too.
  moved=[]
  for g in gs:
    if g['a'] not in pts or g['b'] not in pts: continue
    k=g['a']+'|'+g['b'];d=pts[g['a']]-pts[g['b']];cur=g['a'] if d>0 else g['b'] if d<0 else '';L=st['lead'].setdefault(k,{'m':cur,'n':cur})
    if cur and cur!=L['m'] and not first:
      if L['n']==cur: moved.append((g,cur,not L['m']));L['m']=cur
    L['n']=cur
  for g in gs:
    mine=[t for m,t in lines if gm[m] is g];mv=next((x for x in moved if x[0] is g),None)
    if not mine and not mv: continue
    o=g['b'] if mv and mv[1]==g['a'] else g['a']
    end=(f"{nm(mv[1])} {'is on the board first' if mv[2] else 'takes the lead'} against {nm(o)}, {pts[mv[1]]:.2f} to {pts[o]:.2f}." if mv else standing(g,pts) if any(m in touched for m in (g['a'],g['b'])) else '')
    t=' '.join(mine+[end]).strip();posts.append(t)
    if mv and not mv[2]: kind[t]='lead'
    elif any("'s bench." in x for x in mine): kind[t]='bench'
  # Games that start, reach halftime or end, as long as somebody in the league has a starter in them.
  start=[];busy=sum(1 for g in D['games'] if state(g)=='on')
  for g in D['games']:
    m=g.get('metadata') or {};i=str(g['game_id']);s=state(g);q=m.get('quarter_num') or 0
    if s=='on' and (q==2 and str(m.get('time_remaining','')) in('0:00','00:00') or str(m.get('quarter','')).lower() in('half','halftime')): s='half'
    was=st['game'].get(i);st['game'][i]=s if not(s=='on' and was=='half') else 'half'
    if first or was==s or was is None: continue
    t=(m['away_team'],m['home_team']);who=[(p,o[0]) for p,o in own.items() if o[1] and p in P and P[p][2] in t]
    if not who: continue
    if s=='on' and was=='pre' and i not in st['soon']: start+=who
    if s=='half' and busy<=2: posts.append(f"Halftime: {score(m)}. "+'; '.join(f"{name(p)} has {val(p):.2f} for {nm(o)}" for p,o in who)+'.')
    if s=='done': posts.append(f"That's the end of {m['away_team']} at {m['home_team']}: {score(m)}. "+'; '.join(f"{name(p)} finishes with {val(p):.2f} for {nm(o)}" for p,o in who)+'.')
  if start:
    byM={}
    for p,o in start: byM.setdefault(o,[]).append(name(p))
    posts.insert(0,'Kickoff. '+' '.join(f"{nm(o)} has {join(a)} going." for o,a in byM.items()))
  out=[]
  for t in posts:
    g=next((g for g in GIFS.get(kind.get(t),[]) if g[0] not in used),None)
    if g: used.append(g[0])
    out.append((t,g))
  return out,st

def score(m):
  a,b=sorted(((m.get('away_score') or 0,m['away_team']),(m.get('home_score') or 0,m['home_team'])),reverse=True);return f'{a[1]} {a[0]}, {b[1]} {b[0]}'
def state(g):
  m=g.get('metadata') or {}
  if g.get('status') in('complete','postponed','canceled') or m.get('is_over'): return 'done'
  return 'on' if g.get('status')=='in_game' or m.get('is_in_progress') else 'pre'

def gh(path,method='GET',body=None):
  r=urllib.request.Request(f'https://api.github.com/repos/{REPO}/{path}',method=method,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+os.environ['GITHUB_TOKEN'],'Accept':'application/vnd.github+json','User-Agent':'live-blog'})
  return json.load(urllib.request.urlopen(r,timeout=30))
def read():
  try: f=gh(f'contents/auto.json?ref={BRANCH}');return json.loads(base64.b64decode(f['content'])),f['sha']
  except urllib.error.HTTPError as e:
    if e.code!=404: raise
  try: gh(f'git/ref/heads/{BRANCH}')
  except urllib.error.HTTPError as e:
    if e.code!=404: raise
    gh('git/refs','POST',{'ref':'refs/heads/'+BRANCH,'sha':gh('git/ref/heads/main')['object']['sha']})
  return {},None
def write(J,sha):
  b={'message':'Live blog post','branch':BRANCH,'content':base64.b64encode(json.dumps(J,ensure_ascii=False,separators=(',',':')).encode()).decode()}
  if sha: b['sha']=sha
  return gh('contents/auto.json','PUT',b)['content']['sha']

def main():
  t0=time.time();L=load('league.json');P=load('sleeper.json')['players']
  if not L.get('live'): return print('No week in progress')
  y,w=L['live'][:2];lid=LEAGUE.get(y)
  if f'{y}-{w}' not in WEEKS: return print('Not turned on for this week')
  if not lid:
    o=next(iter(load('sleeper.json')['owners']));lid=next(l['league_id'] for l in get(f'v1/user/{o}/leagues/nfl/{y}') if l['name']=='Carroll County Premier League')
  tm={int(k):v['m'] for k,v in L['seasons'][str(y)]['teams'].items()};gs=matchups(L,y,w);key=f'{y}-{w}'
  near=lambda G,s=4*3600:any(state(g)=='on' or state(g)=='pre' and g['start_time']/1000-time.time()<s for g in G)
  # GitHub starts scheduled jobs late and skips some, so a job settles in up to four hours early and looks around every five minutes until it gets close.
  J,sha=read()
  if sha is None: sha=write(J,None)
  if not near(get(f'scores/nfl/regular/{y}/{w}')): return print('No game on or starting within four hours')
  W=J.setdefault(key,{'posts':[]});st=W.get('st') or {};last=st.get('at',0)
  # Notes from hours ago would turn into a pile of late posts, so start over.
  if time.time()-last>5400: st={}
  miss=0;idle=0;D={'games':[]}
  while time.time()-t0<LIMIT:
    try:
      D=fetch(y,w,lid);posts,st=tick(st,D,P,tm,gs,W.setdefault('gifs',[]));now=dt.datetime.now(dt.timezone.utc);miss=0
      started=[g['start_time'] for g in D['games'] if g['start_time']/1000<=time.time()+2100]
      day=dt.datetime.fromtimestamp(max(started)/1000,ET).strftime('%Y-%m-%d') if started else None
      for p,gif in posts:
        print(now.strftime('%H:%M:%S'),p,flush=True)
        if day: W['posts'].insert(0,{'at':now.strftime('%Y-%m-%dT%H:%M:%SZ'),'day':day,'auto':1,'text':p,**({'gif':gif} if gif else {})})
      if posts or time.time()-last>900:
        last=st['at']=int(time.time());W['st']=st
        for k in J:
          if k!=key: J[k].pop('st',None)
        try: sha=write(J,sha)
        except urllib.error.HTTPError as e:
          if e.code not in(409,422): raise
          sha=read()[1];sha=write(J,sha)
      idle=0 if near(D['games']) else idle+1
      if idle>=4: break
    except Exception as e:
      miss+=1;print('retry',type(e).__name__,e,flush=True)
      if miss>=20: raise
    time.sleep(EVERY if miss or near(D['games'],2700) else 300)
if __name__=='__main__': main()
