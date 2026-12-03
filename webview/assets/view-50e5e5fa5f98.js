import{n as e}from"./rolldown-runtime-428824ca0286.js";import{HQ as t,Sbn as n,UQ as r,_bn as i,fq as a,gbn as o,hq as s,nfn as c,tfn as l}from"./app-initial-ff0144de356c.js";import{Dz as u,R6 as d,Sz as f,hrt as p}from"./app-initial-c91d744513d3.js";import{n as m,t as h}from"./view-fde795d99269.js";import{r as g,t as _}from"./transceiver-url-13b56db16485.js";function v(e=`https://chatgpt.com/backend-api`){let t=new URL(e);if(!(t.hostname===`chatgpt-staging.com`||t.hostname.endsWith(`.chatgpt-staging.com`))&&t.hostname!==`chatgpt.com`)throw Error(`Unsupported desktop backend`);return _(t).href}var y;function b(){return(b=e((()=>{g(),y=`
import json, os, secrets, subprocess, time
from pathlib import Path
launcher = ["/usr/local/bin/cloud-agent-desktop"]
# Reserved exit codes let the client report failures without exposing subprocess output.
if not os.path.isfile(launcher[0]):
    raise SystemExit(10)
if os.getuid() != 1000:
    raise SystemExit(11)
def status():
    result = subprocess.run(launcher + ["status"], capture_output=True, timeout=5)
    return json.loads(result.stdout) if result.returncode == 0 else None
ready = status()
if not ready or ready.get("status") != "ready":
    subprocess.Popen(
        launcher + ["serve"],
        env={**os.environ, "ORBIT_OS": "true", "BROWSER_HEADLESS": "false"},
        stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        start_new_session=True,
    )
    deadline = time.monotonic() + 95
    while True:
        ready = status()
        if ready and ready.get("status") == "ready":
            break
        if time.monotonic() >= deadline:
            raise SystemExit(12)
        time.sleep(1)
# The controller persists this guest-local service token; never return it to the viewer.
token = os.environ.get("NODE_REPL_AUTH_TOKEN")
if not token:
    try:
        token = json.loads((Path.home() / ".local/state/browser/credentials.json").read_text())["mcp_token"]
    except FileNotFoundError:
        token = secrets.token_urlsafe(32)
try:
    browser = subprocess.run(
        ["/usr/local/bin/cloud-agent-browser-runtime", "activate"],
        env={**os.environ, "DISPLAY": ready["display"], "XAUTHORITY": ready["xauthority"],
             "NODE_REPL_AUTH_TOKEN": token, "ORBIT_OS": "true", "BROWSER_HEADLESS": "false",
             "BROWSER_START_CLOSED": "true", "CUA_REPL_BROWSER_ENV": "cloud",
             "ENABLE_BROWSER_CREDENTIAL_CAPABILITIES": "false"},
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=125,
    )
    ready["browser_ready"] = browser.returncode == 0
except (FileNotFoundError, subprocess.TimeoutExpired):
    ready["browser_ready"] = False
ready["session_id"] = os.environ.get("CODEX_CAAS_SESSION_ID") or ready["session_id"]
print(json.dumps(ready))
`})))()}function x(e){let n=(0,C.c)(19),r,s,l,d,f;n[0]===e?(r=n[1],s=n[2],l=n[3],d=n[4],f=n[5]):({conversationId:r,orbitAvatar:d,orbitColor:f,orbitName:s,...l}=e,n[0]=e,n[1]=r,n[2]=s,n[3]=l,n[4]=d,n[5]=f);let p=d===void 0?o.avatar:d,m=f===void 0?i:f,g;n[6]===s?g=n[7]:(g=c(s)?(0,w.jsx)(u,{id:`restricted.aeon.computer.unnamedOrbitControl.brand.dot`,defaultMessage:`Your <b>dot</b> has control`,description:`Status shown while the dot assistant has computer control and its name has not loaded. dot is the untranslated term for the user's agent; the b tag makes it bold.`,values:{b:S}}):(0,w.jsx)(u,{id:`restricted.aeon.computer.orbitControl`,defaultMessage:`{orbitName} has control`,description:`Status below the live computer while the dot has mouse and keyboard control. The orbitName placeholder is the assistant's display name, shown in bold.`,values:{orbitName:(0,w.jsx)(`strong`,{children:s})}}),n[6]=s,n[7]=g);let _=c(s)?null:s,v=m??`cyan`,y;n[8]===v?y=n[9]:(y=t(v),n[8]=v,n[9]=y);let b;n[10]!==r||n[11]!==p?(b=(e,t)=>(0,w.jsx)(a,{className:e,avatar:p,identity:r,animated:t}),n[10]=r,n[11]=p,n[12]=b):b=n[12];let x;return n[13]!==l||n[14]!==g||n[15]!==_||n[16]!==y||n[17]!==b?(x=(0,w.jsx)(h,{...l,assistantControlLabel:g,computerName:_,controlColors:y,renderControlAvatar:b}),n[13]=l,n[14]=g,n[15]=_,n[16]=y,n[17]=b,n[18]=x):x=n[18],x}function S(e){return(0,w.jsx)(`strong`,{children:e})}var C,w;function T(){return(T=e((()=>{C=p(),f(),m(),r(),n(),s(),l(),w=d()})))()}export{b as a,v as i,T as n,y as r,x as t};
//# sourceMappingURL=view-50e5e5fa5f98.js.map