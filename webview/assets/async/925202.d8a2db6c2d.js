export const __rspack_esm_ids=[925202];export const __webpack_modules__={Ovip(e,t,n){let i="var(--color-surface)",r=`color-mix(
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
)`,f=`light-dark(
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
)`,u=`light-dark(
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
)`,c=`
  --codex-diffs-surface: ${i};
  --codex-diffs-context-surface: ${r};
  --codex-diffs-separator-surface: ${a};
  --codex-diffs-hover-surface: ${o};
  --codex-diffs-header-surface: var(--codex-diffs-surface);
  --codex-diffs-context-number: ${l};
  --codex-diffs-addition-number: ${d};
  --codex-diffs-deletion-number: ${s};
  --codex-diffs-addition-hover: ${f};
  --codex-diffs-deletion-hover: ${u};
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
`:"",f=`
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
    ${c}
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

${f}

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

${l}`},T:function(e,t){return e?"diff"===t?"var(--color-codex-diff-surface)":i:"var(--color-surface-secondary)"}})},oz44(e,t,n){n.d(t,{FileDiffPresentation:()=>C});var i=n("ABep"),r=n("QosV"),a=n("pzs4"),o=n("kjzf"),l=n("xIlt"),d=n("zd8w"),s=n("F5N3"),f=n("TwSq"),u=n("Ovip"),c=n("NxNN"),p=n("uNhY"),h=n("OWtl"),g=n("tSEg"),m=n("HVBu"),x=n.n(m),v=n("R9dK"),b=n.n(v),k=n("O4M4");function y(e){switch(e.name.split(".").at(-1)?.toLowerCase()){case"ts":case"mts":case"cts":return"typescript";case"tsx":return"tsx";case"js":case"jsx":case"mjs":case"cjs":return"javascript";case"py":case"pyi":return"python";case"rs":return"rust";case"go":return"go";case"java":return"java";default:return}}n("XAgL");let w=new WeakMap,D=(0,l.i1)(g.GD,(e,{get:t})=>{if(!t(c.MN))return!1;let n=t(f.jO)?.location;return n?.domain!=="diff"||n.path!==e||"path"===n.hunkId}),L=(0,l.vU)(h.u,e=>({queryKey:["diff-context-parser",e],queryFn:null==e?o.hT:()=>(async function(e){switch(e){case"javascript":case"typescript":case"tsx":{let{parser:t}=await Promise.all([n.e(652500),n.e(877652)]).then(()=>n("a6Ic"));return t.configure({dialect:{typescript:"ts",tsx:"ts jsx",javascript:"jsx"}[e]})}case"python":return(await Promise.all([n.e(652500),n.e(255674)]).then(()=>n("sDAw"))).parser;case"rust":return(await Promise.all([n.e(652500),n.e(644049)]).then(()=>n("YrxW"))).parser;case"go":return(await Promise.all([n.e(652500),n.e(715154)]).then(()=>n("UOgE"))).parser;case"java":return(await Promise.all([n.e(652500),n.e(652809)]).then(()=>n("fD4l"))).parser}})(e),staleTime:1/0}));function C(e){let t,n=(0,r.c)(2);return n[0]!==e?(t=null==e.reviewPath?(0,i.jsx)(j,{...e}):(0,i.jsx)(S,{...e,reviewPath:e.reviewPath}),n[0]=e,n[1]=t):t=n[1],t}function R(e){return(e.hunkSeparators??"line-info")!=="line-info"||e.expandUnchanged||null!=e.loadDiffFiles?void 0:function(e){let t=e.hunks.at(-1);if(!(e.isPartial||null==t||"new"===e.type||"deleted"===e.type||t.additionLineIndex+t.additionCount===e.additionLines.length&&e.hunks.every(e=>0===e.collapsedBefore)))return y(e)}(e.fileDiff)}function S(e){let t,n,a,o,d,s=(0,r.c)(20),f=(0,l._U)(D,e.reviewPath);s[0]!==e?(t=R(e),s[0]=e,s[1]=t):t=s[1];let u=t;s[2]!==u||s[3]!==f||s[4]!==e.fileDiff?(n=u??(f&&!e.fileDiff.isPartial&&"new"!==e.fileDiff.type&&"deleted"!==e.fileDiff.type?y(e.fileDiff):void 0),s[2]=u,s[3]=f,s[4]=e.fileDiff,s[5]=n):n=s[5];let c=n,{data:p}=(0,l._U)(L,c);s[6]!==u||s[7]!==p||s[8]!==e.fileDiff?(a=null==u?e.fileDiff:(0,k.r)(e.fileDiff,p,w),s[6]=u,s[7]=p,s[8]=e.fileDiff,s[9]=a):a=s[9];let h=a;s[10]!==h||s[11]!==f||s[12]!==c||s[13]!==p||s[14]!==e.lineAnnotations?(o=f?function(e,t,n,i){if(null==t||null==n||e.isPartial||"new"===e.type||"deleted"===e.type)return e;let r=e=>x()(()=>{var i,r,a;let o,l;return i=e,r=t,a=n,o=new Set,(l=function(e){let t=[0];for(let n of e)t.push(t[t.length-1]+n.length);return t}(i))[l.length-1]>1e6||r.parse(i.join("")).iterate({enter({node:e}){if(null==e.parent)return;if(!function(e,t){switch(e){case"javascript":case"typescript":case"tsx":case"java":return"ImportDeclaration"===t.name;case"python":return"ImportStatement"===t.name;case"rust":return null==t.getChild("Vis")&&("UseDeclaration"===t.name||"ExternCrateDeclaration"===t.name);case"go":return"ImportDecl"===t.name}}(a,e))return!1;let t=b()(l,e.from)-1,n=b()(l,e.to-1)-1,r=e.to;for(let t=e.nextSibling;null!=t&&!(t.from>=l[n+1])&&!(t.to>l[n+1])&&["LineComment","BlockComment","Comment"].includes(t.name)&&""===i[n].slice(r-l[n],t.from-l[n]).trim();t=t.nextSibling)r=t.to;if(""!==i[t].slice(0,e.from-l[t]).trim()||""!==i[n].slice(r-l[n]).trim())return!1;let d=!1;if(e.toTree().iterate({enter({type:e}){e.isError&&(d=!0)}}),d)return!1;for(let e=t;e<=n;e+=1)o.add(e);return!1}}),o}),a=r(e.additionLines),o=r(e.deletionLines),l=e.hunks.filter(t=>i?.some(({side:e,lineNumber:n})=>{let i="additions"===e?t.additionStart:t.deletionStart,r="additions"===e?t.additionCount:t.deletionCount;return n>=i&&n<i+r})||!function(e,t,n,i){let r=!1;for(let a of t.hunkContent)if("context"!==a.type){for(let t=a.additionLineIndex;t<a.additionLineIndex+a.additions;t+=1)if(n().has(t))r=!0;else if(e.additionLines[t]?.trim()!=="")return!1;for(let t=a.deletionLineIndex;t<a.deletionLineIndex+a.deletions;t+=1)if(i().has(t))r=!0;else if(e.deletionLines[t]?.trim()!=="")return!1}return r}(e,t,a,o));return l.length===e.hunks.length?e:function(e,t){let n=[],i=[],r=[],a=0,o=0,l=0;for(let d of t){let t=n.length,s=i.length,f=d.hunkContent.map(t=>{let r={...t,additionLineIndex:n.length,deletionLineIndex:i.length};return"context"===t.type?(n.push(...e.additionLines.slice(t.additionLineIndex,t.additionLineIndex+t.lines)),i.push(...e.deletionLines.slice(t.deletionLineIndex,t.deletionLineIndex+t.lines))):(n.push(...e.additionLines.slice(t.additionLineIndex,t.additionLineIndex+t.additions)),i.push(...e.deletionLines.slice(t.deletionLineIndex,t.deletionLineIndex+t.deletions))),r}),u=d.additionStart-(0!==d.additionCount),c=Math.max(u-a,0);r.push({...d,additionLineIndex:t,deletionLineIndex:s,hunkContent:f,collapsedBefore:c,splitLineStart:o+c,unifiedLineStart:l+c}),a=u+d.additionCount,o+=c+d.splitLineCount,l+=c+d.unifiedLineCount}return{...e,additionLines:n,deletionLines:i,hunks:r,isPartial:!0,splitLineCount:o,unifiedLineCount:l,cacheKey:`${e.cacheKey??e.name}:hide-imports:${t.map(e=>e.additionStart).join(",")}`}}(e,l)}(h,p,c,e.lineAnnotations):h,s[10]=h,s[11]=f,s[12]=c,s[13]=p,s[14]=e.lineAnnotations,s[15]=o):o=s[15];let g=o,m=h!==e.fileDiff?3:void 0;return s[16]!==g||s[17]!==e||s[18]!==m?(d=(0,i.jsx)(A,{...e,fileDiff:g,collapsedContextThreshold:m}),s[16]=g,s[17]=e,s[18]=m,s[19]=d):d=s[19],d}function j(e){let t,n,a=(0,r.c)(5);a[0]!==e?(t=R(e),a[0]=e,a[1]=t):t=a[1];let o=t;return a[2]!==o||a[3]!==e?(n=null==o?(0,i.jsx)(A,{...e}):(0,i.jsx)(I,{...e,language:o}),a[2]=o,a[3]=e,a[4]=n):n=a[4],n}function I(e){let t,n,a,o,d=(0,r.c)(10);d[0]!==e?({language:t,...n}=e,d[0]=e,d[1]=t,d[2]=n):(t=d[1],n=d[2]);let{data:s}=(0,l._U)(L,t);d[3]!==s||d[4]!==n.fileDiff?(a=(0,k.r)(n.fileDiff,s),d[3]=s,d[4]=n.fileDiff,d[5]=a):a=d[5];let f=a,u=f!==n.fileDiff?3:void 0;return d[6]!==f||d[7]!==n||d[8]!==u?(o=(0,i.jsx)(A,{...n,fileDiff:f,collapsedContextThreshold:u}),d[6]=f,d[7]=n,d[8]=u,d[9]=o):o=d[9],o}function A(e){let t,n,o,l,f,c,h,g,m,x,v,b,k,y,w,D,L,C,R,S,j,I,A,E,$,O,P=(0,r.c)(53);if(P[0]!==e){let{alignCommentGutter:i,className:r,fileDiff:a,diffIndicators:d,hunkSeparators:s,reviewPath:u,lineAnnotations:p,lineDiffType:S,metrics:j,onGutterUtilityClick:I,onPostRender:A,onPostRenderInstance:E,renderAnnotation:$,selectedLines:O,overflow:N,theme:F,themeType:T,useReviewLineInfoSeparators:z,collapsedContextThreshold:B,...K}=e;k=i,t=r,o=a,y=d,w=s,l=p,f=S,c=j,h=I,g=A,m=E,x=$,b=O,D=N,R=F,L=T,C=z,n=B,v=K,P[0]=e,P[1]=t,P[2]=n,P[3]=o,P[4]=l,P[5]=f,P[6]=c,P[7]=h,P[8]=g,P[9]=m,P[10]=x,P[11]=v,P[12]=b,P[13]=k,P[14]=y,P[15]=w,P[16]=D,P[17]=L,P[18]=C,P[19]=R}else t=P[1],n=P[2],o=P[3],l=P[4],f=P[5],c=P[6],h=P[7],g=P[8],m=P[9],x=P[10],v=P[11],b=P[12],k=P[13],y=P[14],w=P[15],D=P[16],L=P[17],C=P[18],R=P[19];let N=void 0!==k&&k,F=void 0===y?"bars":y,T=void 0===w?"line-info":w,z=void 0===D?"scroll":D,B=void 0===L?"system":L,K=void 0!==C&&C,_=(0,d.useContext)(s.$w);P[20]!==_?(S=null==_?void 0:e=>(0,s.UO)(_,e),P[20]=_,P[21]=S):S=P[21],P[22]===Symbol.for("react.memo_cache_sentinel")?(j=(0,p.S)(),P[22]=j):j=P[22];let M=null!=h;return P[23]!==g||P[24]!==m?(I=(e,t,n)=>{m?.(e,t,n),"unmount"!==n&&g?.(e)},P[23]=g,P[24]=m,P[25]=I):I=P[25],P[26]!==N||P[27]!==K?(A=(0,u.M)({alignCommentGutter:N,includeDiffHeader:!0,includeSimpleLineSeparators:!0,rootSelector:":is([data-diff], [data-file])",surface:"var(--codex-diffs-surface)",useReviewLineInfoSeparators:K}),P[26]=N,P[27]=K,P[28]=A):A=P[28],P[29]!==n||P[30]!==F||P[31]!==T||P[32]!==f||P[33]!==h||P[34]!==z||P[35]!==v||P[36]!==I||P[37]!==A||P[38]!==M||P[39]!==R||P[40]!==B?(E={overflow:z,hunkSeparators:T,collapsedContextThreshold:n,themeType:B,theme:R,preferredHighlighter:j,disableFileHeader:!0,diffIndicators:F,enableGutterUtility:M,lineDiffType:f,onGutterUtilityClick:h,onPostRender:I,unsafeCSS:A,...v},P[29]=n,P[30]=F,P[31]=T,P[32]=f,P[33]=h,P[34]=z,P[35]=v,P[36]=I,P[37]=A,P[38]=M,P[39]=R,P[40]=B,P[41]=E):E=P[41],P[42]!==o||P[43]!==l||P[44]!==c||P[45]!==x||P[46]!==b||P[47]!==E||P[48]!==S?($=(0,i.jsx)(a.Q,{deferCleanup:S,fileDiff:o,lineAnnotations:l,metrics:c,renderAnnotation:x,selectedLines:b,options:E}),P[42]=o,P[43]=l,P[44]=c,P[45]=x,P[46]=b,P[47]=E,P[48]=S,P[49]=$):$=P[49],P[50]!==t||P[51]!==$?(O=(0,i.jsx)("div",{className:t,children:$}),P[50]=t,P[51]=$,P[52]=O):O=P[52],O}},kPrN(e,t,n){var i=n("ABep"),r=n("QosV"),a=n("Xl92"),o=n("m088"),l=n("zd8w"),d=n("oz44"),s=n("g0G2"),f=n("NgMj"),u=n("tgV8"),c=n("RxZZ"),p=n("kkEw"),h=n("dDkj"),g=n("a6Zv");function m(e){let t,n,i=(0,r.c)(4),{lineDiffType:o}=e,d=(0,a.iy)();return i[0]!==o||i[1]!==d?(t=()=>{if(null==d)return;let e=d.getDiffRenderOptions();e.lineDiffType!==o&&d.setRenderOptions({...e,lineDiffType:o})},n=[o,d],i[0]=o,i[1]=d,i[2]=t,i[3]=n):(t=i[2],n=i[3]),(0,l.useEffect)(t,n),null}n("wIFP"),n.d(t,{},{FileDiff:function(e){let t,n,a,l,x,v,b,k,y,w,D,L,C,R,S,j,I,A=(0,r.c)(45);A[0]!==e?({alignCommentGutter:l,lineDiffType:t,onPostRenderInstance:n,...a}=e,A[0]=e,A[1]=t,A[2]=n,A[3]=a,A[4]=l):(t=A[1],n=A[2],a=A[3],l=A[4]);let E=void 0!==l&&l,$=(0,h.P)(),O=(0,h._)($),P=(0,c.iK)(o.oKj.lightCodeThemeId),N=(0,c.iK)(o.oKj.darkCodeThemeId),F=(0,c.iK)(o.oKj.diffMarkerStyle),T=(0,g.Y)(),z="symbols"===F;A[5]!==O||A[6]!==N||A[7]!==P?(x="light"===O?(0,p.oW)(P,"light"):(0,p.oW)(N,"dark"),A[5]=O,A[6]=N,A[7]=P,A[8]=x):x=A[8];let B=x;if(A[9]!==E||A[10]!==B||A[11]!==t||A[12]!==n||A[13]!==a||A[14]!==z){let e,r=(0,p.aD)(void 0);A[25]!==a.fileDiff?(e=(0,f._)(a.fileDiff),A[25]=a.fileDiff,A[26]=e):e=A[26];let o=e;b=s.U,A[27]!==t?(k=null==t?null:(0,i.jsx)(m,{lineDiffType:t}),A[27]=t,A[28]=k):k=A[28],v=d.FileDiffPresentation,y=a,w=o,D=E,L=z?"classic":"bars",C=t,A[29]!==n?(R=(e,t,i)=>{(0,u.O8)(e,t),n?.(e,t,i)},A[29]=n,A[30]=R):R=A[30],S={dark:(0,p.oW)(r.id,"dark").name,light:(0,p.oW)(r.id,"light").name},A[9]=E,A[10]=B,A[11]=t,A[12]=n,A[13]=a,A[14]=z,A[15]=v,A[16]=b,A[17]=k,A[18]=y,A[19]=w,A[20]=D,A[21]=L,A[22]=C,A[23]=R,A[24]=S}else v=A[15],b=A[16],k=A[17],y=A[18],w=A[19],D=A[20],L=A[21],C=A[22],R=A[23],S=A[24];let K=null!=T?T?"dark":"light":O;return A[31]!==v||A[32]!==K||A[33]!==y||A[34]!==w||A[35]!==D||A[36]!==L||A[37]!==C||A[38]!==R||A[39]!==S?(j=(0,i.jsx)(v,{...y,fileDiff:w,alignCommentGutter:D,diffIndicators:L,lineDiffType:C,onPostRenderInstance:R,theme:S,themeType:K}),A[31]=v,A[32]=K,A[33]=y,A[34]=w,A[35]=D,A[36]=L,A[37]=C,A[38]=R,A[39]=S,A[40]=j):j=A[40],A[41]!==b||A[42]!==k||A[43]!==j?(I=(0,i.jsxs)(b,{children:[k,j]}),A[41]=b,A[42]=k,A[43]=j,A[44]=I):I=A[44],I}})},g0G2(e,t,n){n.d(t,{},{U:function({children:e}){return e}})},uNhY(e,t,n){n.d(t,{},{S:function(){return"shiki-js"}})},Hz0q(e,t,n){let i={comment:["comment"],string:["string"],"string.escape":["constant.character.escape"],"string.regex":["string.regexp"],"text.literal":["markup.inline.raw"],keyword:["keyword","storage.type","storage.modifier"],operator:["keyword.operator"],preproc:["keyword.control.directive"],boolean:["constant.language.boolean","constant.language"],number:["constant.numeric"],constant:["constant"],variable:["variable"],"variable.special":["variable.language"],"variable.parameter":["variable.parameter"],property:["variable.other.property","support.type.property-name"],"property.json_key":["support.type.property-name.json"],function:["entity.name.function","support.function"],constructor:["entity.name.type.class"],type:["entity.name.type","support.type"],attribute:["entity.other.attribute-name"],tag:["entity.name.tag"],punctuation:["punctuation"],link_text:["markup.underline.link"],link_uri:["markup.underline.link","string.other.link"],"diff.plus":["markup.inserted.diff"],"diff.minus":["markup.deleted.diff"],emphasis:["markup.italic"],"emphasis.strong":["markup.bold"],title:["markup.heading"]};n.d(t,{},{K:function(e,t){let n=t.tokenColors??t.settings??[],r=n.find(e=>null==e.scope)?.settings,a="light"===t.type?"light":"dark",o=t.fg??t.colors?.["editor.foreground"]??r?.foreground??("light"===a?"#333333":"#bbbbbb"),l=t.bg??t.colors?.["editor.background"]??r?.background??("light"===a?"#ffffff":"#1e1e1e"),d={};for(let[e,t]of Object.entries(i)){let i={},r=-1,a=-1;for(let e of n)for(let n of"string"==typeof e.scope?e.scope.split(","):e.scope??[]){let o=n.trim();o&&t.some(e=>e===o||e.startsWith(`${o}.`))&&(null!=e.settings.foreground&&o.length>=r&&(i.color=e.settings.foreground,r=o.length),null!=e.settings.fontStyle&&o.length>=a&&(i.font_style=e.settings.fontStyle.includes("italic")?"italic":"normal",i.font_weight=e.settings.fontStyle.includes("bold")?700:400,a=o.length))}d[e]=i}return{name:e,type:a,fg:o,bg:l,colors:{...t.colors,"editor.foreground":o,"editor.background":l},textmate:{...t,name:e,type:a,fg:o,bg:l,settings:n},zed:{name:e,appearance:a,style:{"editor.foreground":o,"editor.background":l,syntax:d}}}}})},XAgL(e,t,n){var i=n("Jk6R"),r=n("kkEw"),a=n("Hz0q");for(let e of(0,r.I9)())(0,i.K)(e.name,async()=>(0,a.K)(e.name,await e.load()),"diffs")},O4M4(e,t,n){var i=n("hTLy"),r=n.n(i),a=n("R9dK"),o=n.n(a);let l=new Set(["Body","Block","ClassBody","EnumBody","ConstructorBody","InterfaceBody","AnnotationTypeBody","ModuleBody","DeclarationList","FieldDeclarationList","OrderedFieldDeclarationList","EnumVariantList","MatchBlock","FieldInitializerList","StructBody","SwitchBlock","SelectBlock","LiteralValue"]),d=new Set(["ObjectExpression","ArrayExpression","ArrayInitializer","TypeLiteral","DictionaryExpression","SetExpression","TupleExpression","ArrowFunction","ParenthesizedExpression","JSXElement"]);function s(e){return`${e}:structural-context`}function f(e,t,n){let i="additions"===t?e.additionLines:e.deletionLines,a=new Set,s=[0];for(let e of i)s.push(s[s.length-1]+e.length);if(s[s.length-1]>1e6)return a;let f=[],u=[];for(let n of e.hunks)for(let e of n.hunkContent){if("change"!==e.type||0===e[t])continue;let n="additions"===t?e.additionLineIndex:e.deletionLineIndex;f.push(s[n]),u.push(s[n+e[t]])}return 0===f.length||n.parse(i.join("")).iterate({enter({node:e}){let t=r()(u,e.from+1);if(t===u.length||f[t]>=e.to)return!1;if(!l.has(e.name)&&!d.has(e.name))return;let n="ArrowFunction"===e.name?e.getChild("Arrow"):e.firstChild,i=e.lastChild;if(null==n||null==i||n.type.isError||i.type.isError)return;let c=e.from;if(l.has(e.name)){let t=e.parent;c=null==t||l.has(t.name)?e.from:t.from;for(let t=e.prevSibling;null!=t;t=t.prevSibling)if("Body"===t.name||"Block"===t.name){c=t.nextSibling?.from??e.from;break}}let p=o()(s,c)-1,h=o()(s,n.to-1)-1;if(p!==o()(s,e.to-1)-1){a.add(p);for(let e=Math.max(p+1,h-8+2);e<=h;e+=1)a.add(e)}}}),a}n.d(t,{},{A:s,r:function(e,t,n){let i;if(null==t)return e;let{additionLines:r,deletionLines:a}=e,o=n?.get(e.hunks);return o?.parser===t&&o.additionLines===r&&o.deletionLines===a?i=o.hunks:(i=function(e,t){let n=f(e,"additions",t),i=f(e,"deletions",t);if(0===n.size&&0===i.size)return e.hunks;let r=[],a=0,o=0,l=0,d=0;for(let t=0;t<=e.hunks.length;t+=1){let s=e.hunks[t],f=s?.collapsedBefore??e.additionLines.length-a,u=0;for(let t=0;t<f;t+=1){if(!n.has(a+t)&&!i.has(o+t))continue;let s=t;for(;t+1<f&&(n.has(a+t+1)||i.has(o+t+1));)t+=1;let c=t-s+1,p=a+s,h=o+s;r.push({collapsedBefore:s-u,additionStart:p+1,deletionStart:h+1,additionLineIndex:p,deletionLineIndex:h,additionCount:c,deletionCount:c,additionLines:0,deletionLines:0,hunkContent:[{type:"context",lines:c,additionLineIndex:p,deletionLineIndex:h}],splitLineStart:l+s,unifiedLineStart:d+s,splitLineCount:c,unifiedLineCount:c,noEOFCRAdditions:p+c===e.additionLines.length&&!e.additionLines.at(-1)?.endsWith("\n"),noEOFCRDeletions:h+c===e.deletionLines.length&&!e.deletionLines.at(-1)?.endsWith("\n")}),u=t+1}null!=s&&(r.push(0===u?s:{...s,collapsedBefore:f-u}),a=s.additionLineIndex+s.additionCount,o=s.deletionLineIndex+s.deletionCount,l=s.splitLineStart+s.splitLineCount,d=s.unifiedLineStart+s.unifiedLineCount)}return r.length===e.hunks.length?e.hunks:r}(e,t),n?.set(e.hunks,{parser:t,additionLines:r,deletionLines:a,hunks:i})),i===e.hunks?e:{...e,hunks:i,cacheKey:s(e.cacheKey??e.name)}}})},tgV8(e,t,n){var i=n("cHlv"),r=n("PMYr");let a=new WeakMap;function o(e){let t=e.querySelector(r.mZ);return null==t?void 0:a.get(t)}n.d(t,{},{KO:function(e,t,n){let i=o(e),r=i?.getLinePosition(t,n);if(i?.top!=null&&null!=r)return{height:r.height,top:i.top+r.top}},O8:function(e,t){t instanceof i.V&&a.set(e,t)},RN:function(e,t){let n=a.get(e);if(n?.top==null||t<=n.top)return 0;let i=n.getNumericScrollAnchor(t-n.top),r=i?.top??n.height;return n.reconcileHeights()?((i?n.getLinePosition(i.lineNumber,i.side)?.top:n.height)??r)-r:0},kQ:function(e,t){o(e)?.setSelectedLines(t,{notify:!0})}})},sw4Z(e,t,n){var i=n("ABep"),r=n("QosV"),a=n("RqCy"),o=n("Xl92"),l=n("on57"),d=n("K4Oy"),s=n("zd8w"),f=n("ge4b"),u=n("NxNN"),c=n("kPrN"),p=n("g0G2");function h(e){let t,n,i=(0,r.c)(4),{fileDiff:a}=e,l=(0,o.iy)();return i[0]!==a||i[1]!==l?(t=()=>{null!=a.cacheKey&&l?.primeDiffHighlightCache(a).catch(g)},n=[a,l],i[0]=a,i[1]=l,i[2]=t,i[3]=n):(t=i[2],n=i[3]),(0,s.useEffect)(t,n),null}function g(){}n.d(t,{},{DiffHighlightPreloader:function(e){let t,n=(0,r.c)(2),{fileDiff:a}=e;return n[0]!==a?(t=(0,i.jsx)(p.U,{children:(0,i.jsx)(h,{fileDiff:a})}),n[0]=a,n[1]=t):t=n[1],t},DiffPreviewContent:function(e){let t,n,o,p,h,g,m,x,v,b=(0,r.c)(28),{diff:k,displayPath:y,linesAdded:w,linesRemoved:D,onOpen:L}=e,C=(0,d.L7)((0,a.yv)(u.jb)),[R,S]=(0,s.useState)(!1);b[0]!==L?(t=e=>{("Enter"===e.key||" "===e.key)&&(e.preventDefault(),L?.(e))},b[0]=L,b[1]=t):t=b[1];let j=t;b[2]!==y?(n=(0,i.jsx)("span",{className:"min-w-0 flex-1 truncate text-default",children:y}),b[2]=y,b[3]=n):n=b[3],b[4]!==w||b[5]!==D?(o=(0,i.jsx)(f.S,{linesAdded:w,linesRemoved:D}),b[4]=w,b[5]=D,b[6]=o):o=b[6],b[7]!==n||b[8]!==o?(p=(0,i.jsxs)("div",{className:"flex h-9 w-full shrink-0 items-center gap-2 border-b border-default bg-surface-elevated-secondary px-4 py-[var(--turn-diff-row-padding-y)] text-start text-size-chat extension:bg-primary-soft",children:[n,o]}),b[7]=n,b[8]=o,b[9]=p):p=b[9];let I=C?"wrap":"scroll";b[10]===Symbol.for("react.memo_cache_sentinel")?(h=()=>S(!0),b[10]=h):h=b[10],b[11]!==k.metadata||b[12]!==I?(g=(0,i.jsx)("div",{className:"max-h-96 min-h-0 flex-1 overflow-y-auto [contain:layout_paint]","data-testid":"diff-preview-scroll",children:(0,i.jsx)(c.FileDiff,{className:"composer-diff-simple-line relative overflow-clip [contain:content]",diffStyle:"unified",fileDiff:k.metadata,hunkSeparators:"simple",overflow:I,onPostRender:h})}),b[11]=k.metadata,b[12]=I,b[13]=g):g=b[13],b[14]!==p||b[15]!==g?(m=(0,i.jsxs)(i.Fragment,{children:[p,g]}),b[14]=p,b[15]=g,b[16]=m):m=b[16];let A=m,E=!R&&"invisible",$=null!=L&&"cursor-interaction";b[17]!==$||b[18]!==E?(x=(0,l.A)("flex max-h-(--radix-popover-content-available-height) w-full flex-col overflow-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset",E,$),b[17]=$,b[18]=E,b[19]=x):x=b[19];let O=x;if(null==L){let e;return b[20]!==O||b[21]!==A?(e=(0,i.jsx)("div",{className:O,children:A}),b[20]=O,b[21]=A,b[22]=e):e=b[22],e}return b[23]!==O||b[24]!==A||b[25]!==j||b[26]!==L?(v=(0,i.jsx)("div",{className:O,onClick:L,onKeyDown:j,role:"button",tabIndex:0,children:A}),b[23]=O,b[24]=A,b[25]=j,b[26]=L,b[27]=v):v=b[27],v}})},kkEw(e,t,n){n.d(t,{aD:()=>i.aDj,oW:()=>l,I9:()=>o});var i=n("m088"),r=n("SMzt");let a={[r.Rg.AYU]:{dark:d("ayu-dark",()=>n.e(33247).then(()=>n("eNz5")))},[r.Rg.CATPPUCCIN]:{dark:d("catppuccin-mocha",()=>n.e(402734).then(()=>n("ed7L"))),light:d("catppuccin-latte",()=>n.e(571858).then(()=>n("R3uT")))},[r.Rg.ABSOLUTELY]:{dark:d("Absolutely Dark",()=>n.e(220243).then(()=>n.t("L0sD",19))),light:d("Absolutely Light",()=>n.e(607291).then(()=>n.t("i0wK",19)))},[r.Rg.CODEX]:{dark:d("Codex Dark",()=>n.e(366084).then(()=>n.t("i4nh",19))),light:d("Codex Light",()=>n.e(61942).then(()=>n.t("sEmq",19)))},[r.Rg.DRACULA]:{dark:d("dracula",()=>n.e(21885).then(()=>n("FUKF")))},[r.Rg.EVERFOREST]:{dark:d("everforest-dark",()=>n.e(773959).then(()=>n("dzPG"))),light:d("everforest-light",()=>n.e(818495).then(()=>n("UQgL")))},[r.Rg.GITHUB]:{dark:d("github-dark-default",()=>n.e(370905).then(()=>n("dOHO"))),light:d("github-light-default",()=>n.e(722017).then(()=>n("vosZ")))},[r.Rg.GRUVBOX]:{dark:d("gruvbox-dark-medium",()=>n.e(631953).then(()=>n("J8sX"))),light:d("gruvbox-light-medium",()=>n.e(416361).then(()=>n("Vizg")))},[r.Rg.LINEAR]:{dark:d("Linear Dark",()=>n.e(101912).then(()=>n.t("Aup8",19))),light:d("Linear Light",()=>n.e(583762).then(()=>n.t("Zmpt",19)))},[r.Rg.LOBSTER]:{dark:d("Lobster Dark",()=>n.e(233122).then(()=>n.t("Ouzr",19)))},[r.Rg.MATERIAL]:{dark:d("material-theme-darker",()=>n.e(939684).then(()=>n("rhk3")))},[r.Rg.MATRIX]:{dark:d("Matrix Dark",()=>n.e(894220).then(()=>n.t("t8qm",19)))},[r.Rg.MONOKAI]:{dark:d("monokai",()=>n.e(53709).then(()=>n("GBId")))},[r.Rg.NIGHT_OWL]:{dark:d("night-owl",()=>n.e(100450).then(()=>n("DOYB")))},[r.Rg.NORD]:{dark:d("nord",()=>n.e(301746).then(()=>n("zkIA")))},[r.Rg.NOTION]:{dark:d("Notion Dark",()=>n.e(1444).then(()=>n.t("PNJE",19))),light:d("Notion Light",()=>n.e(802582).then(()=>n.t("GQSi",19)))},[r.Rg.OG]:{dark:d("OG Dark",()=>n.e(797075).then(()=>n.t("CABk",19)))},[r.Rg.OSCURANGE]:{dark:d("Oscurange",()=>n.e(660933).then(()=>n.t("xrtt",19)))},[r.Rg.ONE]:{dark:d("one-dark-pro",()=>n.e(391298).then(()=>n("jIEz"))),light:d("one-light",()=>n.e(225750).then(()=>n("EiaD")))},[r.Rg.PROOF]:{light:d("Proof Light",()=>n.e(848341).then(()=>n.t("l9FY",19)))},[r.Rg.RAYCAST]:{dark:d("Raycast Dark",()=>n.e(720712).then(()=>n.t("NRWZ",19))),light:d("Raycast Light",()=>n.e(323106).then(()=>n.t("Aa5z",19)))},[r.Rg.ROSE_PINE]:{dark:d("rose-pine-moon",()=>n.e(757265).then(()=>n("MRBZ"))),light:d("rose-pine-dawn",()=>n.e(327938).then(()=>n("iUJo")))},[r.Rg.SENTRY]:{dark:d("Sentry Dark",()=>n.e(929734).then(()=>n.t("ddRp",19)))},[r.Rg.SOLARIZED]:{dark:d("solarized-dark",()=>n.e(854189).then(()=>n("YQJc"))),light:d("solarized-light",()=>n.e(899573).then(()=>n("JJ80")))},[r.Rg.TOKYO_NIGHT]:{dark:d("tokyo-night",()=>n.e(110734).then(()=>n("QD5o")))},[r.Rg.TEMPLE]:{dark:d("Temple Dark",()=>n.e(872908).then(()=>n.t("bzAW",19)))},[r.Rg.VERCEL]:{dark:d("Vercel Dark",()=>n.e(820950).then(()=>n.t("aE4H",19))),light:d("Vercel Light",()=>n.e(3528).then(()=>n.t("wyj1",19)))},[r.Rg.VSCODE_PLUS]:{dark:d("dark-plus",()=>n.e(574308).then(()=>n("Ql0N"))),light:d("light-plus",()=>n.e(442836).then(()=>n("Vs6L")))},[r.Rg.XCODE]:{dark:d("Xcode Dark",()=>n.e(617562).then(()=>n.t("nao7",19))),light:d("Xcode Light",()=>n.e(600788).then(()=>n.t("W6Nn",19)))}};function o(){return Object.values(a).flatMap(e=>Object.values(e))}function l(e,t){let{id:n}=(0,r.aD)(e,t),i=a[n][t];if(null==i)throw Error(`Missing ${t} code theme registration`);return i}function d(e,t){let n;return{name:e,load:()=>(null==n&&(n=t().then(({default:e})=>e).catch(e=>{throw n=void 0,e})),n)}}},Jk6R(e,t,n){var i=n("gyhM");n.d(t,{},{K:function(e,t,n="textmate"){let r=i.q.get(e)??{};null!=r[n]?console.error("SharedHighlight.registerCustomTheme: theme name and type already registered",e,n):(r[n]=t,i.q.set(e,r))}})},cxaF(e,t,n){var i=n("syRZ"),r=n("zd8w"),a=n("ABep");let o=(0,r.createContext)(void 0);n.d(t,{},{Bi:function(){return(0,r.useContext)(o)},eo:function({children:e,createEditor:t}){let n=(0,i.K)((e,n,i)=>t(e,n,i));return(0,a.jsx)(o.Provider,{value:n,children:e})}})},pzs4(e,t,n){n.d(t,{Q:()=>D});var i=n("PMYr"),r=n("fT0R"),a=n("vOu3"),o=n("zSRD"),l=n("XCkC"),d=n("mII3"),s=n("nh8z"),f=n("vtky"),u=n("tCND"),c=n("cHlv"),p=n("syRZ"),h=n("cxaF"),g=n("DI4X"),m=n("Xl92"),x=n("ZZQ8"),v=n("zd8w");let b="u"<typeof window?v.useEffect:v.useLayoutEffect;function k(e,t,n){return(0,l.t)(e??void 0,n.oldFile??void 0)&&(0,l.t)(t??void 0,n.newFile??void 0)}function y({options:e,controlledSelection:t,hasCustomHeader:n,hasGutterRenderUtility:i,onEditChange:r,onEditComplete:a}){return t||i||n||null!=r||null!=a?{...e,controlledSelection:t,renderCustomHeader:n?g.Zk:e?.renderCustomHeader,renderGutterUtility:i?g.Zk:e?.renderGutterUtility,onEditChange:r,onEditComplete:a}:e}var w=n("ABep");function D({fileDiff:e,options:t,editorOptions:n,editStateKey:l,metrics:g,deferCleanup:L,lineAnnotations:C,selectedLines:R,className:S,style:j,prerenderedHTML:I,renderAnnotation:A,renderCustomHeader:E,renderHeaderPrefix:$,renderHeaderFilenameSuffix:O,renderHeaderMetadata:P,renderGutterUtility:N,disableWorkerPool:F=!1,edit:T=!1,onEditChange:z,onEditComplete:B}){let{ref:K,getHoveredLine:_,getAnnotationSlotName:M}=function({fileDiff:e,oldFile:t,newFile:n,options:i,editorOptions:r,editStateKey:a,lineAnnotations:l,selectedLines:g,prerenderedHTML:w,metrics:D,deferCleanup:L,hasGutterRenderUtility:C,hasCustomHeader:R,disableWorkerPool:S,edit:j,onEditChange:I,onEditComplete:A}){let E=(0,x.Te)(),$=void 0!==g,O=(0,v.useContext)(m.Al),P=(0,h.Bi)(),[N,F]=(0,v.useState)(),T=(0,p.K)(e=>I?.(e)),z=null!=I?T:void 0,B=(0,v.useRef)(null),K=(0,p.K)(i=>{let r=A?.(i)??"reject";return"accept"===r&&(B.current={fileDiff:{installed:i.fileDiff,stale:i.originalFileDiff},filePair:null==e?{fileDiff:i.fileDiff,installed:{oldFile:i.oldFile,newFile:i.newFile},stale:{oldFile:t??null,newFile:n??null}}:null,annotations:{installed:i.lineAnnotations,stale:i.originalLineAnnotations}}),r}),_=null!=A?K:void 0,M=function({acceptedCache:e,fileDiff:t,newFile:n,oldFile:i,parseDiffOptions:r}){return(0,v.useMemo)(()=>{if(null!=t)return t;let{current:a}=e,o=a?.filePair;if(null!=a&&null!=o){if(k(i,n,o.stale)||k(i,n,o.installed))return o.fileDiff;a.filePair=null}return(0,f.$)(i??null,n??null,r)},[e,t,i,n,r])}({acceptedCache:B,fileDiff:e,newFile:n,oldFile:t,parseDiffOptions:i?.parseDiffOptions}),U=(0,v.useRef)(null),H=(0,v.useRef)(null),Z=(0,v.useRef)(null),G=(0,v.useRef)(null),V=(0,v.useRef)(null),X=(0,p.K)(()=>{if(null==P)throw Error("FileDiff: EditContext is not attached");return P("file-diff",r??{},a)}),W=(0,p.K)(e=>{if(Z.current?.(),Z.current=null,null!=e){let t=H.current;if(null!=U.current){if(t?.fileContainer===e&&t.simpleVirtualizer===E&&t.poolManager===O)return void U.current.resume();U.current.cleanUp(),G.current=null}H.current={fileContainer:e,simpleVirtualizer:E,poolManager:O},null!=E?U.current=new c.V(y({controlledSelection:$,hasCustomHeader:R,hasGutterRenderUtility:C,onEditChange:z,onEditComplete:_,options:i}),E,D,!S?O:void 0,!0):U.current=new u.Q(y({controlledSelection:$,hasCustomHeader:R,hasGutterRenderUtility:C,onEditChange:z,onEditComplete:_,options:i}),!S?O:void 0,!0),U.current.hydrate({fileDiff:M,fileContainer:e,lineAnnotations:l,prerenderedHTML:w})}else{if(null==U.current)throw Error("useFileDiffInstance: A FileDiff instance should exist when unmounting");V.current=null;let e=U.current,t=()=>{e.cleanUp(),U.current=null,H.current=null,G.current=null};null==L||j||null!=G.current?t():(e.suspend(),Z.current=L(t))}});b(()=>{let{current:e}=U;if(null==e)return;let t=y({controlledSelection:$,hasCustomHeader:R,hasGutterRenderUtility:C,onEditChange:z,onEditComplete:_,options:i}),n=void 0!==t&&!(0,o.l)(e.options,t);if(e.setOptions(t),!j&&(V.current=null,null!=G.current)){let{current:e}=G;G.current=null,e()}let r=function(e,t,n){let{current:i}=n;if(null==i)return{fileDiff:e,lineAnnotations:t};let{fileDiff:r,annotations:a}=i,o=e;null!=r&&((0,s.m)(e,r.stale)?o=r.installed:i.fileDiff=null);let l=t;return null!=a&&(t===a.stale?l=a.installed:i.annotations=null),null==i.fileDiff&&null==i.annotations&&null==i.filePair&&(n.current=null),{fileDiff:o,lineAnnotations:l}}(M,l,B);if(e.render({forceRender:n,fileDiff:r.fileDiff,lineAnnotations:r.lineAnnotations}),void 0!==g&&e.setSelectedLines(g),!j||null!=G.current)return;if(null==P)throw Error("FileDiff: EditContext is not attached");let a=()=>{U.current===e&&null==G.current&&e.__canAttachEditor()&&(G.current=function(e,t){let n=t();try{return n.edit(e)}catch(e){throw n.cleanUp(),e}}(e,X))};if(e.__canAttachEditor()){V.current=null,a();return}let d=e.__prepareForEditing();if(null==d){V.current=null;return}if(V.current?.promise===d)return;let f={promise:d};V.current=f,d.then(()=>{V.current===f&&(a(),V.current=null)}).catch(e=>{V.current===f&&(V.current=null,F(e))})});let Y=(0,v.useCallback)(()=>U.current?.getHoveredLine(),[]),q=(0,v.useCallback)(e=>U.current?.getAnnotationSlotName(e)??(0,d.V)(e),[]);if(null!=N)throw N;return{fileDiff:M,ref:W,getHoveredLine:Y,getAnnotationSlotName:q}}({fileDiff:e,options:t,editorOptions:n,editStateKey:l,metrics:g,deferCleanup:L,lineAnnotations:C,selectedLines:R,prerenderedHTML:I,hasGutterRenderUtility:null!=N,hasCustomHeader:null!=E,disableWorkerPool:F,edit:T,onEditChange:z,onEditComplete:B}),U=(0,r.z)({fileDiff:e,renderCustomHeader:E,renderHeaderPrefix:$,renderHeaderFilenameSuffix:O,renderHeaderMetadata:P,renderAnnotation:A,renderGutterUtility:N,lineAnnotations:C,getHoveredLine:_,getAnnotationSlotName:M});return(0,w.jsx)(i.mZ,{ref:K,className:S,style:j,children:(0,a.$)(U,I)})}},ZZQ8(e,t,n){var i=n("zd8w");n("ABep");let r=(0,i.createContext)(void 0);n.d(t,{},{Te:function(){return(0,i.useContext)(r)},Xg:r})},Xl92(e,t,n){var i=n("zd8w");n("ABep");let r=(0,i.createContext)(void 0);n.d(t,{},{Al:r,iy:function(){return(0,i.useContext)(r)}})},DI4X(e,t,n){n.d(t,{},{C0:{position:"absolute",top:0,bottom:0,textAlign:"center",whiteSpace:"normal",touchAction:"none"},Zk:function(){return null},rS:{display:"contents"}})},fT0R(e,t,n){n.d(t,{z:()=>l});var i=n("PMYr"),r=n("mII3"),a=n("DI4X"),o=n("ABep");function l({fileDiff:e,actions:t,renderCustomHeader:n,renderHeaderPrefix:d,renderHeaderFilenameSuffix:s,renderHeaderMetadata:f,renderAnnotation:u,renderGutterUtility:c,renderMergeConflictUtility:p,lineAnnotations:h,getHoveredLine:g,getInstance:m,getAnnotationSlotName:x=r.V}){let v=n?.(e),b=d?.(e),k=s?.(e),y=f?.(e);return(0,o.jsxs)(o.Fragment,{children:[null!=v?(0,o.jsx)("div",{slot:i.fv,children:v}):(0,o.jsxs)(o.Fragment,{children:[null!=b&&(0,o.jsx)("div",{slot:"header-prefix",children:b}),null!=k&&(0,o.jsx)("div",{slot:"header-filename-suffix",children:k}),null!=y&&(0,o.jsx)("div",{slot:"header-metadata",children:y})]}),null!=u&&h?.map((e,t)=>(0,o.jsx)("div",{slot:x(e),children:u(e)},t)),null!=t&&null!=p&&null!=m&&t.map(t=>{var n;let i;if(null==t)return;let r=null!=(i=function(e,t){let n=t.hunks[e.hunkIndex];if(null!=n)return{hunkIndex:e.hunkIndex,lineIndex:function(e,t){let n=e.unifiedLineStart;for(let i=0;i<t;i++){let t=e.hunkContent[i];n+="context"===t.type?t.lines:t.deletions+t.additions}return n}(n,e.startContentIndex)}}(n=t,e))?function({hunkIndex:e,lineIndex:t,conflictIndex:n}){return`merge-conflict-action-${e}-${t}-${n}`}({hunkIndex:i.hunkIndex,lineIndex:i.lineIndex,conflictIndex:n.conflictIndex}):void 0;return(0,o.jsx)("div",{slot:r,style:a.rS,children:p(t,m)},r)}),null!=c&&(0,o.jsx)("div",{slot:"gutter-utility-slot",style:a.C0,children:c(g)})]})}},vOu3(e,t,n){var i=n("ABep");n.d(t,{},{$:function(e,t){return"u"<typeof window&&null!=t?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("template",{shadowrootmode:"open",dangerouslySetInnerHTML:{__html:t}}),e]}):(0,i.jsx)(i.Fragment,{children:e})}})},syRZ(e,t,n){var i=n("zd8w");n.d(t,{},{K:function(e){let t=(0,i.useRef)(e);return(0,i.useInsertionEffect)(()=>void(t.current=e)),(0,i.useCallback)((...e)=>t.current(...e),[])}})},XCkC(e,t,n){n.d(t,{},{t:function(e,t){return e?.cacheKey!=null||t?.cacheKey!=null?e?.cacheKey===t?.cacheKey:e?.contents===t?.contents&&e?.name===t?.name&&e?.lang===t?.lang}})},abZZ(e,t,n){n.d(t,{},{A:function(e,t){let n=t||{};return(""===e[e.length-1]?[...e,""]:e).join((n.padRight?" ":"")+","+(!1===n.padLeft?"":" ")).trim()},q:function(e){let t=[],n=String(e||""),i=n.indexOf(","),r=0,a=!1;for(;!a;){-1===i&&(i=n.length,a=!0);let e=n.slice(r,i).trim();(e||!a)&&t.push(e),r=i+1,i=n.indexOf(",",r)}return t}})},N3yO(e,t,n){let i=/[ \t\n\f\r]/g;function r(e){return""===e.replace(i,"")}n.d(t,{},{m:function(e){return"object"==typeof e?"text"===e.type&&r(e.value):r(e)}})},gMH0(e,t,n){n.d(t,{},{A:function(e){return e.join(" ").trim()},q:function(e){let t=String(e||"").trim();return t?t.split(/[ \t\n\r\f]+/g):[]}})}};
//# sourceMappingURL=925202.d8a2db6c2d.js.map