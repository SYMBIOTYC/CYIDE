export const __rspack_esm_ids=[612380];export const __webpack_modules__={Ovip(e,t,n){let a="var(--color-surface)",i=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 94%,
  var(--color-surface)
)`,r=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 94%,
  var(--color-text-info)
)`,o=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 92%,
  var(--color-surface)
)`,l=`color-mix(
  in lab,
  var(--codex-diffs-surface) 98.5%,
  var(--diffs-mixer)
)`,d=`light-dark(
  color-mix(in lab, var(--diffs-light-bg, #fff) 91%, var(--diffs-addition-base)),
  color-mix(in lab, var(--diffs-dark-bg, #000) 85%, var(--diffs-addition-base))
)`,s=`light-dark(
  color-mix(in lab, var(--diffs-light-bg, #fff) 91%, var(--diffs-deletion-base)),
  color-mix(in lab, var(--diffs-dark-bg, #000) 85%, var(--diffs-deletion-base))
)`,c=`light-dark(
  color-mix(
    in lab,
    var(--diffs-light-bg, #fff) 80%,
    var(--diffs-addition-base)
  ),
  color-mix(
    in lab,
    var(--diffs-dark-bg, #000) 70%,
    var(--diffs-addition-base)
  )
)`,f=`light-dark(
  color-mix(
    in lab,
    var(--diffs-light-bg, #fff) 80%,
    var(--diffs-deletion-base)
  ),
  color-mix(
    in lab,
    var(--diffs-dark-bg, #000) 75%,
    var(--diffs-deletion-base)
  )
)`,u=`
  --codex-diffs-surface: ${a};
  --codex-diffs-context-surface: ${i};
  --codex-diffs-separator-surface: ${r};
  --codex-diffs-hover-surface: ${o};
  --codex-diffs-header-surface: var(--codex-diffs-surface);
  --codex-diffs-context-number: ${l};
  --codex-diffs-addition-number: ${d};
  --codex-diffs-deletion-number: ${s};
  --codex-diffs-addition-hover: ${c};
  --codex-diffs-deletion-hover: ${f};
  /* Keep unhighlighted lines readable while syntax tokens are pending. */
  --diffs-dark: var(--color-text);
  --diffs-light: var(--color-text);
  --diffs-bg-context-override: var(--codex-diffs-context-surface);
  --diffs-bg-separator-override: var(--codex-diffs-separator-surface);
  --diffs-bg-hover-override: var(--codex-diffs-hover-surface);
`;n.d(t,{},{M:function({alignCommentGutter:e=!1,includeDiffHeader:t,includeSimpleLineSeparators:n,rootSelector:a,surface:i,useReviewLineInfoSeparators:r=!1}){let o=t?`[data-diffs-header],
  ${a}`:a,l=n?`
  :host(.composer-diff-simple-line) [data-separator]:empty {
    background-color: transparent;
  }

  :host(.composer-diff-simple-line) [data-separator]:empty::after {
    content: "";
    grid-column: 2 / 3;
    align-self: center;
    margin-inline: 1ch;
    border-top: 1px solid color-mix(in srgb, var(--diffs-fg) 18%, transparent);
  }
`:"",d=e?`
  ${a} [data-column-number] {
    padding-inline-start: calc(var(--spacing) * 10);
  }
`:"",s=r?`
  ${a} [data-column-number] {
    padding-inline: 1.5ch;
    text-align: center;
  }

  ${a} [data-separator='line-info'] :is([data-separator-wrapper], [data-expand-button], [data-separator-content]) {
    border-radius: 0;
  }

  ${a} [data-separator='line-info'] [data-separator-wrapper] {
    padding: 0;
  }

  ${a} [data-unified] [data-separator='line-info'] [data-separator-wrapper] {
    grid-template-columns: var(--diffs-column-number-width) minmax(0, 1fr);
  }

  ${a} [data-unified] [data-separator='line-info'] [data-expand-button] {
    min-width: 0;
  }

  /* Pierre duplicates split separators into each gutter and content cell. */
  ${a} [data-deletions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    background-color: var(--diffs-bg);
    grid-template-columns: minmax(0, 1fr);
  }

  ${a} [data-deletions] [data-gutter] [data-separator='line-info'] [data-separator-content],
  ${a} [data-deletions] [data-content] [data-separator='line-info'] [data-expand-button] {
    display: none;
  }

  ${a} [data-deletions] [data-content] [data-separator='line-info'] [data-separator-wrapper] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  ${a} [data-deletions] [data-content] [data-separator='line-info'] [data-separator-content] {
    grid-column: 1;
  }

  ${a} [data-additions] [data-gutter] [data-separator='line-info'],
  ${a} [data-additions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    background-color: var(--diffs-bg-separator);
  }

  ${a}[data-overflow='scroll'] [data-additions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    width: 100cqi;
  }

  ${a} [data-additions] [data-content] [data-separator='line-info'] [data-separator-wrapper] {
    margin-inline-end: 0;
  }
`:"",c=`
  /* Preserve the pre-beta split-column width instead of reserving a scrollbar gutter in every pane. */
  ${a} [data-code] {
    scrollbar-gutter: auto;
  }

  ${a} [data-line-type='change-addition']:is([data-line], [data-no-newline]) {
    --diffs-computed-diff-line-bg: var(--diffs-bg-addition);
  }

  ${a} [data-line-type='change-addition']:is([data-column-number], [data-gutter-buffer]) {
    --diffs-computed-diff-line-bg: var(--codex-diffs-addition-number);
  }

  ${a} [data-line-type='change-deletion']:is([data-line], [data-no-newline]) {
    --diffs-computed-diff-line-bg: var(--diffs-bg-deletion);
  }

  ${a} [data-line-type='change-deletion']:is([data-column-number], [data-gutter-buffer]) {
    --diffs-computed-diff-line-bg: var(--codex-diffs-deletion-number);
  }

  ${a} [data-line-type='change-addition'][data-hovered]:not([data-selected-line]) {
    --diffs-computed-hovered-line-bg: var(--codex-diffs-addition-hover);
  }

  ${a} [data-line-type='change-deletion'][data-hovered]:not([data-selected-line]) {
    --diffs-computed-hovered-line-bg: var(--codex-diffs-deletion-hover);
  }
`;return`
  [data-unmodified-lines][hidden] { display: none !important; }
  [data-expand-index] [data-separator-content]:hover {
    text-decoration: none;
    & > :not([data-context-message="loading"]) {
      text-decoration: underline;
    }
  }
  [data-context-pending] > svg { visibility: hidden; }
  [data-context-pending] {
    position: relative;
    color: var(--diffs-fg-number);
  }
  [data-context-pending]::after, [data-context-label-pending]::before {
    content: "";
    position: absolute;
    inset: 0;
    margin: auto;
    width: 11px;
    height: 11px;
    box-sizing: border-box;
    border: 1.5px solid currentColor;
    border-inline-end-color: transparent;
    border-radius: 50%;
    animation: codex-context-loading .8s linear infinite;
    animation-play-state: var(--decorative-animation-play-state, running);
  }
  [data-context-label-pending]::before {
    position: static;
    display: inline-block;
    margin-inline-end: .5em;
    vertical-align: middle;
  }
  @keyframes codex-context-loading { to { transform: rotate(1turn); } }
  @media (prefers-reduced-motion: reduce) { [data-context-pending]::after, [data-context-label-pending]::before { animation: none; } }
  [data-context-message="error"] { color: var(--diffs-fg); }
  [data-context-retry] {
    font: inherit;
    color: inherit;
    background: transparent;
    border: 0;
    padding: 0;
    cursor: var(--cursor-interaction);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  ${o} {
    ${u}
    --diffs-bg: ${i} !important;
    background-color: ${i} !important;
  }

  ${a} [data-language-symbol-highlight] {
    background-color: var(--color-background-secondary-ghost-hover) !important;
  }

  ${a} [data-language-symbol-link] {
    text-decoration: underline;
    cursor: var(--cursor-interaction);
  }

  ${a} [data-utility-button] {
    background-color: var(--color-text);
    color: var(--color-surface-secondary);
    border: none;
    border-radius: 4px;
    margin-right: 0;
  }

  ${a} [data-utility-button]:hover {
    background-color: color-mix(
      in srgb,
      var(--color-text) 88%,
      var(--color-surface-secondary)
    );
  }

  ${a} [data-selected-line][data-line-annotation] {
    background-color: var(--diffs-bg);
  }

  [data-placeholder][data-loading] {
    --codex-diffs-placeholder-base: color-mix(
      in srgb,
      var(--color-codex-description) 10%,
      transparent
    );
    --codex-diffs-placeholder-highlight: color-mix(
      in srgb,
      var(--color-codex-description) 16%,
      transparent
    );
    position: relative;
    overflow: hidden;
    background-image: linear-gradient(
      to right,
      var(--codex-diffs-placeholder-base) 0 82%,
      transparent 82%
    );
    background-position: 12px 8px;
    background-size: calc(100% - 24px) 22px;
    background-repeat: repeat-y;
  }

  [data-placeholder][data-loading]::before {
    content: "";
    position: absolute;
    inset: 8px 12px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      var(--codex-diffs-placeholder-highlight) 50%,
      transparent 100%
    );
    transform: translateX(-100%);
    animation: codex-diffs-placeholder-shimmer 3000ms linear infinite;
    mask-image: repeating-linear-gradient(
      to bottom,
      #000 0 14px,
      transparent 14px 22px
    );
  }

  @media (prefers-reduced-motion: reduce) {
    [data-placeholder][data-loading]::before {
      animation: none;
    }
  }

  @keyframes codex-diffs-placeholder-shimmer {
    to {
      transform: translateX(100%);
    }
  }

${c}

  ${a} [data-line-type="change-deletion"][data-column-number]::before {
    background-color: var(--diffs-deletion-base);
    background-image: none;
  }

  /* Cover fractional-pixel gaps between consecutive solid change markers. */
  ${a} [data-line-type="change-addition"][data-column-number]
    + [data-line-type="change-addition"][data-column-number]::before,
  ${a} [data-line-type="change-deletion"][data-column-number]
    + [data-line-type="change-deletion"][data-column-number]::before {
    contain: none;
    top: -1px;
    height: calc(100% + 1px);
  }

${s}

${d}

${l}`},T:function(e,t){return e?"diff"===t?"var(--color-codex-diff-surface)":a:"var(--color-surface-secondary)"}})},oz44(e,t,n){n.d(t,{FileDiffPresentation:()=>C});var a=n("ABep"),i=n("QosV"),r=n("V359"),o=n("D7Ms"),l=n("Q840"),d=n("zd8w"),s=n("F5N3"),c=n("TwSq"),f=n("Ovip"),u=n("NxNN"),h=n("uNhY"),p=n("OWtl"),g=n("tSEg"),m=n("HVBu"),x=n.n(m),v=n("R9dK"),b=n.n(v),y=n("O4M4");function k(e){switch(e.name.split(".").at(-1)?.toLowerCase()){case"ts":case"mts":case"cts":return"typescript";case"tsx":return"tsx";case"js":case"jsx":case"mjs":case"cjs":return"javascript";case"py":case"pyi":return"python";case"rs":return"rust";case"go":return"go";case"java":return"java";default:return}}n("SV8P");let w=new WeakMap,L=(0,l.i1)(g.GD,(e,{get:t})=>{if(!t(u.MN))return!1;let n=t(c.jO)?.location;return n?.domain!=="diff"||n.path!==e||"path"===n.hunkId}),j=(0,l.vU)(p.u,e=>({queryKey:["diff-context-parser",e],queryFn:null==e?o.hT:()=>(async function(e){switch(e){case"javascript":case"typescript":case"tsx":{let{parser:t}=await Promise.all([n.e(652500),n.e(877652)]).then(()=>n("a6Ic"));return t.configure({dialect:{typescript:"ts",tsx:"ts jsx",javascript:"jsx"}[e]})}case"python":return(await Promise.all([n.e(652500),n.e(255674)]).then(()=>n("sDAw"))).parser;case"rust":return(await Promise.all([n.e(652500),n.e(644049)]).then(()=>n("YrxW"))).parser;case"go":return(await Promise.all([n.e(652500),n.e(715154)]).then(()=>n("UOgE"))).parser;case"java":return(await Promise.all([n.e(652500),n.e(652809)]).then(()=>n("fD4l"))).parser}})(e),staleTime:1/0}));function C(e){let t,n=(0,i.c)(2);return n[0]!==e?(t=null==e.reviewPath?(0,a.jsx)(I,{...e}):(0,a.jsx)(D,{...e,reviewPath:e.reviewPath}),n[0]=e,n[1]=t):t=n[1],t}function S(e){return(e.hunkSeparators??"line-info")!=="line-info"||e.expandUnchanged||null!=e.loadDiffFiles?void 0:function(e){let t=e.hunks.at(-1);if(!(e.isPartial||null==t||"new"===e.type||"deleted"===e.type||t.additionLineIndex+t.additionCount===e.additionLines.length&&e.hunks.every(e=>0===e.collapsedBefore)))return k(e)}(e.fileDiff)}function D(e){let t,n,r,o,d,s=(0,i.c)(20),c=(0,l._U)(L,e.reviewPath);s[0]!==e?(t=S(e),s[0]=e,s[1]=t):t=s[1];let f=t;s[2]!==f||s[3]!==c||s[4]!==e.fileDiff?(n=f??(c&&!e.fileDiff.isPartial&&"new"!==e.fileDiff.type&&"deleted"!==e.fileDiff.type?k(e.fileDiff):void 0),s[2]=f,s[3]=c,s[4]=e.fileDiff,s[5]=n):n=s[5];let u=n,{data:h}=(0,l._U)(j,u);s[6]!==f||s[7]!==h||s[8]!==e.fileDiff?(r=null==f?e.fileDiff:(0,y.r)(e.fileDiff,h,w),s[6]=f,s[7]=h,s[8]=e.fileDiff,s[9]=r):r=s[9];let p=r;s[10]!==p||s[11]!==c||s[12]!==u||s[13]!==h||s[14]!==e.lineAnnotations?(o=c?function(e,t,n,a){if(null==t||null==n||e.isPartial||"new"===e.type||"deleted"===e.type)return e;let i=e=>x()(()=>{var a,i,r;let o,l;return a=e,i=t,r=n,o=new Set,(l=function(e){let t=[0];for(let n of e)t.push(t[t.length-1]+n.length);return t}(a))[l.length-1]>1e6||i.parse(a.join("")).iterate({enter({node:e}){if(null==e.parent)return;if(!function(e,t){switch(e){case"javascript":case"typescript":case"tsx":case"java":return"ImportDeclaration"===t.name;case"python":return"ImportStatement"===t.name;case"rust":return null==t.getChild("Vis")&&("UseDeclaration"===t.name||"ExternCrateDeclaration"===t.name);case"go":return"ImportDecl"===t.name}}(r,e))return!1;let t=b()(l,e.from)-1,n=b()(l,e.to-1)-1,i=e.to;for(let t=e.nextSibling;null!=t&&!(t.from>=l[n+1])&&!(t.to>l[n+1])&&["LineComment","BlockComment","Comment"].includes(t.name)&&""===a[n].slice(i-l[n],t.from-l[n]).trim();t=t.nextSibling)i=t.to;if(""!==a[t].slice(0,e.from-l[t]).trim()||""!==a[n].slice(i-l[n]).trim())return!1;let d=!1;if(e.toTree().iterate({enter({type:e}){e.isError&&(d=!0)}}),d)return!1;for(let e=t;e<=n;e+=1)o.add(e);return!1}}),o}),r=i(e.additionLines),o=i(e.deletionLines),l=e.hunks.filter(t=>a?.some(({side:e,lineNumber:n})=>{let a="additions"===e?t.additionStart:t.deletionStart,i="additions"===e?t.additionCount:t.deletionCount;return n>=a&&n<a+i})||!function(e,t,n,a){let i=!1;for(let r of t.hunkContent)if("context"!==r.type){for(let t=r.additionLineIndex;t<r.additionLineIndex+r.additions;t+=1)if(n().has(t))i=!0;else if(e.additionLines[t]?.trim()!=="")return!1;for(let t=r.deletionLineIndex;t<r.deletionLineIndex+r.deletions;t+=1)if(a().has(t))i=!0;else if(e.deletionLines[t]?.trim()!=="")return!1}return i}(e,t,r,o));return l.length===e.hunks.length?e:function(e,t){let n=[],a=[],i=[],r=0,o=0,l=0;for(let d of t){let t=n.length,s=a.length,c=d.hunkContent.map(t=>{let i={...t,additionLineIndex:n.length,deletionLineIndex:a.length};return"context"===t.type?(n.push(...e.additionLines.slice(t.additionLineIndex,t.additionLineIndex+t.lines)),a.push(...e.deletionLines.slice(t.deletionLineIndex,t.deletionLineIndex+t.lines))):(n.push(...e.additionLines.slice(t.additionLineIndex,t.additionLineIndex+t.additions)),a.push(...e.deletionLines.slice(t.deletionLineIndex,t.deletionLineIndex+t.deletions))),i}),f=d.additionStart-(0!==d.additionCount),u=Math.max(f-r,0);i.push({...d,additionLineIndex:t,deletionLineIndex:s,hunkContent:c,collapsedBefore:u,splitLineStart:o+u,unifiedLineStart:l+u}),r=f+d.additionCount,o+=u+d.splitLineCount,l+=u+d.unifiedLineCount}return{...e,additionLines:n,deletionLines:a,hunks:i,isPartial:!0,splitLineCount:o,unifiedLineCount:l,cacheKey:`${e.cacheKey??e.name}:hide-imports:${t.map(e=>e.additionStart).join(",")}`}}(e,l)}(p,h,u,e.lineAnnotations):p,s[10]=p,s[11]=c,s[12]=u,s[13]=h,s[14]=e.lineAnnotations,s[15]=o):o=s[15];let g=o,m=p!==e.fileDiff?3:void 0;return s[16]!==g||s[17]!==e||s[18]!==m?(d=(0,a.jsx)(T,{...e,fileDiff:g,collapsedContextThreshold:m}),s[16]=g,s[17]=e,s[18]=m,s[19]=d):d=s[19],d}function I(e){let t,n,r=(0,i.c)(5);r[0]!==e?(t=S(e),r[0]=e,r[1]=t):t=r[1];let o=t;return r[2]!==o||r[3]!==e?(n=null==o?(0,a.jsx)(T,{...e}):(0,a.jsx)(R,{...e,language:o}),r[2]=o,r[3]=e,r[4]=n):n=r[4],n}function R(e){let t,n,r,o,d=(0,i.c)(10);d[0]!==e?({language:t,...n}=e,d[0]=e,d[1]=t,d[2]=n):(t=d[1],n=d[2]);let{data:s}=(0,l._U)(j,t);d[3]!==s||d[4]!==n.fileDiff?(r=(0,y.r)(n.fileDiff,s),d[3]=s,d[4]=n.fileDiff,d[5]=r):r=d[5];let c=r,f=c!==n.fileDiff?3:void 0;return d[6]!==c||d[7]!==n||d[8]!==f?(o=(0,a.jsx)(T,{...n,fileDiff:c,collapsedContextThreshold:f}),d[6]=c,d[7]=n,d[8]=f,d[9]=o):o=d[9],o}function T(e){let t,n,o,l,c,u,p,g,m,x,v,b,y,k,w,L,j,C,S,D,I,R,T,N,A,E,P=(0,i.c)(53);if(P[0]!==e){let{alignCommentGutter:a,className:i,fileDiff:r,diffIndicators:d,hunkSeparators:s,reviewPath:f,lineAnnotations:h,lineDiffType:D,metrics:I,onGutterUtilityClick:R,onPostRender:T,onPostRenderInstance:N,renderAnnotation:A,selectedLines:E,overflow:$,theme:O,themeType:M,useReviewLineInfoSeparators:B,collapsedContextThreshold:z,...K}=e;y=a,t=i,o=r,k=d,w=s,l=h,c=D,u=I,p=R,g=T,m=N,x=A,b=E,L=$,S=O,j=M,C=B,n=z,v=K,P[0]=e,P[1]=t,P[2]=n,P[3]=o,P[4]=l,P[5]=c,P[6]=u,P[7]=p,P[8]=g,P[9]=m,P[10]=x,P[11]=v,P[12]=b,P[13]=y,P[14]=k,P[15]=w,P[16]=L,P[17]=j,P[18]=C,P[19]=S}else t=P[1],n=P[2],o=P[3],l=P[4],c=P[5],u=P[6],p=P[7],g=P[8],m=P[9],x=P[10],v=P[11],b=P[12],y=P[13],k=P[14],w=P[15],L=P[16],j=P[17],C=P[18],S=P[19];let $=void 0!==y&&y,O=void 0===k?"bars":k,M=void 0===w?"line-info":w,B=void 0===L?"scroll":L,z=void 0===j?"system":j,K=void 0!==C&&C,_=(0,d.useContext)(s.$w);P[20]!==_?(D=null==_?void 0:e=>(0,s.UO)(_,e),P[20]=_,P[21]=D):D=P[21],P[22]===Symbol.for("react.memo_cache_sentinel")?(I=(0,h.S)(),P[22]=I):I=P[22];let Q=null!=p;return P[23]!==g||P[24]!==m?(R=(e,t,n)=>{m?.(e,t,n),"unmount"!==n&&g?.(e)},P[23]=g,P[24]=m,P[25]=R):R=P[25],P[26]!==$||P[27]!==K?(T=(0,f.M)({alignCommentGutter:$,includeDiffHeader:!0,includeSimpleLineSeparators:!0,rootSelector:":is([data-diff], [data-file])",surface:"var(--codex-diffs-surface)",useReviewLineInfoSeparators:K}),P[26]=$,P[27]=K,P[28]=T):T=P[28],P[29]!==n||P[30]!==O||P[31]!==M||P[32]!==c||P[33]!==p||P[34]!==B||P[35]!==v||P[36]!==R||P[37]!==T||P[38]!==Q||P[39]!==S||P[40]!==z?(N={overflow:B,hunkSeparators:M,collapsedContextThreshold:n,themeType:z,theme:S,preferredHighlighter:I,disableFileHeader:!0,diffIndicators:O,enableGutterUtility:Q,lineDiffType:c,onGutterUtilityClick:p,onPostRender:R,unsafeCSS:T,...v},P[29]=n,P[30]=O,P[31]=M,P[32]=c,P[33]=p,P[34]=B,P[35]=v,P[36]=R,P[37]=T,P[38]=Q,P[39]=S,P[40]=z,P[41]=N):N=P[41],P[42]!==o||P[43]!==l||P[44]!==u||P[45]!==x||P[46]!==b||P[47]!==N||P[48]!==D?(A=(0,a.jsx)(r.Q,{deferCleanup:D,fileDiff:o,lineAnnotations:l,metrics:u,renderAnnotation:x,selectedLines:b,options:N}),P[42]=o,P[43]=l,P[44]=u,P[45]=x,P[46]=b,P[47]=N,P[48]=D,P[49]=A):A=P[49],P[50]!==t||P[51]!==A?(E=(0,a.jsx)("div",{className:t,children:A}),P[50]=t,P[51]=A,P[52]=E):E=P[52],E}},kPrN(e,t,n){var a=n("ABep"),i=n("QosV"),r=n("h6e8"),o=n("gQiJ"),l=n("zd8w"),d=n("oz44"),s=n("g0G2"),c=n("NgMj"),f=n("tgV8"),u=n("RxZZ"),h=n("kkEw"),p=n("dDkj"),g=n("a6Zv");function m(e){let t,n,a=(0,i.c)(4),{lineDiffType:o}=e,d=(0,r.iy)();return a[0]!==o||a[1]!==d?(t=()=>{if(null==d)return;let e=d.getDiffRenderOptions();e.lineDiffType!==o&&d.setRenderOptions({...e,lineDiffType:o})},n=[o,d],a[0]=o,a[1]=d,a[2]=t,a[3]=n):(t=a[2],n=a[3]),(0,l.useEffect)(t,n),null}n("wIFP"),n.d(t,{},{FileDiff:function(e){let t,n,r,l,x,v,b,y,k,w,L,j,C,S,D,I,R,T=(0,i.c)(45);T[0]!==e?({alignCommentGutter:l,lineDiffType:t,onPostRenderInstance:n,...r}=e,T[0]=e,T[1]=t,T[2]=n,T[3]=r,T[4]=l):(t=T[1],n=T[2],r=T[3],l=T[4]);let N=void 0!==l&&l,A=(0,p.P)(),E=(0,p._)(A),P=(0,u.iK)(o.oKj.lightCodeThemeId),$=(0,u.iK)(o.oKj.darkCodeThemeId),O=(0,u.iK)(o.oKj.diffMarkerStyle),M=(0,g.Y)(),B="symbols"===O;T[5]!==E||T[6]!==$||T[7]!==P?(x="light"===E?(0,h.oW)(P,"light"):(0,h.oW)($,"dark"),T[5]=E,T[6]=$,T[7]=P,T[8]=x):x=T[8];let z=x;if(T[9]!==N||T[10]!==z||T[11]!==t||T[12]!==n||T[13]!==r||T[14]!==B){let e,i=(0,h.aD)(void 0);T[25]!==r.fileDiff?(e=(0,c._)(r.fileDiff),T[25]=r.fileDiff,T[26]=e):e=T[26];let o=e;b=s.U,T[27]!==t?(y=null==t?null:(0,a.jsx)(m,{lineDiffType:t}),T[27]=t,T[28]=y):y=T[28],v=d.FileDiffPresentation,k=r,w=o,L=N,j=B?"classic":"bars",C=t,T[29]!==n?(S=(e,t,a)=>{(0,f.O8)(e,t),n?.(e,t,a)},T[29]=n,T[30]=S):S=T[30],D={dark:(0,h.oW)(i.id,"dark").name,light:(0,h.oW)(i.id,"light").name},T[9]=N,T[10]=z,T[11]=t,T[12]=n,T[13]=r,T[14]=B,T[15]=v,T[16]=b,T[17]=y,T[18]=k,T[19]=w,T[20]=L,T[21]=j,T[22]=C,T[23]=S,T[24]=D}else v=T[15],b=T[16],y=T[17],k=T[18],w=T[19],L=T[20],j=T[21],C=T[22],S=T[23],D=T[24];let K=null!=M?M?"dark":"light":E;return T[31]!==v||T[32]!==K||T[33]!==k||T[34]!==w||T[35]!==L||T[36]!==j||T[37]!==C||T[38]!==S||T[39]!==D?(I=(0,a.jsx)(v,{...k,fileDiff:w,alignCommentGutter:L,diffIndicators:j,lineDiffType:C,onPostRenderInstance:S,theme:D,themeType:K}),T[31]=v,T[32]=K,T[33]=k,T[34]=w,T[35]=L,T[36]=j,T[37]=C,T[38]=S,T[39]=D,T[40]=I):I=T[40],T[41]!==b||T[42]!==y||T[43]!==I?(R=(0,a.jsxs)(b,{children:[y,I]}),T[41]=b,T[42]=y,T[43]=I,T[44]=R):R=T[44],R}})},g0G2(e,t,n){n.d(t,{},{U:function({children:e}){return e}})},uNhY(e,t,n){n.d(t,{},{S:function(){return"shiki-js"}})},SV8P(e,t,n){var a=n("ld1Y"),i=n("kkEw");let r={comment:["comment"],string:["string"],"string.escape":["constant.character.escape"],"string.regex":["string.regexp"],"text.literal":["markup.inline.raw"],keyword:["keyword","storage.type","storage.modifier"],operator:["keyword.operator"],preproc:["keyword.control.directive"],boolean:["constant.language.boolean","constant.language"],number:["constant.numeric"],constant:["constant"],variable:["variable"],"variable.special":["variable.language"],"variable.parameter":["variable.parameter"],property:["variable.other.property","support.type.property-name"],"property.json_key":["support.type.property-name.json"],function:["entity.name.function","support.function"],constructor:["entity.name.type.class"],type:["entity.name.type","support.type"],attribute:["entity.other.attribute-name"],tag:["entity.name.tag"],punctuation:["punctuation"],link_text:["markup.underline.link"],link_uri:["markup.underline.link","string.other.link"],"diff.plus":["markup.inserted.diff"],"diff.minus":["markup.deleted.diff"],emphasis:["markup.italic"],"emphasis.strong":["markup.bold"],title:["markup.heading"]};for(let e of(0,i.I9)())(0,a.K)(e.name,async()=>(function(e,t){let n=t.tokenColors??t.settings??[],a=n.find(e=>null==e.scope)?.settings,i="light"===t.type?"light":"dark",o=t.fg??t.colors?.["editor.foreground"]??a?.foreground??("light"===i?"#333333":"#bbbbbb"),l=t.bg??t.colors?.["editor.background"]??a?.background??("light"===i?"#ffffff":"#1e1e1e"),d={};for(let[e,t]of Object.entries(r)){let a={},i=-1,r=-1;for(let e of n)for(let n of"string"==typeof e.scope?e.scope.split(","):e.scope??[]){let o=n.trim();o&&t.some(e=>e===o||e.startsWith(`${o}.`))&&(null!=e.settings.foreground&&o.length>=i&&(a.color=e.settings.foreground,i=o.length),null!=e.settings.fontStyle&&o.length>=r&&(a.font_style=e.settings.fontStyle.includes("italic")?"italic":"normal",a.font_weight=e.settings.fontStyle.includes("bold")?700:400,r=o.length))}d[e]=a}return{name:e,type:i,fg:o,bg:l,colors:{...t.colors,"editor.foreground":o,"editor.background":l},textmate:{...t,name:e,type:i,fg:o,bg:l,settings:n},zed:{name:e,appearance:i,style:{"editor.foreground":o,"editor.background":l,syntax:d}}}})(e.name,await e.load()),"diffs")},O4M4(e,t,n){var a=n("hTLy"),i=n.n(a),r=n("R9dK"),o=n.n(r);let l=new Set(["Body","Block","ClassBody","EnumBody","ConstructorBody","InterfaceBody","AnnotationTypeBody","ModuleBody","DeclarationList","FieldDeclarationList","OrderedFieldDeclarationList","EnumVariantList","MatchBlock","FieldInitializerList","StructBody","SwitchBlock","SelectBlock","LiteralValue"]),d=new Set(["ObjectExpression","ArrayExpression","ArrayInitializer","TypeLiteral","DictionaryExpression","SetExpression","TupleExpression","ArrowFunction","ParenthesizedExpression","JSXElement"]);function s(e){return`${e}:structural-context`}function c(e,t,n){let a="additions"===t?e.additionLines:e.deletionLines,r=new Set,s=[0];for(let e of a)s.push(s[s.length-1]+e.length);if(s[s.length-1]>1e6)return r;let c=[],f=[];for(let n of e.hunks)for(let e of n.hunkContent){if("change"!==e.type||0===e[t])continue;let n="additions"===t?e.additionLineIndex:e.deletionLineIndex;c.push(s[n]),f.push(s[n+e[t]])}return 0===c.length||n.parse(a.join("")).iterate({enter({node:e}){let t=i()(f,e.from+1);if(t===f.length||c[t]>=e.to)return!1;if(!l.has(e.name)&&!d.has(e.name))return;let n="ArrowFunction"===e.name?e.getChild("Arrow"):e.firstChild,a=e.lastChild;if(null==n||null==a||n.type.isError||a.type.isError)return;let u=e.from;if(l.has(e.name)){let t=e.parent;u=null==t||l.has(t.name)?e.from:t.from;for(let t=e.prevSibling;null!=t;t=t.prevSibling)if("Body"===t.name||"Block"===t.name){u=t.nextSibling?.from??e.from;break}}let h=o()(s,u)-1,p=o()(s,n.to-1)-1;if(h!==o()(s,e.to-1)-1){r.add(h);for(let e=Math.max(h+1,p-8+2);e<=p;e+=1)r.add(e)}}}),r}n.d(t,{},{A:s,r:function(e,t,n){let a;if(null==t)return e;let{additionLines:i,deletionLines:r}=e,o=n?.get(e.hunks);return o?.parser===t&&o.additionLines===i&&o.deletionLines===r?a=o.hunks:(a=function(e,t){let n=c(e,"additions",t),a=c(e,"deletions",t);if(0===n.size&&0===a.size)return e.hunks;let i=[],r=0,o=0,l=0,d=0;for(let t=0;t<=e.hunks.length;t+=1){let s=e.hunks[t],c=s?.collapsedBefore??e.additionLines.length-r,f=0;for(let t=0;t<c;t+=1){if(!n.has(r+t)&&!a.has(o+t))continue;let s=t;for(;t+1<c&&(n.has(r+t+1)||a.has(o+t+1));)t+=1;let u=t-s+1,h=r+s,p=o+s;i.push({collapsedBefore:s-f,additionStart:h+1,deletionStart:p+1,additionLineIndex:h,deletionLineIndex:p,additionCount:u,deletionCount:u,additionLines:0,deletionLines:0,hunkContent:[{type:"context",lines:u,additionLineIndex:h,deletionLineIndex:p}],splitLineStart:l+s,unifiedLineStart:d+s,splitLineCount:u,unifiedLineCount:u,noEOFCRAdditions:h+u===e.additionLines.length&&!e.additionLines.at(-1)?.endsWith("\n"),noEOFCRDeletions:p+u===e.deletionLines.length&&!e.deletionLines.at(-1)?.endsWith("\n")}),f=t+1}null!=s&&(i.push(0===f?s:{...s,collapsedBefore:c-f}),r=s.additionLineIndex+s.additionCount,o=s.deletionLineIndex+s.deletionCount,l=s.splitLineStart+s.splitLineCount,d=s.unifiedLineStart+s.unifiedLineCount)}return i.length===e.hunks.length?e.hunks:i}(e,t),n?.set(e.hunks,{parser:t,additionLines:i,deletionLines:r,hunks:a})),a===e.hunks?e:{...e,hunks:a,cacheKey:s(e.cacheKey??e.name)}}})},tgV8(e,t,n){var a=n("NRcG"),i=n("hNUc");let r=new WeakMap;function o(e){let t=e.querySelector(i.mZ);return null==t?void 0:r.get(t)}n.d(t,{},{KO:function(e,t,n){let a=o(e),i=a?.getLinePosition(t,n);if(a?.top!=null&&null!=i)return{height:i.height,top:a.top+i.top}},O8:function(e,t){t instanceof a.V&&r.set(e,t)},RN:function(e,t){let n=r.get(e);if(n?.top==null||t<=n.top)return 0;let a=n.getNumericScrollAnchor(t-n.top),i=a?.top??n.height;return n.reconcileHeights()?((a?n.getLinePosition(a.lineNumber,a.side)?.top:n.height)??i)-i:0},kQ:function(e,t){o(e)?.setSelectedLines(t,{notify:!0})}})},MOsl(e,t,n){var a=n("ABep"),i=n("QosV"),r=n("on57"),o=n("zd8w"),l=n("oyxz"),d=n("X3K1"),s=n("V7pv");function c(){}n.d(t,{},{Q:function(e){let t,n,s,c,f=(0,i.c)(8),{delayMs:u,kind:h,lineHeight:p}=e,g=void 0===u?250:u,m=void 0===h?"code":h,[x,v]=(0,o.useState)(g<=0);return(f[0]!==g||f[1]!==x?(t=()=>{if(x)return;let e=window.setTimeout(()=>v(!0),g);return()=>window.clearTimeout(e)},n=[g,x],f[0]=g,f[1]=x,f[2]=t,f[3]=n):(t=f[2],n=f[3]),(0,o.useEffect)(t,n),x)?(f[4]===Symbol.for("react.memo_cache_sentinel")?(s=(0,a.jsx)("span",{className:"sr-only",children:(0,a.jsx)(l.A,{id:"review.fileSource.loading",defaultMessage:"Loading file…",description:"Loading message shown while a workspace file tab loads file contents"})}),f[4]=s):s=f[4],f[5]!==m||f[6]!==p?(c=(0,a.jsxs)("div",{className:"h-full overflow-hidden select-none",role:"status",children:[s,"code"===m?(0,a.jsx)("div",{className:"font-mono text-[length:var(--diffs-font-size)]","aria-hidden":!0,children:[55,35,70,45,60,30,50,65,40,25].map(e=>(0,a.jsxs)("div",{className:"flex h-[var(--diffs-line-height)] items-center",style:{height:p},children:[(0,a.jsx)("div",{className:"box-content w-[var(--diffs-min-number-column-width)] shrink-0 border-e-2 border-transparent ps-[2ch] pe-[1ch]"}),(0,a.jsx)("div",{className:"min-w-0 flex-1 px-[1ch]",children:(0,a.jsx)(d.X,{size:"sm",widthPercent:e})})]},e))}):(0,a.jsx)("div",{className:(0,r.A)("h-full","document"===m?"px-4 py-3":"p-3"),children:"document"===m?(0,a.jsx)(d.P,{lines:10}):(0,a.jsx)("div",{className:"aspect-video w-full",children:(0,a.jsx)(d.X,{size:"fill"})})})]}),f[5]=m,f[6]=p,f[7]=c):c=f[7],c):null},R:function(e){let t,n,r,o=(0,i.c)(5),{children:l}=e;return o[0]!==l?(t=(0,a.jsx)("span",{className:"sr-only",children:l}),o[0]=l,o[1]=t):t=o[1],o[2]===Symbol.for("react.memo_cache_sentinel")?(n=(0,a.jsx)("div",{"aria-hidden":!0,inert:!0,children:(0,a.jsx)(s.H,{isDisabled:!0,label:(0,a.jsx)(d.X,{as:"span",className:"inline-block w-24",size:"sm"}),onPress:c})}),o[2]=n):n=o[2],o[3]!==t?(r=(0,a.jsxs)("div",{className:"h-full overflow-hidden select-none",role:"status",children:[t,n]}),o[3]=t,o[4]=r):r=o[4],r}})},OTo8(e,t,n){var a=n("QosV"),i=n("Q840"),r=n("NdHc");n.d(t,{},{v:function(e,t,n,o){let l,d,s=(0,a.c)(8),c=o?.enabled??!0;s[0]!==e||s[1]!==t?(l=null==e?null:{cwd:e,hostConfig:t},s[0]=e,s[1]=t,s[2]=l):l=s[2];let f=o?.retainRepoWatch;return s[3]!==n||s[4]!==c||s[5]!==l||s[6]!==f?(d={enabled:c,operationSource:n,lookup:l,retainRepoWatch:f},s[3]=n,s[4]=c,s[5]=l,s[6]=f,s[7]=d):d=s[7],(0,i._U)(r.Ko,d)}})},WvjI(e,t,n){var a=n("Q840"),i=n("tl5a"),r=n("tSEg");let o=(0,a.un)(r.GD,({get:e,scope:t})=>{if("local-thread"!==t.value.routeKind)return null;let n=e(i.SG,t.value.conversationId);return null==n?null:{threadId:t.value.conversationId,turnId:n}});n.d(t,{},{U:o})},SpQB(e,t,n){n.d(t,{Zn:()=>y,hs:()=>k,dI:()=>b});var a=n("QosV"),i=n("T0Rc"),r=n("Q840");n("gQiJ");var o=n("zd8w"),l=n("Wf1j"),d=n("SGsN"),s=n("A8rN"),c=n("Igf5"),f=n("WvjI"),u=n("yGJW"),h=n("tSEg"),p=n("kl6F"),g=n("rvFo"),m=n("GaA7"),x=n("q77y");function v(e,t,n,a,i){a?.aborted||e.setQueryData(t,e=>{if(null==e)return e;let t=e.targets.map(e=>e.id===n?{...e,...i}:e);return{...e,availableTargets:t.flatMap(e=>e.available?[e.target]:[]),targets:t}})}function b(e){let t,n,i,o,g,m,x=(0,a.c)(30),{turnId:v,cwd:b,deferEnrichment:y,getOpenPath:L,hostId:j,openPath:C}=e,S=void 0!==y&&y;x[0]!==b||x[1]!==S||x[2]!==L||x[3]!==j||x[4]!==C?(t={cwd:b,hostId:j,isQueryEnabled:S,getOpenPath:L,openPath:C,deferEnrichment:S},x[0]=b,x[1]=S,x[2]=L,x[3]=j,x[4]=C,x[5]=t):t=x[5];let{data:D,isFetching:I}=w(t),R=D?.targets;x[6]!==b||x[7]!==S||x[8]!==j||x[9]!==C||x[10]!==R||x[11]!==v?(n={turnId:v,cwd:b,deferEnrichment:S,hostId:j,openPath:C,targets:R},x[6]=b,x[7]=S,x[8]=j,x[9]=C,x[10]=R,x[11]=v,x[12]=n):n=x[12];let T=function(e){let t,n,i=(0,a.c)(12),{turnId:o,cwd:g,deferEnrichment:m,hostId:x,openPath:v,targets:b}=e,y=(0,r.gh)(h.GD),k=(0,l.A)();i[0]!==k||i[1]!==y?(t=()=>{y.get(d.Id).danger(k.formatMessage({id:"localConversation.openTarget.error",defaultMessage:"Unable to open item",description:"Toast shown when opening a file or website externally fails"}),{errorAnalytics:{toastId:"localConversation.openTarget.error"}})},i[0]=k,i[1]=y,i[2]=t):t=i[2];let w=t;return i[3]!==g||i[4]!==m||i[5]!==x||i[6]!==v||i[7]!==y||i[8]!==w||i[9]!==b||i[10]!==o?(n=(e,t)=>{let{appPath:n,environmentId:a,openMode:i,persistPreferred:r,line:l,column:d,path:k}=t,L=k??v??g;if(!L)return;let j=b?.find(t=>t.target===e&&(t.appPath??null)===(n??null));if(j?.kind==="editor"&&null!=o){let t=y.get(f.U);null!=t&&y.get(u.YV).submitCodexAnalyticsEvent?.({action:"open_in_ide",eventKind:"action",metadata:{target:e},threadId:t.threadId,turnId:o})}r&&g&&y.query.setData(s.pG,{cwd:g,hostId:x,path:v,...m?{deferEnrichment:!0}:{}},t=>t?{...t,preferredTarget:e,targets:t.targets.map(t=>({...t,default:t.target===e||void 0}))}:t),y.get(c.K).mutate({recentFilesThreadId:y.getOwnValue(p.l7).clientThreadId,path:L,conversationId:(0,h.Qm)(y.value)??void 0,environmentId:a,cwd:g??null,target:e,appPath:n,line:l,column:d,openMode:i,...r&&g?{persistPreferredTargetPath:g}:{},hostId:x},{onSuccess:e=>{e.success||w()},onError:w})},i[3]=g,i[4]=m,i[5]=x,i[6]=v,i[7]=y,i[8]=w,i[9]=b,i[10]=o,i[11]=n):n=i[11],n}(n);x[13]!==b||x[14]!==j||x[15]!==C?(i=k({cwd:b,hostId:j,openPath:C}),x[13]=b,x[14]=j,x[15]=C,x[16]=i):i=x[16];let N=i,A=D?.preferredTarget??null;x[17]!==D?.targets?(o=D?.targets??[],x[17]=D?.targets,x[18]=o):o=x[18],x[19]!==D?.availableTargets?(g=D?.availableTargets??[],x[19]=D?.availableTargets,x[20]=g):g=x[20];let E=D?.mode,P=null!=D;return x[21]!==N||x[22]!==I||x[23]!==T||x[24]!==P||x[25]!==A||x[26]!==o||x[27]!==g||x[28]!==E?(m={canLoadTargets:N,preferredTarget:A,targets:o,availableTargets:g,mode:E,hasLoadedTargets:P,isLoadingTargets:I,open:T},x[21]=N,x[22]=I,x[23]=T,x[24]=P,x[25]=A,x[26]=o,x[27]=g,x[28]=E,x[29]=m):m=x[29],m}function y(e){let t,n,i,r,l,d=(0,a.c)(26),{cwd:s,delayMs:c,getOpenPath:f,hostId:u,openPath:h}=e,p=void 0===c?0:c;d[0]!==s||d[1]!==u||d[2]!==h?(t=k({cwd:s,hostId:u,openPath:h}),d[0]=s,d[1]=u,d[2]=h,d[3]=t):t=d[3];let g=t,m=p<=0;d[4]!==s||d[5]!==f||d[6]!==u||d[7]!==h||d[8]!==m?(n={cwd:s,hostId:u,isQueryEnabled:m,getOpenPath:f,openPath:h},d[4]=s,d[5]=f,d[6]=u,d[7]=h,d[8]=m,d[9]=n):n=d[9];let{data:x,refetch:v}=w(n);d[10]!==v?(i=()=>{v()},d[10]=v,d[11]=i):i=d[11];let b=(0,o.useEffectEvent)(i);return d[12]!==g||d[13]!==x||d[14]!==p||d[15]!==b||d[16]!==m?(r=()=>{if(m||!g||null!=x)return;let e=window.setTimeout(b,p);return()=>{window.clearTimeout(e)}},d[12]=g,d[13]=x,d[14]=p,d[15]=b,d[16]=m,d[17]=r):r=d[17],d[18]!==g||d[19]!==s||d[20]!==x||d[21]!==p||d[22]!==u||d[23]!==h||d[24]!==m?(l=[g,s,x,p,u,h,m],d[18]=g,d[19]=s,d[20]=x,d[21]=p,d[22]=u,d[23]=h,d[24]=m,d[25]=l):l=d[25],(0,o.useEffect)(r,l),null}function k({cwd:e,hostId:t,openPath:n}){return!!(e??n)&&!1}function w(e){let t,n,o,l,d,c=(0,a.c)(21),{cwd:f,deferEnrichment:u,getOpenPath:p,hostId:b,isQueryEnabled:y,openPath:w}=e,L=void 0!==u&&u,j=(0,r.gh)(h.GD);c[0]!==f||c[1]!==L||c[2]!==b||c[3]!==w||c[4]!==j.query?(t={cwd:f,hostId:b,path:w,...L?{deferEnrichment:!0}:{}},n=j.query.getOptions(s.pG,t),c[0]=f,c[1]=L,c[2]=b,c[3]=w,c[4]=j.query,c[5]=t,c[6]=n):(t=c[5],n=c[6]);let C=n;return c[7]!==p||c[8]!==t||c[9]!==C||c[10]!==j.queryClient?(o=async e=>{let{signal:n}=e;return async function({params:e,queryClient:t,queryKey:n,signal:a}){var i,r;if(e.deferEnrichment)return async function({params:e,queryClient:t,queryKey:n,signal:a}){let i=m.yM.openIn,r=await (0,s.Ht)(e,a);return a?.aborted?r:(t.setQueryData(n,r),await Promise.all(r.targets.map(async e=>{let r;try{r=(await (0,x.P)(i.detectTarget({target:e.target}),a)).available}catch{v(t,n,e.id,a,{available:!1,resolvedIcon:null});return}if(v(t,n,e.id,a,{available:r,...!r?{resolvedIcon:null}:{}}),!(!r||a?.aborted))try{let{icon:r}=await (0,x.P)(i.loadTargetIcon({target:e.target}),a);v(t,n,e.id,a,{resolvedIcon:r})}catch{v(t,n,e.id,a,{resolvedIcon:null})}})),t.getQueryData(n)??r)}({params:e,queryClient:t,queryKey:n,signal:a});(null==(i=e.hostId)||"local"===i)&&(r=e.path,0);return(0,s.Ht)(e,a)}({params:null==p?t:{...t,path:await p()},queryClient:j.queryClient,queryKey:C.queryKey,signal:n})},c[7]=p,c[8]=t,c[9]=C,c[10]=j.queryClient,c[11]=o):o=c[11],c[12]!==f||c[13]!==b||c[14]!==y||c[15]!==w?(l=k({cwd:f,hostId:b,openPath:w})&&y,c[12]=f,c[13]=b,c[14]=y,c[15]=w,c[16]=l):l=c[16],c[17]!==C||c[18]!==o||c[19]!==l?(d={...C,queryFn:o,enabled:l,staleTime:g.D.ONE_MINUTE},c[17]=C,c[18]=o,c[19]=l,c[20]=d):d=c[20],(0,i.I)(d)}},HWQc(e,t,n){var a=n("ABep"),i=n("QosV"),r=n("Int8"),o=n("on57"),l=n("zd8w"),d=n("oyxz"),s=n("UxN3"),c=n("WClD"),f=n("tKUf"),u=n("uMGj");function h(e){let t,n,f,u,h,m=(0,i.c)(13),{entries:x}=e,[v,b]=(0,l.useState)(!1),y=x.length>8;m[0]!==x||m[1]!==v||m[2]!==y?(t=y&&!v?x.slice(0,8):x,m[0]=x,m[1]=v,m[2]=y,m[3]=t):t=m[3];let k=t;return m[4]===Symbol.for("react.memo_cache_sentinel")?(n=(0,a.jsx)("div",{className:"mb-2 font-medium text-secondary",children:(0,a.jsx)(d.A,{id:"markdown.metadata.title",defaultMessage:"Metadata",description:"Title for rendered Markdown file metadata"})}),m[4]=n):n=m[4],m[5]!==k?(f=(0,a.jsx)(g,{entries:k}),m[5]=k,m[6]=f):f=m[6],m[7]!==v||m[8]!==y?(u=y?(0,a.jsxs)("button",{type:"button","aria-expanded":v,className:"mt-1.5 inline-flex cursor-interaction items-center gap-1 text-secondary hover:text-default",onClick:()=>{b(p)},children:[(0,a.jsx)("span",{children:v?(0,a.jsx)(d.A,{id:"markdown.metadata.showLess",defaultMessage:"Show less",description:"Disclosure control shown when a Markdown metadata preview can collapse additional fields"}):(0,a.jsx)(d.A,{id:"markdown.metadata.showMore",defaultMessage:"Show more",description:"Disclosure control shown when a Markdown metadata preview hides additional fields"})}),(0,a.jsx)(s.bF,{className:(0,o.A)("transition-transform",v?"rotate-180":"rotate-0"),"aria-hidden":!1,asset16:r.K,legacyIcon:c.A,legacyClassName:"icon-2xs"})]}):null,m[7]=v,m[8]=y,m[9]=u):u=m[9],m[10]!==f||m[11]!==u?(h=(0,a.jsxs)("div",{className:"mb-3 rounded-md border border-border/60 bg-text/5 px-3 py-2 text-xs",children:[n,f,u]}),m[10]=f,m[11]=u,m[12]=h):h=m[12],h}function p(e){return!e}function g(e){let t,n,r,l=(0,i.c)(7),{className:d,entries:s}=e;return l[0]!==d?(t=(0,o.A)("grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-3 gap-y-1.5",d),l[0]=d,l[1]=t):t=l[1],l[2]!==s?(n=s.map(m),l[2]=s,l[3]=n):n=l[3],l[4]!==t||l[5]!==n?(r=(0,a.jsx)("dl",{className:t,children:n}),l[4]=t,l[5]=n,l[6]=r):r=l[6],r}function m(e,t){return(0,a.jsxs)("div",{className:"contents",children:[(0,a.jsx)("dt",{className:"truncate font-mono text-secondary",title:e.key,children:e.key}),(0,a.jsx)("dd",{className:"min-w-0 text-default",children:(0,a.jsx)(x,{value:e.value})})]},`${e.key}-${t}`)}function x(e){let t,n=(0,i.c)(6),{value:r}=e;if(Array.isArray(r)){let e,t;return n[0]!==r?(e=r.map(v),n[0]=r,n[1]=e):e=n[1],n[2]!==e?(t=(0,a.jsx)("span",{className:"flex min-w-0 flex-wrap gap-1",children:e}),n[2]=e,n[3]=t):t=n[3],t}let o=0===r.length?'""':r;return n[4]!==o?(t=(0,a.jsx)("span",{className:"font-mono break-words",children:o}),n[4]=o,n[5]=t):t=n[5],t}function v(e,t){return(0,a.jsx)("span",{className:"max-w-full rounded-sm bg-text/10 px-1.5 py-0.5 font-mono break-words",children:0===e.length?'""':e},`${e}-${t}`)}n.d(t,{},{EQ:h,ND:function(e){let t,n,r=(0,i.c)(7),{background:l,className:d,children:s,overflow:c}=e,f="normal"===(void 0===l?"subtle":l)?"bg-surface":"bg-text/5",u="auto"===(void 0===c?"clip":c)?"overflow-auto":"overflow-clip";return r[0]!==d||r[1]!==f||r[2]!==u?(t=(0,o.A)("relative rounded-lg",f,u,d),r[0]=d,r[1]=f,r[2]=u,r[3]=t):t=r[3],r[4]!==s||r[5]!==t?(n=(0,a.jsx)("div",{className:t,children:s}),r[4]=s,r[5]=t,r[6]=n):n=r[6],n},T:function(e){let t,n,r,o,l=(0,i.c)(15),{enableMetadataPreview:d,markdown:s,conversationId:c,cwd:p,hideCodeBlocks:g,hostId:m,isStreaming:x}=e,v=void 0!==d&&d,b=void 0===c?null:c,y=void 0===p?null:p,k=void 0!==x&&x;l[0]!==v||l[1]!==s?(t=v?(0,f.x)(s):null,l[0]=v,l[1]=s,l[2]=t):t=l[2];let w=t,L=w?.body??s;return l[3]!==w?(n=null!=w&&w.entries.length>0?(0,a.jsx)(h,{entries:w.entries}):null,l[3]=w,l[4]=n):n=l[4],l[5]!==b||l[6]!==y||l[7]!==g||l[8]!==m||l[9]!==k||l[10]!==L?(r=(0,a.jsx)(u.K,{className:"text-size-chat",conversationId:b,hideCodeBlocks:g,hostId:m,isStreaming:k,cwd:y,children:L}),l[5]=b,l[6]=y,l[7]=g,l[8]=m,l[9]=k,l[10]=L,l[11]=r):r=l[11],l[12]!==n||l[13]!==r?(o=(0,a.jsxs)("div",{className:"px-4 py-3",children:[n,r]}),l[12]=n,l[13]=r,l[14]=o):o=l[14],o}})},HdSb(e,t,n){var a=n("iiZm");n.d(t,{},{F:function(e,t){let n=e.map(e=>{var t;let n;return{...e,...-1===(n=(t=e.displayPath).lastIndexOf("/"))?{fileName:t,parentPath:""}:{fileName:t.slice(n+1),parentPath:t.slice(0,n)}}}),i=t.trim();if(0===i.length)return n.sort((e,t)=>e.fileName.localeCompare(t.fileName)||e.parentPath.localeCompare(t.parentPath));let r=(0,a.WE)(i);return n.map(e=>({entry:e,score:r(e.fileName)||r(e.displayPath)})).filter(({score:e})=>e>0).sort((e,t)=>t.score-e.score).map(({entry:e})=>e)}})},Qxdj(e,t,n){n.d(t,{TextFileEditorTabContent:()=>c});var a=n("ABep"),i=n("QosV"),r=n("zd8w"),o=n("gvp4"),l=n("oD95"),d=n("Wbrf"),s=n("WFY2");let c=function(e){let t,n=(0,i.c)(2);return n[0]!==e?(t=(0,a.jsx)(f,{...e},e.tabId),n[0]=e,n[1]=t):t=n[1],t};function f(e){let t,n,s,c,f,h,p=(0,i.c)(27),{fileKind:g,hostId:m,onContentChange:x,onSaveChange:v,path:b,renderSlots:y,setTabState:k,tabState:w,tabId:L}=e;p[0]!==m||p[1]!==b||p[2]!==L||p[3]!==w.lineToReveal?(t={hostId:m,line:w.lineToReveal,path:b,tabId:L},p[0]=m,p[1]=b,p[2]=L,p[3]=w.lineToReveal,p[4]=t):t=p[4];let j=(0,d.M)(t),C=(0,r.useRef)(0);p[5]!==m||p[6]!==x||p[7]!==b||p[8]!==k?(n=e=>{if(k(t=>t.draft===e?t:{...t,draft:e}),null==x)return;let t=C.current=C.current+1;null!=e?x(e.content):(0,o.readSavedPlanContent)({hostId:m,path:b}).then(e=>{C.current===t&&x(e)}).catch(u)},p[5]=m,p[6]=x,p[7]=b,p[8]=k,p[9]=n):n=p[9];let S=n;p[10]!==k?(s=e=>{k(t=>t.lineToReveal===e?{...t,lineToReveal:void 0}:t)},p[10]=k,p[11]=s):s=p[11];let D=s,I=null==w.lineToReveal?w.scrollTop:null;return p[12]!==j||p[13]!==v?(c=e=>{j.onSaveChange(e),v?.(e)},p[12]=j,p[13]=v,p[14]=c):c=p[14],p[15]!==k?(f=e=>{k(t=>t.scrollTop===e?t:{...t,scrollTop:e})},p[15]=k,p[16]=f):f=p[16],p[17]!==g||p[18]!==S||p[19]!==D||p[20]!==j||p[21]!==y||p[22]!==I||p[23]!==c||p[24]!==f||p[25]!==w.draft?(h=(0,a.jsx)(l.z,{...j,editorParentClassName:"h-full overflow-hidden",fileKind:g,initialDraft:w.draft,initialScrollTop:I,onLineRevealHandled:D,onDraftChange:S,onSaveChange:c,onScrollChange:f,renderSlots:y}),p[17]=g,p[18]=S,p[19]=D,p[20]=j,p[21]=y,p[22]=I,p[23]=c,p[24]=f,p[25]=w.draft,p[26]=h):h=p[26],h}function u(e){s.v.warning("Failed to update saved plan content",{safe:{},sensitive:{error:e}})}},kkEw(e,t,n){n.d(t,{aD:()=>a.aDj,oW:()=>l,I9:()=>o});var a=n("gQiJ"),i=n("SMzt");let r={[i.Rg.AYU]:{dark:d("ayu-dark",()=>n.e(33247).then(()=>n("eNz5")))},[i.Rg.CATPPUCCIN]:{dark:d("catppuccin-mocha",()=>n.e(402734).then(()=>n("ed7L"))),light:d("catppuccin-latte",()=>n.e(571858).then(()=>n("R3uT")))},[i.Rg.ABSOLUTELY]:{dark:d("Absolutely Dark",()=>n.e(220243).then(()=>n.t("L0sD",19))),light:d("Absolutely Light",()=>n.e(607291).then(()=>n.t("i0wK",19)))},[i.Rg.CODEX]:{dark:d("Codex Dark",()=>n.e(366084).then(()=>n.t("i4nh",19))),light:d("Codex Light",()=>n.e(61942).then(()=>n.t("sEmq",19)))},[i.Rg.DRACULA]:{dark:d("dracula",()=>n.e(21885).then(()=>n("FUKF")))},[i.Rg.EVERFOREST]:{dark:d("everforest-dark",()=>n.e(773959).then(()=>n("dzPG"))),light:d("everforest-light",()=>n.e(818495).then(()=>n("UQgL")))},[i.Rg.GITHUB]:{dark:d("github-dark-default",()=>n.e(370905).then(()=>n("dOHO"))),light:d("github-light-default",()=>n.e(722017).then(()=>n("vosZ")))},[i.Rg.GRUVBOX]:{dark:d("gruvbox-dark-medium",()=>n.e(631953).then(()=>n("J8sX"))),light:d("gruvbox-light-medium",()=>n.e(416361).then(()=>n("Vizg")))},[i.Rg.LINEAR]:{dark:d("Linear Dark",()=>n.e(101912).then(()=>n.t("Aup8",19))),light:d("Linear Light",()=>n.e(583762).then(()=>n.t("Zmpt",19)))},[i.Rg.LOBSTER]:{dark:d("Lobster Dark",()=>n.e(233122).then(()=>n.t("Ouzr",19)))},[i.Rg.MATERIAL]:{dark:d("material-theme-darker",()=>n.e(939684).then(()=>n("rhk3")))},[i.Rg.MATRIX]:{dark:d("Matrix Dark",()=>n.e(894220).then(()=>n.t("t8qm",19)))},[i.Rg.MONOKAI]:{dark:d("monokai",()=>n.e(53709).then(()=>n("GBId")))},[i.Rg.NIGHT_OWL]:{dark:d("night-owl",()=>n.e(100450).then(()=>n("DOYB")))},[i.Rg.NORD]:{dark:d("nord",()=>n.e(301746).then(()=>n("zkIA")))},[i.Rg.NOTION]:{dark:d("Notion Dark",()=>n.e(1444).then(()=>n.t("PNJE",19))),light:d("Notion Light",()=>n.e(802582).then(()=>n.t("GQSi",19)))},[i.Rg.OG]:{dark:d("OG Dark",()=>n.e(797075).then(()=>n.t("CABk",19)))},[i.Rg.OSCURANGE]:{dark:d("Oscurange",()=>n.e(660933).then(()=>n.t("xrtt",19)))},[i.Rg.ONE]:{dark:d("one-dark-pro",()=>n.e(391298).then(()=>n("jIEz"))),light:d("one-light",()=>n.e(225750).then(()=>n("EiaD")))},[i.Rg.PROOF]:{light:d("Proof Light",()=>n.e(848341).then(()=>n.t("l9FY",19)))},[i.Rg.RAYCAST]:{dark:d("Raycast Dark",()=>n.e(720712).then(()=>n.t("NRWZ",19))),light:d("Raycast Light",()=>n.e(323106).then(()=>n.t("Aa5z",19)))},[i.Rg.ROSE_PINE]:{dark:d("rose-pine-moon",()=>n.e(757265).then(()=>n("MRBZ"))),light:d("rose-pine-dawn",()=>n.e(327938).then(()=>n("iUJo")))},[i.Rg.SENTRY]:{dark:d("Sentry Dark",()=>n.e(929734).then(()=>n.t("ddRp",19)))},[i.Rg.SOLARIZED]:{dark:d("solarized-dark",()=>n.e(854189).then(()=>n("YQJc"))),light:d("solarized-light",()=>n.e(899573).then(()=>n("JJ80")))},[i.Rg.TOKYO_NIGHT]:{dark:d("tokyo-night",()=>n.e(110734).then(()=>n("QD5o")))},[i.Rg.TEMPLE]:{dark:d("Temple Dark",()=>n.e(872908).then(()=>n.t("bzAW",19)))},[i.Rg.VERCEL]:{dark:d("Vercel Dark",()=>n.e(820950).then(()=>n.t("aE4H",19))),light:d("Vercel Light",()=>n.e(3528).then(()=>n.t("wyj1",19)))},[i.Rg.VSCODE_PLUS]:{dark:d("dark-plus",()=>n.e(574308).then(()=>n("Ql0N"))),light:d("light-plus",()=>n.e(442836).then(()=>n("Vs6L")))},[i.Rg.XCODE]:{dark:d("Xcode Dark",()=>n.e(617562).then(()=>n.t("nao7",19))),light:d("Xcode Light",()=>n.e(600788).then(()=>n.t("W6Nn",19)))}};function o(){return Object.values(r).flatMap(e=>Object.values(e))}function l(e,t){let{id:n}=(0,i.aD)(e,t),a=r[n][t];if(null==a)throw Error(`Missing ${t} code theme registration`);return a}function d(e,t){let n;return{name:e,load:()=>(null==n&&(n=t().then(({default:e})=>e).catch(e=>{throw n=void 0,e})),n)}}},PFPr(e,t,n){let a=(0,(n("Bl13")).a)({name:"across-arrow-right-light-16",canvas:{width:16,height:16,viewBox:"0 0 16 16",frame:{x:0,y:0,width:16,height:16},inkBounds:{x:2.141602,y:1.474609,width:11.711304,height:13.050781},visualBounds:{x:2.141602,y:1.474609,width:11.711304,height:13.050781}},paint:{kind:"monochrome"},optical:{shape:"non-circular",bounds:{x:2.141602,y:1.474609,width:11.711304,height:13.050781},center:{x:7.997254,y:8},insets:{top:1.474609,right:2.147094,bottom:1.47461,left:2.141602},anchors:{frame:{x:8,y:8},ink:{x:7.997254,y:8},foreground:{x:7.997254,y:8}}},capabilities:["icon"],body:['<path d="M8 10.475c0.2875 0 0.525 0.2375 0.525 0.525v3c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-3c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/> <path d="M10.3375 4.9625c0.2125-0.2 0.5375-0.2 0.7375 0l2.5875 2.5875c0.25 0.25 0.25 0.65 0 0.9l-2.5875 2.5875c-0.2 0.2-0.525 0.2-0.7375 0-0.2-0.2-0.2-0.5375 0-0.7375l1.775-1.775h-9.45c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h9.45l-1.775-1.775c-0.2-0.2-0.2-0.5375 0-0.7375z" fill="currentColor"/> <path d="M8 1.475c0.2875 0 0.525 0.2375 0.525 0.525v3c0 0.2875-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.2375-0.525-0.525v-3c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/>']});n.d(t,{},{o:a})},ld1Y(e,t,n){var a=n("p4tQ");n.d(t,{},{K:function(e,t,n="textmate"){let i=a.q.get(e)??{};null!=i[n]?console.error("SharedHighlight.registerCustomTheme: theme name and type already registered",e,n):(i[n]=t,a.q.set(e,i))}})},Cjgx(e,t,n){var a=n("bQyS"),i=n("zd8w"),r=n("ABep");let o=(0,i.createContext)(void 0);n.d(t,{},{Bi:function(){return(0,i.useContext)(o)},eo:function({children:e,createEditor:t}){let n=(0,a.K)((e,n,a)=>t(e,n,a));return(0,r.jsx)(o.Provider,{value:n,children:e})}})},Zes4(e,t,n){var a=n("zd8w");n("ABep");let i=(0,a.createContext)(void 0);n.d(t,{},{Te:function(){return(0,a.useContext)(i)},Xg:i})},h6e8(e,t,n){var a=n("zd8w");n("ABep");let i=(0,a.createContext)(void 0);n.d(t,{},{Al:i,iy:function(){return(0,a.useContext)(i)}})},drbC(e,t,n){n.d(t,{},{C0:{position:"absolute",top:0,bottom:0,textAlign:"center",whiteSpace:"normal",touchAction:"none"},Zk:function(){return null},rS:{display:"contents"}})},c7dS(e,t,n){var a=n("ABep");n.d(t,{},{$:function(e,t){return"u"<typeof window&&null!=t?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("template",{shadowrootmode:"open",dangerouslySetInnerHTML:{__html:t}}),e]}):(0,a.jsx)(a.Fragment,{children:e})}})},bQyS(e,t,n){var a=n("zd8w");n.d(t,{},{K:function(e){let t=(0,a.useRef)(e);return(0,a.useInsertionEffect)(()=>void(t.current=e)),(0,a.useCallback)((...e)=>t.current(...e),[])}})},uX71(e,t,n){n.d(t,{},{t:function(e,t){return e?.cacheKey!=null||t?.cacheKey!=null?e?.cacheKey===t?.cacheKey:e?.contents===t?.contents&&e?.name===t?.name&&e?.lang===t?.lang}})},abZZ(e,t,n){n.d(t,{},{A:function(e,t){let n=t||{};return(""===e[e.length-1]?[...e,""]:e).join((n.padRight?" ":"")+","+(!1===n.padLeft?"":" ")).trim()},q:function(e){let t=[],n=String(e||""),a=n.indexOf(","),i=0,r=!1;for(;!r;){-1===a&&(a=n.length,r=!0);let e=n.slice(i,a).trim();(e||!r)&&t.push(e),i=a+1,a=n.indexOf(",",i)}return t}})},N3yO(e,t,n){let a=/[ \t\n\f\r]/g;function i(e){return""===e.replace(a,"")}n.d(t,{},{m:function(e){return"object"==typeof e?"text"===e.type&&i(e.value):i(e)}})},gMH0(e,t,n){n.d(t,{},{A:function(e){return e.join(" ").trim()},q:function(e){let t=String(e||"").trim();return t?t.split(/[ \t\n\r\f]+/g):[]}})}};
//# sourceMappingURL=612380.fb1e697381.js.map