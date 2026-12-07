export const __rspack_esm_ids=[333008];export const __webpack_modules__={Ovip(e,t,n){let i="var(--color-surface)",r=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 94%,
  var(--color-surface)
)`,a=`color-mix(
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
)`,u=`light-dark(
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
)`,c=`light-dark(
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
)`,f=`
  --codex-diffs-surface: ${i};
  --codex-diffs-context-surface: ${r};
  --codex-diffs-separator-surface: ${a};
  --codex-diffs-hover-surface: ${o};
  --codex-diffs-header-surface: var(--codex-diffs-surface);
  --codex-diffs-context-number: ${l};
  --codex-diffs-addition-number: ${d};
  --codex-diffs-deletion-number: ${s};
  --codex-diffs-addition-hover: ${u};
  --codex-diffs-deletion-hover: ${c};
  /* Keep unhighlighted lines readable while syntax tokens are pending. */
  --diffs-dark: var(--color-text);
  --diffs-light: var(--color-text);
  --diffs-bg-context-override: var(--codex-diffs-context-surface);
  --diffs-bg-separator-override: var(--codex-diffs-separator-surface);
  --diffs-bg-hover-override: var(--codex-diffs-hover-surface);
`;n.d(t,{},{M:function({alignCommentGutter:e=!1,includeDiffHeader:t,includeSimpleLineSeparators:n,rootSelector:i,surface:r,useReviewLineInfoSeparators:a=!1}){let o=t?`[data-diffs-header],
  ${i}`:i,l=n?`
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
  ${i} [data-column-number] {
    padding-inline-start: calc(var(--spacing) * 10);
  }
`:"",s=a?`
  ${i} [data-column-number] {
    padding-inline: 1.5ch;
    text-align: center;
  }

  ${i} [data-separator='line-info'] :is([data-separator-wrapper], [data-expand-button], [data-separator-content]) {
    border-radius: 0;
  }

  ${i} [data-separator='line-info'] [data-separator-wrapper] {
    padding: 0;
  }

  ${i} [data-unified] [data-separator='line-info'] [data-separator-wrapper] {
    grid-template-columns: var(--diffs-column-number-width) minmax(0, 1fr);
  }

  ${i} [data-unified] [data-separator='line-info'] [data-expand-button] {
    min-width: 0;
  }

  /* Pierre duplicates split separators into each gutter and content cell. */
  ${i} [data-deletions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    background-color: var(--diffs-bg);
    grid-template-columns: minmax(0, 1fr);
  }

  ${i} [data-deletions] [data-gutter] [data-separator='line-info'] [data-separator-content],
  ${i} [data-deletions] [data-content] [data-separator='line-info'] [data-expand-button] {
    display: none;
  }

  ${i} [data-deletions] [data-content] [data-separator='line-info'] [data-separator-wrapper] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  ${i} [data-deletions] [data-content] [data-separator='line-info'] [data-separator-content] {
    grid-column: 1;
  }

  ${i} [data-additions] [data-gutter] [data-separator='line-info'],
  ${i} [data-additions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    background-color: var(--diffs-bg-separator);
  }

  ${i}[data-overflow='scroll'] [data-additions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    width: 100cqi;
  }

  ${i} [data-additions] [data-content] [data-separator='line-info'] [data-separator-wrapper] {
    margin-inline-end: 0;
  }
`:"",u=`
  /* Preserve the pre-beta split-column width instead of reserving a scrollbar gutter in every pane. */
  ${i} [data-code] {
    scrollbar-gutter: auto;
  }

  ${i} [data-line-type='change-addition']:is([data-line], [data-no-newline]) {
    --diffs-computed-diff-line-bg: var(--diffs-bg-addition);
  }

  ${i} [data-line-type='change-addition']:is([data-column-number], [data-gutter-buffer]) {
    --diffs-computed-diff-line-bg: var(--codex-diffs-addition-number);
  }

  ${i} [data-line-type='change-deletion']:is([data-line], [data-no-newline]) {
    --diffs-computed-diff-line-bg: var(--diffs-bg-deletion);
  }

  ${i} [data-line-type='change-deletion']:is([data-column-number], [data-gutter-buffer]) {
    --diffs-computed-diff-line-bg: var(--codex-diffs-deletion-number);
  }

  ${i} [data-line-type='change-addition'][data-hovered]:not([data-selected-line]) {
    --diffs-computed-hovered-line-bg: var(--codex-diffs-addition-hover);
  }

  ${i} [data-line-type='change-deletion'][data-hovered]:not([data-selected-line]) {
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
    ${f}
    --diffs-bg: ${r} !important;
    background-color: ${r} !important;
  }

  ${i} [data-language-symbol-highlight] {
    background-color: var(--color-background-secondary-ghost-hover) !important;
  }

  ${i} [data-language-symbol-link] {
    text-decoration: underline;
    cursor: var(--cursor-interaction);
  }

  ${i} [data-utility-button] {
    background-color: var(--color-text);
    color: var(--color-surface-secondary);
    border: none;
    border-radius: 4px;
    margin-right: 0;
  }

  ${i} [data-utility-button]:hover {
    background-color: color-mix(
      in srgb,
      var(--color-text) 88%,
      var(--color-surface-secondary)
    );
  }

  ${i} [data-selected-line][data-line-annotation] {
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

${u}

  ${i} [data-line-type="change-deletion"][data-column-number]::before {
    background-color: var(--diffs-deletion-base);
    background-image: none;
  }

  /* Cover fractional-pixel gaps between consecutive solid change markers. */
  ${i} [data-line-type="change-addition"][data-column-number]
    + [data-line-type="change-addition"][data-column-number]::before,
  ${i} [data-line-type="change-deletion"][data-column-number]
    + [data-line-type="change-deletion"][data-column-number]::before {
    contain: none;
    top: -1px;
    height: calc(100% + 1px);
  }

${s}

${d}

${l}`},T:function(e,t){return e?"diff"===t?"var(--color-codex-diff-surface)":i:"var(--color-surface-secondary)"}})},oz44(e,t,n){n.d(t,{FileDiffPresentation:()=>C});var i=n("ABep"),r=n("QosV"),a=n("V359"),o=n("D7Ms"),l=n("Q840"),d=n("zd8w"),s=n("F5N3"),u=n("TwSq"),c=n("Ovip"),f=n("NxNN"),p=n("uNhY"),h=n("OWtl"),g=n("tSEg"),m=n("HVBu"),x=n.n(m),b=n("R9dK"),v=n.n(b),k=n("O4M4");function y(e){switch(e.name.split(".").at(-1)?.toLowerCase()){case"ts":case"mts":case"cts":return"typescript";case"tsx":return"tsx";case"js":case"jsx":case"mjs":case"cjs":return"javascript";case"py":case"pyi":return"python";case"rs":return"rust";case"go":return"go";case"java":return"java";default:return}}n("SV8P");let w=new WeakMap,D=(0,l.i1)(g.GD,(e,{get:t})=>{if(!t(f.MN))return!1;let n=t(u.jO)?.location;return n?.domain!=="diff"||n.path!==e||"path"===n.hunkId}),L=(0,l.vU)(h.u,e=>({queryKey:["diff-context-parser",e],queryFn:null==e?o.hT:()=>(async function(e){switch(e){case"javascript":case"typescript":case"tsx":{let{parser:t}=await Promise.all([n.e(652500),n.e(877652)]).then(()=>n("a6Ic"));return t.configure({dialect:{typescript:"ts",tsx:"ts jsx",javascript:"jsx"}[e]})}case"python":return(await Promise.all([n.e(652500),n.e(255674)]).then(()=>n("sDAw"))).parser;case"rust":return(await Promise.all([n.e(652500),n.e(644049)]).then(()=>n("YrxW"))).parser;case"go":return(await Promise.all([n.e(652500),n.e(715154)]).then(()=>n("UOgE"))).parser;case"java":return(await Promise.all([n.e(652500),n.e(652809)]).then(()=>n("fD4l"))).parser}})(e),staleTime:1/0}));function C(e){let t,n=(0,r.c)(2);return n[0]!==e?(t=null==e.reviewPath?(0,i.jsx)(R,{...e}):(0,i.jsx)(j,{...e,reviewPath:e.reviewPath}),n[0]=e,n[1]=t):t=n[1],t}function S(e){return(e.hunkSeparators??"line-info")!=="line-info"||e.expandUnchanged||null!=e.loadDiffFiles?void 0:function(e){let t=e.hunks.at(-1);if(!(e.isPartial||null==t||"new"===e.type||"deleted"===e.type||t.additionLineIndex+t.additionCount===e.additionLines.length&&e.hunks.every(e=>0===e.collapsedBefore)))return y(e)}(e.fileDiff)}function j(e){let t,n,a,o,d,s=(0,r.c)(20),u=(0,l._U)(D,e.reviewPath);s[0]!==e?(t=S(e),s[0]=e,s[1]=t):t=s[1];let c=t;s[2]!==c||s[3]!==u||s[4]!==e.fileDiff?(n=c??(u&&!e.fileDiff.isPartial&&"new"!==e.fileDiff.type&&"deleted"!==e.fileDiff.type?y(e.fileDiff):void 0),s[2]=c,s[3]=u,s[4]=e.fileDiff,s[5]=n):n=s[5];let f=n,{data:p}=(0,l._U)(L,f);s[6]!==c||s[7]!==p||s[8]!==e.fileDiff?(a=null==c?e.fileDiff:(0,k.r)(e.fileDiff,p,w),s[6]=c,s[7]=p,s[8]=e.fileDiff,s[9]=a):a=s[9];let h=a;s[10]!==h||s[11]!==u||s[12]!==f||s[13]!==p||s[14]!==e.lineAnnotations?(o=u?function(e,t,n,i){if(null==t||null==n||e.isPartial||"new"===e.type||"deleted"===e.type)return e;let r=e=>x()(()=>{var i,r,a;let o,l;return i=e,r=t,a=n,o=new Set,(l=function(e){let t=[0];for(let n of e)t.push(t[t.length-1]+n.length);return t}(i))[l.length-1]>1e6||r.parse(i.join("")).iterate({enter({node:e}){if(null==e.parent)return;if(!function(e,t){switch(e){case"javascript":case"typescript":case"tsx":case"java":return"ImportDeclaration"===t.name;case"python":return"ImportStatement"===t.name;case"rust":return null==t.getChild("Vis")&&("UseDeclaration"===t.name||"ExternCrateDeclaration"===t.name);case"go":return"ImportDecl"===t.name}}(a,e))return!1;let t=v()(l,e.from)-1,n=v()(l,e.to-1)-1,r=e.to;for(let t=e.nextSibling;null!=t&&!(t.from>=l[n+1])&&!(t.to>l[n+1])&&["LineComment","BlockComment","Comment"].includes(t.name)&&""===i[n].slice(r-l[n],t.from-l[n]).trim();t=t.nextSibling)r=t.to;if(""!==i[t].slice(0,e.from-l[t]).trim()||""!==i[n].slice(r-l[n]).trim())return!1;let d=!1;if(e.toTree().iterate({enter({type:e}){e.isError&&(d=!0)}}),d)return!1;for(let e=t;e<=n;e+=1)o.add(e);return!1}}),o}),a=r(e.additionLines),o=r(e.deletionLines),l=e.hunks.filter(t=>i?.some(({side:e,lineNumber:n})=>{let i="additions"===e?t.additionStart:t.deletionStart,r="additions"===e?t.additionCount:t.deletionCount;return n>=i&&n<i+r})||!function(e,t,n,i){let r=!1;for(let a of t.hunkContent)if("context"!==a.type){for(let t=a.additionLineIndex;t<a.additionLineIndex+a.additions;t+=1)if(n().has(t))r=!0;else if(e.additionLines[t]?.trim()!=="")return!1;for(let t=a.deletionLineIndex;t<a.deletionLineIndex+a.deletions;t+=1)if(i().has(t))r=!0;else if(e.deletionLines[t]?.trim()!=="")return!1}return r}(e,t,a,o));return l.length===e.hunks.length?e:function(e,t){let n=[],i=[],r=[],a=0,o=0,l=0;for(let d of t){let t=n.length,s=i.length,u=d.hunkContent.map(t=>{let r={...t,additionLineIndex:n.length,deletionLineIndex:i.length};return"context"===t.type?(n.push(...e.additionLines.slice(t.additionLineIndex,t.additionLineIndex+t.lines)),i.push(...e.deletionLines.slice(t.deletionLineIndex,t.deletionLineIndex+t.lines))):(n.push(...e.additionLines.slice(t.additionLineIndex,t.additionLineIndex+t.additions)),i.push(...e.deletionLines.slice(t.deletionLineIndex,t.deletionLineIndex+t.deletions))),r}),c=d.additionStart-(0!==d.additionCount),f=Math.max(c-a,0);r.push({...d,additionLineIndex:t,deletionLineIndex:s,hunkContent:u,collapsedBefore:f,splitLineStart:o+f,unifiedLineStart:l+f}),a=c+d.additionCount,o+=f+d.splitLineCount,l+=f+d.unifiedLineCount}return{...e,additionLines:n,deletionLines:i,hunks:r,isPartial:!0,splitLineCount:o,unifiedLineCount:l,cacheKey:`${e.cacheKey??e.name}:hide-imports:${t.map(e=>e.additionStart).join(",")}`}}(e,l)}(h,p,f,e.lineAnnotations):h,s[10]=h,s[11]=u,s[12]=f,s[13]=p,s[14]=e.lineAnnotations,s[15]=o):o=s[15];let g=o,m=h!==e.fileDiff?3:void 0;return s[16]!==g||s[17]!==e||s[18]!==m?(d=(0,i.jsx)(I,{...e,fileDiff:g,collapsedContextThreshold:m}),s[16]=g,s[17]=e,s[18]=m,s[19]=d):d=s[19],d}function R(e){let t,n,a=(0,r.c)(5);a[0]!==e?(t=S(e),a[0]=e,a[1]=t):t=a[1];let o=t;return a[2]!==o||a[3]!==e?(n=null==o?(0,i.jsx)(I,{...e}):(0,i.jsx)(A,{...e,language:o}),a[2]=o,a[3]=e,a[4]=n):n=a[4],n}function A(e){let t,n,a,o,d=(0,r.c)(10);d[0]!==e?({language:t,...n}=e,d[0]=e,d[1]=t,d[2]=n):(t=d[1],n=d[2]);let{data:s}=(0,l._U)(L,t);d[3]!==s||d[4]!==n.fileDiff?(a=(0,k.r)(n.fileDiff,s),d[3]=s,d[4]=n.fileDiff,d[5]=a):a=d[5];let u=a,c=u!==n.fileDiff?3:void 0;return d[6]!==u||d[7]!==n||d[8]!==c?(o=(0,i.jsx)(I,{...n,fileDiff:u,collapsedContextThreshold:c}),d[6]=u,d[7]=n,d[8]=c,d[9]=o):o=d[9],o}function I(e){let t,n,o,l,u,f,h,g,m,x,b,v,k,y,w,D,L,C,S,j,R,A,I,$,E,O,N=(0,r.c)(53);if(N[0]!==e){let{alignCommentGutter:i,className:r,fileDiff:a,diffIndicators:d,hunkSeparators:s,reviewPath:c,lineAnnotations:p,lineDiffType:j,metrics:R,onGutterUtilityClick:A,onPostRender:I,onPostRenderInstance:$,renderAnnotation:E,selectedLines:O,overflow:P,theme:T,themeType:B,useReviewLineInfoSeparators:F,collapsedContextThreshold:z,...U}=e;k=i,t=r,o=a,y=d,w=s,l=p,u=j,f=R,h=A,g=I,m=$,x=E,v=O,D=P,S=T,L=B,C=F,n=z,b=U,N[0]=e,N[1]=t,N[2]=n,N[3]=o,N[4]=l,N[5]=u,N[6]=f,N[7]=h,N[8]=g,N[9]=m,N[10]=x,N[11]=b,N[12]=v,N[13]=k,N[14]=y,N[15]=w,N[16]=D,N[17]=L,N[18]=C,N[19]=S}else t=N[1],n=N[2],o=N[3],l=N[4],u=N[5],f=N[6],h=N[7],g=N[8],m=N[9],x=N[10],b=N[11],v=N[12],k=N[13],y=N[14],w=N[15],D=N[16],L=N[17],C=N[18],S=N[19];let P=void 0!==k&&k,T=void 0===y?"bars":y,B=void 0===w?"line-info":w,F=void 0===D?"scroll":D,z=void 0===L?"system":L,U=void 0!==C&&C,_=(0,d.useContext)(s.$w);N[20]!==_?(j=null==_?void 0:e=>(0,s.UO)(_,e),N[20]=_,N[21]=j):j=N[21],N[22]===Symbol.for("react.memo_cache_sentinel")?(R=(0,p.S)(),N[22]=R):R=N[22];let M=null!=h;return N[23]!==g||N[24]!==m?(A=(e,t,n)=>{m?.(e,t,n),"unmount"!==n&&g?.(e)},N[23]=g,N[24]=m,N[25]=A):A=N[25],N[26]!==P||N[27]!==U?(I=(0,c.M)({alignCommentGutter:P,includeDiffHeader:!0,includeSimpleLineSeparators:!0,rootSelector:":is([data-diff], [data-file])",surface:"var(--codex-diffs-surface)",useReviewLineInfoSeparators:U}),N[26]=P,N[27]=U,N[28]=I):I=N[28],N[29]!==n||N[30]!==T||N[31]!==B||N[32]!==u||N[33]!==h||N[34]!==F||N[35]!==b||N[36]!==A||N[37]!==I||N[38]!==M||N[39]!==S||N[40]!==z?($={overflow:F,hunkSeparators:B,collapsedContextThreshold:n,themeType:z,theme:S,preferredHighlighter:R,disableFileHeader:!0,diffIndicators:T,enableGutterUtility:M,lineDiffType:u,onGutterUtilityClick:h,onPostRender:A,unsafeCSS:I,...b},N[29]=n,N[30]=T,N[31]=B,N[32]=u,N[33]=h,N[34]=F,N[35]=b,N[36]=A,N[37]=I,N[38]=M,N[39]=S,N[40]=z,N[41]=$):$=N[41],N[42]!==o||N[43]!==l||N[44]!==f||N[45]!==x||N[46]!==v||N[47]!==$||N[48]!==j?(E=(0,i.jsx)(a.Q,{deferCleanup:j,fileDiff:o,lineAnnotations:l,metrics:f,renderAnnotation:x,selectedLines:v,options:$}),N[42]=o,N[43]=l,N[44]=f,N[45]=x,N[46]=v,N[47]=$,N[48]=j,N[49]=E):E=N[49],N[50]!==t||N[51]!==E?(O=(0,i.jsx)("div",{className:t,children:E}),N[50]=t,N[51]=E,N[52]=O):O=N[52],O}},kPrN(e,t,n){var i=n("ABep"),r=n("QosV"),a=n("h6e8"),o=n("gQiJ"),l=n("zd8w"),d=n("oz44"),s=n("g0G2"),u=n("NgMj"),c=n("tgV8"),f=n("RxZZ"),p=n("kkEw"),h=n("dDkj"),g=n("a6Zv");function m(e){let t,n,i=(0,r.c)(4),{lineDiffType:o}=e,d=(0,a.iy)();return i[0]!==o||i[1]!==d?(t=()=>{if(null==d)return;let e=d.getDiffRenderOptions();e.lineDiffType!==o&&d.setRenderOptions({...e,lineDiffType:o})},n=[o,d],i[0]=o,i[1]=d,i[2]=t,i[3]=n):(t=i[2],n=i[3]),(0,l.useEffect)(t,n),null}n("wIFP"),n.d(t,{},{FileDiff:function(e){let t,n,a,l,x,b,v,k,y,w,D,L,C,S,j,R,A,I=(0,r.c)(45);I[0]!==e?({alignCommentGutter:l,lineDiffType:t,onPostRenderInstance:n,...a}=e,I[0]=e,I[1]=t,I[2]=n,I[3]=a,I[4]=l):(t=I[1],n=I[2],a=I[3],l=I[4]);let $=void 0!==l&&l,E=(0,h.P)(),O=(0,h._)(E),N=(0,f.iK)(o.oKj.lightCodeThemeId),P=(0,f.iK)(o.oKj.darkCodeThemeId),T=(0,f.iK)(o.oKj.diffMarkerStyle),B=(0,g.Y)(),F="symbols"===T;I[5]!==O||I[6]!==P||I[7]!==N?(x="light"===O?(0,p.oW)(N,"light"):(0,p.oW)(P,"dark"),I[5]=O,I[6]=P,I[7]=N,I[8]=x):x=I[8];let z=x;if(I[9]!==$||I[10]!==z||I[11]!==t||I[12]!==n||I[13]!==a||I[14]!==F){let e,r=(0,p.aD)(void 0);I[25]!==a.fileDiff?(e=(0,u._)(a.fileDiff),I[25]=a.fileDiff,I[26]=e):e=I[26];let o=e;v=s.U,I[27]!==t?(k=null==t?null:(0,i.jsx)(m,{lineDiffType:t}),I[27]=t,I[28]=k):k=I[28],b=d.FileDiffPresentation,y=a,w=o,D=$,L=F?"classic":"bars",C=t,I[29]!==n?(S=(e,t,i)=>{(0,c.O8)(e,t),n?.(e,t,i)},I[29]=n,I[30]=S):S=I[30],j={dark:(0,p.oW)(r.id,"dark").name,light:(0,p.oW)(r.id,"light").name},I[9]=$,I[10]=z,I[11]=t,I[12]=n,I[13]=a,I[14]=F,I[15]=b,I[16]=v,I[17]=k,I[18]=y,I[19]=w,I[20]=D,I[21]=L,I[22]=C,I[23]=S,I[24]=j}else b=I[15],v=I[16],k=I[17],y=I[18],w=I[19],D=I[20],L=I[21],C=I[22],S=I[23],j=I[24];let U=null!=B?B?"dark":"light":O;return I[31]!==b||I[32]!==U||I[33]!==y||I[34]!==w||I[35]!==D||I[36]!==L||I[37]!==C||I[38]!==S||I[39]!==j?(R=(0,i.jsx)(b,{...y,fileDiff:w,alignCommentGutter:D,diffIndicators:L,lineDiffType:C,onPostRenderInstance:S,theme:j,themeType:U}),I[31]=b,I[32]=U,I[33]=y,I[34]=w,I[35]=D,I[36]=L,I[37]=C,I[38]=S,I[39]=j,I[40]=R):R=I[40],I[41]!==v||I[42]!==k||I[43]!==R?(A=(0,i.jsxs)(v,{children:[k,R]}),I[41]=v,I[42]=k,I[43]=R,I[44]=A):A=I[44],A}})},g0G2(e,t,n){n.d(t,{},{U:function({children:e}){return e}})},uNhY(e,t,n){n.d(t,{},{S:function(){return"shiki-js"}})},SV8P(e,t,n){var i=n("ld1Y"),r=n("kkEw");let a={comment:["comment"],string:["string"],"string.escape":["constant.character.escape"],"string.regex":["string.regexp"],"text.literal":["markup.inline.raw"],keyword:["keyword","storage.type","storage.modifier"],operator:["keyword.operator"],preproc:["keyword.control.directive"],boolean:["constant.language.boolean","constant.language"],number:["constant.numeric"],constant:["constant"],variable:["variable"],"variable.special":["variable.language"],"variable.parameter":["variable.parameter"],property:["variable.other.property","support.type.property-name"],"property.json_key":["support.type.property-name.json"],function:["entity.name.function","support.function"],constructor:["entity.name.type.class"],type:["entity.name.type","support.type"],attribute:["entity.other.attribute-name"],tag:["entity.name.tag"],punctuation:["punctuation"],link_text:["markup.underline.link"],link_uri:["markup.underline.link","string.other.link"],"diff.plus":["markup.inserted.diff"],"diff.minus":["markup.deleted.diff"],emphasis:["markup.italic"],"emphasis.strong":["markup.bold"],title:["markup.heading"]};for(let e of(0,r.I9)())(0,i.K)(e.name,async()=>(function(e,t){let n=t.tokenColors??t.settings??[],i=n.find(e=>null==e.scope)?.settings,r="light"===t.type?"light":"dark",o=t.fg??t.colors?.["editor.foreground"]??i?.foreground??("light"===r?"#333333":"#bbbbbb"),l=t.bg??t.colors?.["editor.background"]??i?.background??("light"===r?"#ffffff":"#1e1e1e"),d={};for(let[e,t]of Object.entries(a)){let i={},r=-1,a=-1;for(let e of n)for(let n of"string"==typeof e.scope?e.scope.split(","):e.scope??[]){let o=n.trim();o&&t.some(e=>e===o||e.startsWith(`${o}.`))&&(null!=e.settings.foreground&&o.length>=r&&(i.color=e.settings.foreground,r=o.length),null!=e.settings.fontStyle&&o.length>=a&&(i.font_style=e.settings.fontStyle.includes("italic")?"italic":"normal",i.font_weight=e.settings.fontStyle.includes("bold")?700:400,a=o.length))}d[e]=i}return{name:e,type:r,fg:o,bg:l,colors:{...t.colors,"editor.foreground":o,"editor.background":l},textmate:{...t,name:e,type:r,fg:o,bg:l,settings:n},zed:{name:e,appearance:r,style:{"editor.foreground":o,"editor.background":l,syntax:d}}}})(e.name,await e.load()),"diffs")},O4M4(e,t,n){var i=n("hTLy"),r=n.n(i),a=n("R9dK"),o=n.n(a);let l=new Set(["Body","Block","ClassBody","EnumBody","ConstructorBody","InterfaceBody","AnnotationTypeBody","ModuleBody","DeclarationList","FieldDeclarationList","OrderedFieldDeclarationList","EnumVariantList","MatchBlock","FieldInitializerList","StructBody","SwitchBlock","SelectBlock","LiteralValue"]),d=new Set(["ObjectExpression","ArrayExpression","ArrayInitializer","TypeLiteral","DictionaryExpression","SetExpression","TupleExpression","ArrowFunction","ParenthesizedExpression","JSXElement"]);function s(e){return`${e}:structural-context`}function u(e,t,n){let i="additions"===t?e.additionLines:e.deletionLines,a=new Set,s=[0];for(let e of i)s.push(s[s.length-1]+e.length);if(s[s.length-1]>1e6)return a;let u=[],c=[];for(let n of e.hunks)for(let e of n.hunkContent){if("change"!==e.type||0===e[t])continue;let n="additions"===t?e.additionLineIndex:e.deletionLineIndex;u.push(s[n]),c.push(s[n+e[t]])}return 0===u.length||n.parse(i.join("")).iterate({enter({node:e}){let t=r()(c,e.from+1);if(t===c.length||u[t]>=e.to)return!1;if(!l.has(e.name)&&!d.has(e.name))return;let n="ArrowFunction"===e.name?e.getChild("Arrow"):e.firstChild,i=e.lastChild;if(null==n||null==i||n.type.isError||i.type.isError)return;let f=e.from;if(l.has(e.name)){let t=e.parent;f=null==t||l.has(t.name)?e.from:t.from;for(let t=e.prevSibling;null!=t;t=t.prevSibling)if("Body"===t.name||"Block"===t.name){f=t.nextSibling?.from??e.from;break}}let p=o()(s,f)-1,h=o()(s,n.to-1)-1;if(p!==o()(s,e.to-1)-1){a.add(p);for(let e=Math.max(p+1,h-8+2);e<=h;e+=1)a.add(e)}}}),a}n.d(t,{},{A:s,r:function(e,t,n){let i;if(null==t)return e;let{additionLines:r,deletionLines:a}=e,o=n?.get(e.hunks);return o?.parser===t&&o.additionLines===r&&o.deletionLines===a?i=o.hunks:(i=function(e,t){let n=u(e,"additions",t),i=u(e,"deletions",t);if(0===n.size&&0===i.size)return e.hunks;let r=[],a=0,o=0,l=0,d=0;for(let t=0;t<=e.hunks.length;t+=1){let s=e.hunks[t],u=s?.collapsedBefore??e.additionLines.length-a,c=0;for(let t=0;t<u;t+=1){if(!n.has(a+t)&&!i.has(o+t))continue;let s=t;for(;t+1<u&&(n.has(a+t+1)||i.has(o+t+1));)t+=1;let f=t-s+1,p=a+s,h=o+s;r.push({collapsedBefore:s-c,additionStart:p+1,deletionStart:h+1,additionLineIndex:p,deletionLineIndex:h,additionCount:f,deletionCount:f,additionLines:0,deletionLines:0,hunkContent:[{type:"context",lines:f,additionLineIndex:p,deletionLineIndex:h}],splitLineStart:l+s,unifiedLineStart:d+s,splitLineCount:f,unifiedLineCount:f,noEOFCRAdditions:p+f===e.additionLines.length&&!e.additionLines.at(-1)?.endsWith("\n"),noEOFCRDeletions:h+f===e.deletionLines.length&&!e.deletionLines.at(-1)?.endsWith("\n")}),c=t+1}null!=s&&(r.push(0===c?s:{...s,collapsedBefore:u-c}),a=s.additionLineIndex+s.additionCount,o=s.deletionLineIndex+s.deletionCount,l=s.splitLineStart+s.splitLineCount,d=s.unifiedLineStart+s.unifiedLineCount)}return r.length===e.hunks.length?e.hunks:r}(e,t),n?.set(e.hunks,{parser:t,additionLines:r,deletionLines:a,hunks:i})),i===e.hunks?e:{...e,hunks:i,cacheKey:s(e.cacheKey??e.name)}}})},tgV8(e,t,n){var i=n("NRcG"),r=n("hNUc");let a=new WeakMap;function o(e){let t=e.querySelector(r.mZ);return null==t?void 0:a.get(t)}n.d(t,{},{KO:function(e,t,n){let i=o(e),r=i?.getLinePosition(t,n);if(i?.top!=null&&null!=r)return{height:r.height,top:i.top+r.top}},O8:function(e,t){t instanceof i.V&&a.set(e,t)},RN:function(e,t){let n=a.get(e);if(n?.top==null||t<=n.top)return 0;let i=n.getNumericScrollAnchor(t-n.top),r=i?.top??n.height;return n.reconcileHeights()?((i?n.getLinePosition(i.lineNumber,i.side)?.top:n.height)??r)-r:0},kQ:function(e,t){o(e)?.setSelectedLines(t,{notify:!0})}})},kkEw(e,t,n){n.d(t,{aD:()=>i.aDj,oW:()=>l,I9:()=>o});var i=n("gQiJ"),r=n("SMzt");let a={[r.Rg.AYU]:{dark:d("ayu-dark",()=>n.e(33247).then(()=>n("eNz5")))},[r.Rg.CATPPUCCIN]:{dark:d("catppuccin-mocha",()=>n.e(402734).then(()=>n("ed7L"))),light:d("catppuccin-latte",()=>n.e(571858).then(()=>n("R3uT")))},[r.Rg.ABSOLUTELY]:{dark:d("Absolutely Dark",()=>n.e(220243).then(()=>n.t("L0sD",19))),light:d("Absolutely Light",()=>n.e(607291).then(()=>n.t("i0wK",19)))},[r.Rg.CODEX]:{dark:d("Codex Dark",()=>n.e(366084).then(()=>n.t("i4nh",19))),light:d("Codex Light",()=>n.e(61942).then(()=>n.t("sEmq",19)))},[r.Rg.DRACULA]:{dark:d("dracula",()=>n.e(21885).then(()=>n("FUKF")))},[r.Rg.EVERFOREST]:{dark:d("everforest-dark",()=>n.e(773959).then(()=>n("dzPG"))),light:d("everforest-light",()=>n.e(818495).then(()=>n("UQgL")))},[r.Rg.GITHUB]:{dark:d("github-dark-default",()=>n.e(370905).then(()=>n("dOHO"))),light:d("github-light-default",()=>n.e(722017).then(()=>n("vosZ")))},[r.Rg.GRUVBOX]:{dark:d("gruvbox-dark-medium",()=>n.e(631953).then(()=>n("J8sX"))),light:d("gruvbox-light-medium",()=>n.e(416361).then(()=>n("Vizg")))},[r.Rg.LINEAR]:{dark:d("Linear Dark",()=>n.e(101912).then(()=>n.t("Aup8",19))),light:d("Linear Light",()=>n.e(583762).then(()=>n.t("Zmpt",19)))},[r.Rg.LOBSTER]:{dark:d("Lobster Dark",()=>n.e(233122).then(()=>n.t("Ouzr",19)))},[r.Rg.MATERIAL]:{dark:d("material-theme-darker",()=>n.e(939684).then(()=>n("rhk3")))},[r.Rg.MATRIX]:{dark:d("Matrix Dark",()=>n.e(894220).then(()=>n.t("t8qm",19)))},[r.Rg.MONOKAI]:{dark:d("monokai",()=>n.e(53709).then(()=>n("GBId")))},[r.Rg.NIGHT_OWL]:{dark:d("night-owl",()=>n.e(100450).then(()=>n("DOYB")))},[r.Rg.NORD]:{dark:d("nord",()=>n.e(301746).then(()=>n("zkIA")))},[r.Rg.NOTION]:{dark:d("Notion Dark",()=>n.e(1444).then(()=>n.t("PNJE",19))),light:d("Notion Light",()=>n.e(802582).then(()=>n.t("GQSi",19)))},[r.Rg.OG]:{dark:d("OG Dark",()=>n.e(797075).then(()=>n.t("CABk",19)))},[r.Rg.OSCURANGE]:{dark:d("Oscurange",()=>n.e(660933).then(()=>n.t("xrtt",19)))},[r.Rg.ONE]:{dark:d("one-dark-pro",()=>n.e(391298).then(()=>n("jIEz"))),light:d("one-light",()=>n.e(225750).then(()=>n("EiaD")))},[r.Rg.PROOF]:{light:d("Proof Light",()=>n.e(848341).then(()=>n.t("l9FY",19)))},[r.Rg.RAYCAST]:{dark:d("Raycast Dark",()=>n.e(720712).then(()=>n.t("NRWZ",19))),light:d("Raycast Light",()=>n.e(323106).then(()=>n.t("Aa5z",19)))},[r.Rg.ROSE_PINE]:{dark:d("rose-pine-moon",()=>n.e(757265).then(()=>n("MRBZ"))),light:d("rose-pine-dawn",()=>n.e(327938).then(()=>n("iUJo")))},[r.Rg.SENTRY]:{dark:d("Sentry Dark",()=>n.e(929734).then(()=>n.t("ddRp",19)))},[r.Rg.SOLARIZED]:{dark:d("solarized-dark",()=>n.e(854189).then(()=>n("YQJc"))),light:d("solarized-light",()=>n.e(899573).then(()=>n("JJ80")))},[r.Rg.TOKYO_NIGHT]:{dark:d("tokyo-night",()=>n.e(110734).then(()=>n("QD5o")))},[r.Rg.TEMPLE]:{dark:d("Temple Dark",()=>n.e(872908).then(()=>n.t("bzAW",19)))},[r.Rg.VERCEL]:{dark:d("Vercel Dark",()=>n.e(820950).then(()=>n.t("aE4H",19))),light:d("Vercel Light",()=>n.e(3528).then(()=>n.t("wyj1",19)))},[r.Rg.VSCODE_PLUS]:{dark:d("dark-plus",()=>n.e(574308).then(()=>n("Ql0N"))),light:d("light-plus",()=>n.e(442836).then(()=>n("Vs6L")))},[r.Rg.XCODE]:{dark:d("Xcode Dark",()=>n.e(617562).then(()=>n.t("nao7",19))),light:d("Xcode Light",()=>n.e(600788).then(()=>n.t("W6Nn",19)))}};function o(){return Object.values(a).flatMap(e=>Object.values(e))}function l(e,t){let{id:n}=(0,r.aD)(e,t),i=a[n][t];if(null==i)throw Error(`Missing ${t} code theme registration`);return i}function d(e,t){let n;return{name:e,load:()=>(null==n&&(n=t().then(({default:e})=>e).catch(e=>{throw n=void 0,e})),n)}}},NwTy(e,t,n){var i=n("ABep"),r=n("QosV"),a=n("hkQI"),o=n("zd8w"),l=n("Wf1j"),d=n("oyxz"),s=n("Sm6l"),u=n("JNtf"),c=n("mUDD"),f=n("kPrN"),p=n("ZEx5");function h(e,t){return e+t.deletionLines}function g(e,t){return e+t.additionLines}n.d(t,{},{WorkspaceAgentInstructionsDiff:function(e){let t,n,m,x,b,v,k,y,w,D,L,C,S,j,R,A,I,$,E,O,N,P,T,B,F,z,U,_,M,K=(0,r.c)(73),{before:V,after:G,onClose:Q,onCloseAutoFocus:W,onDiscard:H}=e,Z=(0,l.A)(),Y=(0,o.useRef)(null);if(K[0]!==G||K[1]!==V||K[2]!==Z||K[3]!==Q||K[4]!==W){let e,r=Z.formatMessage({id:"workspaceAgents.builder.publication.instructionsDocument",defaultMessage:"Instructions",description:"Document name for a comparison of published and draft Workspace Agent instructions"});x=(b=(0,a.$)({name:r,lang:"markdown",contents:V},{name:r,lang:"markdown",contents:G},{context:6})).hunks.reduce(g,0),v=b.hunks.reduce(h,0),m=u.lG,$=!0,y=x>0&&v>0?1200:600,K[23]===Symbol.for("react.memo_cache_sentinel")?(e=e=>{null!=Y.current&&(e.preventDefault(),Y.current.focus())},K[23]=e):e=K[23],K[24]!==W?(w={onCloseAutoFocus:W,onOpenAutoFocus:e},K[24]=W,K[25]=w):w=K[25],K[26]!==Q?(D=e=>{e||Q()},K[26]=Q,K[27]=D):D=K[27],n=c.R4,I="scrollable",t=c.OO,A="shrink-0",j="flex flex-wrap items-center gap-2 pe-8",K[28]===Symbol.for("react.memo_cache_sentinel")?(R=(0,i.jsx)(c.c7,{titleSize:"base",title:(0,i.jsx)(u.L3,{asChild:!0,children:(0,i.jsx)("h2",{ref:Y,tabIndex:-1,children:(0,i.jsx)(d.A,{id:"workspaceAgents.builder.publication.instructionsTitle",defaultMessage:"Instruction changes",description:"Title of the comparison between published and draft Workspace Agent instructions"})})})}),K[28]=R):R=K[28],C="true",S="flex gap-1 text-sm tabular-nums",k="text-success",L=Z.formatNumber(x,{signDisplay:"always"}),K[0]=G,K[1]=V,K[2]=Z,K[3]=Q,K[4]=W,K[5]=t,K[6]=n,K[7]=m,K[8]=x,K[9]=b,K[10]=v,K[11]=k,K[12]=y,K[13]=w,K[14]=D,K[15]=L,K[16]=C,K[17]=S,K[18]=j,K[19]=R,K[20]=A,K[21]=I,K[22]=$}else t=K[5],n=K[6],m=K[7],x=K[8],b=K[9],v=K[10],k=K[11],y=K[12],w=K[13],D=K[14],L=K[15],C=K[16],S=K[17],j=K[18],R=K[19],A=K[20],I=K[21],$=K[22];return K[29]!==k||K[30]!==L?(E=(0,i.jsx)("span",{className:k,children:L}),K[29]=k,K[30]=L,K[31]=E):E=K[31],K[32]!==Z||K[33]!==v?(O=Z.formatNumber(-v,{signDisplay:"always"}),K[32]=Z,K[33]=v,K[34]=O):O=K[34],K[35]!==O?(N=(0,i.jsx)("span",{className:"text-danger",children:O}),K[35]=O,K[36]=N):N=K[36],K[37]!==E||K[38]!==N||K[39]!==C||K[40]!==S?(P=(0,i.jsxs)("span",{"aria-hidden":C,className:S,children:[E,N]}),K[37]=E,K[38]=N,K[39]=C,K[40]=S,K[41]=P):P=K[41],K[42]!==x||K[43]!==H||K[44]!==v?(T=null!=H&&x+v>0?(0,i.jsx)(s.$,{color:"dangerOutline",size:"dialogAction",className:"ms-auto",onClick:H,children:(0,i.jsx)(d.A,{id:"workspaceAgents.publication.discardInstructionChanges",defaultMessage:"Discard changes",description:"Restore only the published instructions and return to review"})}):null,K[42]=x,K[43]=H,K[44]=v,K[45]=T):T=K[45],K[46]!==P||K[47]!==T||K[48]!==j||K[49]!==R?(B=(0,i.jsxs)("div",{className:j,children:[R,P,T]}),K[46]=P,K[47]=T,K[48]=j,K[49]=R,K[50]=B):B=K[50],K[51]!==x||K[52]!==v?(F=(0,i.jsx)(u.rr,{className:"sr-only",children:(0,i.jsx)(d.A,{id:"workspaceAgents.publication.instructionsDiffSummary",defaultMessage:"Added lines: {added, number}. Removed lines: {removed, number}.",description:"Accessible summary of the instruction changes",values:{added:x,removed:v}})}),K[51]=x,K[52]=v,K[53]=F):F=K[53],K[54]!==t||K[55]!==B||K[56]!==F||K[57]!==A?(z=(0,i.jsxs)(t,{className:A,children:[B,F]}),K[54]=t,K[55]=B,K[56]=F,K[57]=A,K[58]=z):z=K[58],K[59]!==b?(U=(0,i.jsx)(c.OO,{spacing:"large",className:"min-h-0 overflow-y-auto",children:(0,i.jsx)(p.t,{variant:"outlined",dividers:!1,className:"shrink-0",children:(0,i.jsx)(f.FileDiff,{fileDiff:b,diffStyle:"split",lineDiffType:"word-alt",hunkSeparators:"line-info",overflow:"wrap"})})}),K[59]=b,K[60]=U):U=K[60],K[61]!==n||K[62]!==z||K[63]!==U||K[64]!==I?(_=(0,i.jsxs)(n,{size:I,children:[z,U]}),K[61]=n,K[62]=z,K[63]=U,K[64]=I,K[65]=_):_=K[65],K[66]!==m||K[67]!==y||K[68]!==w||K[69]!==D||K[70]!==_||K[71]!==$?(M=(0,i.jsx)(m,{open:$,widthHint:y,contentProps:w,onOpenChange:D,children:_}),K[66]=m,K[67]=y,K[68]=w,K[69]=D,K[70]=_,K[71]=$,K[72]=M):M=K[72],M}})},ld1Y(e,t,n){var i=n("p4tQ");n.d(t,{},{K:function(e,t,n="textmate"){let r=i.q.get(e)??{};null!=r[n]?console.error("SharedHighlight.registerCustomTheme: theme name and type already registered",e,n):(r[n]=t,i.q.set(e,r))}})},Cjgx(e,t,n){var i=n("bQyS"),r=n("zd8w"),a=n("ABep");let o=(0,r.createContext)(void 0);n.d(t,{},{Bi:function(){return(0,r.useContext)(o)},eo:function({children:e,createEditor:t}){let n=(0,i.K)((e,n,i)=>t(e,n,i));return(0,a.jsx)(o.Provider,{value:n,children:e})}})},V359(e,t,n){n.d(t,{Q:()=>D});var i=n("hNUc"),r=n("zarV"),a=n("c7dS"),o=n("lPyQ"),l=n("uX71"),d=n("Uknf"),s=n("QVBn"),u=n("hkQI"),c=n("WtG9"),f=n("NRcG"),p=n("bQyS"),h=n("Cjgx"),g=n("drbC"),m=n("h6e8"),x=n("Zes4"),b=n("zd8w");let v="u"<typeof window?b.useEffect:b.useLayoutEffect;function k(e,t,n){return(0,l.t)(e??void 0,n.oldFile??void 0)&&(0,l.t)(t??void 0,n.newFile??void 0)}function y({options:e,controlledSelection:t,hasCustomHeader:n,hasGutterRenderUtility:i,onEditChange:r,onEditComplete:a}){return t||i||n||null!=r||null!=a?{...e,controlledSelection:t,renderCustomHeader:n?g.Zk:e?.renderCustomHeader,renderGutterUtility:i?g.Zk:e?.renderGutterUtility,onEditChange:r,onEditComplete:a}:e}var w=n("ABep");function D({fileDiff:e,options:t,editorOptions:n,editStateKey:l,metrics:g,deferCleanup:L,lineAnnotations:C,selectedLines:S,className:j,style:R,prerenderedHTML:A,renderAnnotation:I,renderCustomHeader:$,renderHeaderPrefix:E,renderHeaderFilenameSuffix:O,renderHeaderMetadata:N,renderGutterUtility:P,disableWorkerPool:T=!1,edit:B=!1,onEditChange:F,onEditComplete:z}){let{ref:U,getHoveredLine:_,getAnnotationSlotName:M}=function({fileDiff:e,oldFile:t,newFile:n,options:i,editorOptions:r,editStateKey:a,lineAnnotations:l,selectedLines:g,prerenderedHTML:w,metrics:D,deferCleanup:L,hasGutterRenderUtility:C,hasCustomHeader:S,disableWorkerPool:j,edit:R,onEditChange:A,onEditComplete:I}){let $=(0,x.Te)(),E=void 0!==g,O=(0,b.useContext)(m.Al),N=(0,h.Bi)(),[P,T]=(0,b.useState)(),B=(0,p.K)(e=>A?.(e)),F=null!=A?B:void 0,z=(0,b.useRef)(null),U=(0,p.K)(i=>{let r=I?.(i)??"reject";return"accept"===r&&(z.current={fileDiff:{installed:i.fileDiff,stale:i.originalFileDiff},filePair:null==e?{fileDiff:i.fileDiff,installed:{oldFile:i.oldFile,newFile:i.newFile},stale:{oldFile:t??null,newFile:n??null}}:null,annotations:{installed:i.lineAnnotations,stale:i.originalLineAnnotations}}),r}),_=null!=I?U:void 0,M=function({acceptedCache:e,fileDiff:t,newFile:n,oldFile:i,parseDiffOptions:r}){return(0,b.useMemo)(()=>{if(null!=t)return t;let{current:a}=e,o=a?.filePair;if(null!=a&&null!=o){if(k(i,n,o.stale)||k(i,n,o.installed))return o.fileDiff;a.filePair=null}return(0,u.$)(i??null,n??null,r)},[e,t,i,n,r])}({acceptedCache:z,fileDiff:e,newFile:n,oldFile:t,parseDiffOptions:i?.parseDiffOptions}),K=(0,b.useRef)(null),V=(0,b.useRef)(null),G=(0,b.useRef)(null),Q=(0,b.useRef)(null),W=(0,b.useRef)(null),H=(0,p.K)(()=>{if(null==N)throw Error("FileDiff: EditContext is not attached");return N("file-diff",r??{},a)}),Z=(0,p.K)(e=>{if(G.current?.(),G.current=null,null!=e){let t=V.current;if(null!=K.current){if(t?.fileContainer===e&&t.simpleVirtualizer===$&&t.poolManager===O)return void K.current.resume();K.current.cleanUp(),Q.current=null}V.current={fileContainer:e,simpleVirtualizer:$,poolManager:O},null!=$?K.current=new f.V(y({controlledSelection:E,hasCustomHeader:S,hasGutterRenderUtility:C,onEditChange:F,onEditComplete:_,options:i}),$,D,!j?O:void 0,!0):K.current=new c.Q(y({controlledSelection:E,hasCustomHeader:S,hasGutterRenderUtility:C,onEditChange:F,onEditComplete:_,options:i}),!j?O:void 0,!0),K.current.hydrate({fileDiff:M,fileContainer:e,lineAnnotations:l,prerenderedHTML:w})}else{if(null==K.current)throw Error("useFileDiffInstance: A FileDiff instance should exist when unmounting");W.current=null;let e=K.current,t=()=>{e.cleanUp(),K.current=null,V.current=null,Q.current=null};null==L||R||null!=Q.current?t():(e.suspend(),G.current=L(t))}});v(()=>{let{current:e}=K;if(null==e)return;let t=y({controlledSelection:E,hasCustomHeader:S,hasGutterRenderUtility:C,onEditChange:F,onEditComplete:_,options:i}),n=void 0!==t&&!(0,o.l)(e.options,t);if(e.setOptions(t),!R&&(W.current=null,null!=Q.current)){let{current:e}=Q;Q.current=null,e()}let r=function(e,t,n){let{current:i}=n;if(null==i)return{fileDiff:e,lineAnnotations:t};let{fileDiff:r,annotations:a}=i,o=e;null!=r&&((0,s.m)(e,r.stale)?o=r.installed:i.fileDiff=null);let l=t;return null!=a&&(t===a.stale?l=a.installed:i.annotations=null),null==i.fileDiff&&null==i.annotations&&null==i.filePair&&(n.current=null),{fileDiff:o,lineAnnotations:l}}(M,l,z);if(e.render({forceRender:n,fileDiff:r.fileDiff,lineAnnotations:r.lineAnnotations}),void 0!==g&&e.setSelectedLines(g),!R||null!=Q.current)return;if(null==N)throw Error("FileDiff: EditContext is not attached");let a=()=>{K.current===e&&null==Q.current&&e.__canAttachEditor()&&(Q.current=function(e,t){let n=t();try{return n.edit(e)}catch(e){throw n.cleanUp(),e}}(e,H))};if(e.__canAttachEditor()){W.current=null,a();return}let d=e.__prepareForEditing();if(null==d){W.current=null;return}if(W.current?.promise===d)return;let u={promise:d};W.current=u,d.then(()=>{W.current===u&&(a(),W.current=null)}).catch(e=>{W.current===u&&(W.current=null,T(e))})});let Y=(0,b.useCallback)(()=>K.current?.getHoveredLine(),[]),X=(0,b.useCallback)(e=>K.current?.getAnnotationSlotName(e)??(0,d.V)(e),[]);if(null!=P)throw P;return{fileDiff:M,ref:Z,getHoveredLine:Y,getAnnotationSlotName:X}}({fileDiff:e,options:t,editorOptions:n,editStateKey:l,metrics:g,deferCleanup:L,lineAnnotations:C,selectedLines:S,prerenderedHTML:A,hasGutterRenderUtility:null!=P,hasCustomHeader:null!=$,disableWorkerPool:T,edit:B,onEditChange:F,onEditComplete:z}),K=(0,r.z)({fileDiff:e,renderCustomHeader:$,renderHeaderPrefix:E,renderHeaderFilenameSuffix:O,renderHeaderMetadata:N,renderAnnotation:I,renderGutterUtility:P,lineAnnotations:C,getHoveredLine:_,getAnnotationSlotName:M});return(0,w.jsx)(i.mZ,{ref:U,className:j,style:R,children:(0,a.$)(K,A)})}},Zes4(e,t,n){var i=n("zd8w");n("ABep");let r=(0,i.createContext)(void 0);n.d(t,{},{Te:function(){return(0,i.useContext)(r)},Xg:r})},h6e8(e,t,n){var i=n("zd8w");n("ABep");let r=(0,i.createContext)(void 0);n.d(t,{},{Al:r,iy:function(){return(0,i.useContext)(r)}})},drbC(e,t,n){n.d(t,{},{C0:{position:"absolute",top:0,bottom:0,textAlign:"center",whiteSpace:"normal",touchAction:"none"},Zk:function(){return null},rS:{display:"contents"}})},zarV(e,t,n){n.d(t,{z:()=>l});var i=n("hNUc"),r=n("Uknf"),a=n("drbC"),o=n("ABep");function l({fileDiff:e,actions:t,renderCustomHeader:n,renderHeaderPrefix:d,renderHeaderFilenameSuffix:s,renderHeaderMetadata:u,renderAnnotation:c,renderGutterUtility:f,renderMergeConflictUtility:p,lineAnnotations:h,getHoveredLine:g,getInstance:m,getAnnotationSlotName:x=r.V}){let b=n?.(e),v=d?.(e),k=s?.(e),y=u?.(e);return(0,o.jsxs)(o.Fragment,{children:[null!=b?(0,o.jsx)("div",{slot:i.fv,children:b}):(0,o.jsxs)(o.Fragment,{children:[null!=v&&(0,o.jsx)("div",{slot:"header-prefix",children:v}),null!=k&&(0,o.jsx)("div",{slot:"header-filename-suffix",children:k}),null!=y&&(0,o.jsx)("div",{slot:"header-metadata",children:y})]}),null!=c&&h?.map((e,t)=>(0,o.jsx)("div",{slot:x(e),children:c(e)},t)),null!=t&&null!=p&&null!=m&&t.map(t=>{var n;let i;if(null==t)return;let r=null!=(i=function(e,t){let n=t.hunks[e.hunkIndex];if(null!=n)return{hunkIndex:e.hunkIndex,lineIndex:function(e,t){let n=e.unifiedLineStart;for(let i=0;i<t;i++){let t=e.hunkContent[i];n+="context"===t.type?t.lines:t.deletions+t.additions}return n}(n,e.startContentIndex)}}(n=t,e))?function({hunkIndex:e,lineIndex:t,conflictIndex:n}){return`merge-conflict-action-${e}-${t}-${n}`}({hunkIndex:i.hunkIndex,lineIndex:i.lineIndex,conflictIndex:n.conflictIndex}):void 0;return(0,o.jsx)("div",{slot:r,style:a.rS,children:p(t,m)},r)}),null!=f&&(0,o.jsx)("div",{slot:"gutter-utility-slot",style:a.C0,children:f(g)})]})}},c7dS(e,t,n){var i=n("ABep");n.d(t,{},{$:function(e,t){return"u"<typeof window&&null!=t?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("template",{shadowrootmode:"open",dangerouslySetInnerHTML:{__html:t}}),e]}):(0,i.jsx)(i.Fragment,{children:e})}})},bQyS(e,t,n){var i=n("zd8w");n.d(t,{},{K:function(e){let t=(0,i.useRef)(e);return(0,i.useInsertionEffect)(()=>void(t.current=e)),(0,i.useCallback)((...e)=>t.current(...e),[])}})},uX71(e,t,n){n.d(t,{},{t:function(e,t){return e?.cacheKey!=null||t?.cacheKey!=null?e?.cacheKey===t?.cacheKey:e?.contents===t?.contents&&e?.name===t?.name&&e?.lang===t?.lang}})},abZZ(e,t,n){n.d(t,{},{A:function(e,t){let n=t||{};return(""===e[e.length-1]?[...e,""]:e).join((n.padRight?" ":"")+","+(!1===n.padLeft?"":" ")).trim()},q:function(e){let t=[],n=String(e||""),i=n.indexOf(","),r=0,a=!1;for(;!a;){-1===i&&(i=n.length,a=!0);let e=n.slice(r,i).trim();(e||!a)&&t.push(e),r=i+1,i=n.indexOf(",",r)}return t}})},N3yO(e,t,n){let i=/[ \t\n\f\r]/g;function r(e){return""===e.replace(i,"")}n.d(t,{},{m:function(e){return"object"==typeof e?"text"===e.type&&r(e.value):r(e)}})},gMH0(e,t,n){n.d(t,{},{A:function(e){return e.join(" ").trim()},q:function(e){let t=String(e||"").trim();return t?t.split(/[ \t\n\r\f]+/g):[]}})}};
//# sourceMappingURL=333008.42e863390f.js.map