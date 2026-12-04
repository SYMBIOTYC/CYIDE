import{n as e}from"./rolldown-runtime-428824ca0286.js";import{Dbn as t,GQ as n,Sbn as r,WQ as i,fq as a,hq as o,ofn as s,sfn as c,xbn as l}from"./app-initial-70d544727061.js";import{Dz as u,Sz as d,grt as f,z6 as p}from"./app-initial-4f5d48dfe382.js";import{n as m,t as h}from"./view-3d4bc77accc8.js";import{r as g,t as _}from"./transceiver-url-6925abf837ec.js";function v(e=`https://chatgpt.com/backend-api`){let t=new URL(e);if(!(t.hostname===`chatgpt-staging.com`||t.hostname.endsWith(`.chatgpt-staging.com`))&&t.hostname!==`chatgpt.com`)throw Error(`Unsupported desktop backend`);return _(t).href}var y;function b(){return(b=e((()=>{g(),y=`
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
`})))()}function x(e){let t=(0,C.c)(19),n,o,s,d,f;t[0]===e?(n=t[1],o=t[2],s=t[3],d=t[4],f=t[5]):({conversationId:n,orbitAvatar:d,orbitColor:f,orbitName:o,...s}=e,t[0]=e,t[1]=n,t[2]=o,t[3]=s,t[4]=d,t[5]=f);let p=d===void 0?l.avatar:d,m=f===void 0?r:f,g;t[6]===o?g=t[7]:(g=c(o)?(0,w.jsx)(u,{id:`restricted.aeon.computer.unnamedOrbitControl.brand.dot`,defaultMessage:`Your <b>dot</b> has control`,description:`Status shown while the dot assistant has computer control and its name has not loaded. dot is the untranslated term for the user's agent; the b tag makes it bold.`,values:{b:S}}):(0,w.jsx)(u,{id:`restricted.aeon.computer.orbitControl`,defaultMessage:`{orbitName} has control`,description:`Status below the live computer while the dot has mouse and keyboard control. The orbitName placeholder is the assistant's display name, shown in bold.`,values:{orbitName:(0,w.jsx)(`strong`,{children:o})}}),t[6]=o,t[7]=g);let _=c(o)?null:o,v=m??`cyan`,y;t[8]===v?y=t[9]:(y=i(v),t[8]=v,t[9]=y);let b;t[10]!==n||t[11]!==p?(b=(e,t)=>(0,w.jsx)(a,{className:e,avatar:p,identity:n,animated:t}),t[10]=n,t[11]=p,t[12]=b):b=t[12];let x;return t[13]!==s||t[14]!==g||t[15]!==_||t[16]!==y||t[17]!==b?(x=(0,w.jsx)(h,{...s,assistantControlLabel:g,computerName:_,controlColors:y,renderControlAvatar:b}),t[13]=s,t[14]=g,t[15]=_,t[16]=y,t[17]=b,t[18]=x):x=t[18],x}function S(e){return(0,w.jsx)(`strong`,{children:e})}var C,w;function T(){return(T=e((()=>{C=f(),d(),m(),n(),t(),o(),s(),w=p()})))()}export{b as a,v as i,T as n,y as r,x as t};
//# sourceMappingURL=view-5d07fc41cd05.js.map