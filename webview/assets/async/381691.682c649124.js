export const __rspack_esm_ids=[381691];export const __webpack_modules__={gtZG(e,a,t){var r=t("ABep"),n=t("QosV"),o=t("PFAl"),i=t("IuMj"),d=t("cxaF"),l=t("W2L0"),s=t("m088"),c=t("zd8w"),f=t("Wf1j"),g=t("Ovip"),p=t("uNhY");t("XAgL");var u=t("RxZZ"),h=t("kkEw"),m=t("a6Zv"),b=t("bIvi");function k(e){return e.focus({preventScroll:!0})}function x(e,a,t){return new i.K(e,a,t)}(0,o.J)("mermaid-source",async()=>{let{default:e}=await t.e(106779).then(()=>t("L2Bi"));return{default:e.map(e=>({...e,name:"mermaid-source",scopeName:"source.mermaid",aliases:[],injectionSelector:void 0,patterns:[{include:"#mermaid"}]}))}}),t.d(a,{},{MermaidCodeEditor:function(e){let a,t,o,i,v,y,R,$,w,E,O,L,S,A=(0,n.c)(30),{initialCode:D,editStateKey:_,onChange:C,onBlur:N}=e,T=(0,f.A)(),I=(0,m.Y)()?"dark":"light",j=(0,u.iK)("dark"===I?s.oKj.darkCodeThemeId:s.oKj.lightCodeThemeId);A[0]!==C?(a=e=>C?.(e.contents),A[0]=C,A[1]=a):a=A[1];let z=(0,b.K)(a),K=(0,c.useEffectEvent)(N);A[2]!==K?(t=()=>()=>K(),A[2]=K,A[3]=t):t=A[3],A[4]===Symbol.for("react.memo_cache_sentinel")?(o=[],A[4]=o):o=A[4],(0,c.useEffect)(t,o);let M=null!=C;A[5]===Symbol.for("react.memo_cache_sentinel")?(i={"mermaid-source":{lineComment:"%%"}},A[5]=i):i=A[5],A[6]!==z?(v={languageCommentConfig:i,onAttach:k,onChange:e=>{let{file:a}=e;return z(a)}},A[6]=z,A[7]=v):v=A[7],A[8]!==T?(y=T.formatMessage({id:"chatgpt.codeBlocks.editor.ariaLabel",defaultMessage:"Edit code",description:"Accessible label for an editable code block in a ChatGPT conversation or its execution dialog"}),A[8]=T,A[9]=y):y=A[9],A[10]!==D||A[11]!==y?(R={name:y,contents:D,lang:"mermaid-source",cacheKey:"mermaid-source"},A[10]=D,A[11]=y,A[12]=R):R=A[12],A[13]===Symbol.for("react.memo_cache_sentinel")?($=(0,p.S)(),A[13]=$):$=A[13],A[14]!==j||A[15]!==I?(w=(0,h.oW)(j,I),A[14]=j,A[15]=I,A[16]=w):w=A[16];let P=w.name;return A[17]===Symbol.for("react.memo_cache_sentinel")?(E=(0,g.M)({includeDiffHeader:!1,includeSimpleLineSeparators:!1,rootSelector:"[data-file]",surface:"var(--color-surface)"}),A[17]=E):E=A[17],A[18]!==w.name||A[19]!==I?(O={preferredHighlighter:$,disableFileHeader:!0,overflow:"wrap",theme:P,themeType:I,useTokenTransformer:!0,unsafeCSS:E},A[18]=w.name,A[19]=I,A[20]=O):O=A[20],A[21]!==_||A[22]!==O||A[23]!==M||A[24]!==v||A[25]!==R?(L=(0,r.jsx)(d.eo,{createEditor:x,children:(0,r.jsx)(l.Z,{className:"[--diffs-editor-selection-bg:var(--color-background-text-selection)] [--diffs-min-number-column-width:1ch]",disableWorkerPool:!0,edit:M,editStateKey:_,editorOptions:v,file:R,options:O})}),A[21]=_,A[22]=O,A[23]=M,A[24]=v,A[25]=R,A[26]=L):L=A[26],A[27]!==N||A[28]!==L?(S=(0,r.jsx)("div",{className:"h-full overflow-auto pe-4",onBlur:N,children:L}),A[27]=N,A[28]=L,A[29]=S):S=A[29],S}})},Ovip(e,a,t){let r="var(--color-surface)",n=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 94%,
  var(--color-surface)
)`,o=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 94%,
  var(--color-text-info)
)`,i=`color-mix(
  in srgb,
  var(--codex-diffs-surface) 92%,
  var(--color-surface)
)`,d=`color-mix(
  in lab,
  var(--codex-diffs-surface) 98.5%,
  var(--diffs-mixer)
)`,l=`light-dark(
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
)`,g=`
  --codex-diffs-surface: ${r};
  --codex-diffs-context-surface: ${n};
  --codex-diffs-separator-surface: ${o};
  --codex-diffs-hover-surface: ${i};
  --codex-diffs-header-surface: var(--codex-diffs-surface);
  --codex-diffs-context-number: ${d};
  --codex-diffs-addition-number: ${l};
  --codex-diffs-deletion-number: ${s};
  --codex-diffs-addition-hover: ${c};
  --codex-diffs-deletion-hover: ${f};
  /* Keep unhighlighted lines readable while syntax tokens are pending. */
  --diffs-dark: var(--color-text);
  --diffs-light: var(--color-text);
  --diffs-bg-context-override: var(--codex-diffs-context-surface);
  --diffs-bg-separator-override: var(--codex-diffs-separator-surface);
  --diffs-bg-hover-override: var(--codex-diffs-hover-surface);
`;t.d(a,{},{M:function({alignCommentGutter:e=!1,includeDiffHeader:a,includeSimpleLineSeparators:t,rootSelector:r,surface:n,useReviewLineInfoSeparators:o=!1}){let i=a?`[data-diffs-header],
  ${r}`:r,d=t?`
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
`:"",l=e?`
  ${r} [data-column-number] {
    padding-inline-start: calc(var(--spacing) * 10);
  }
`:"",s=o?`
  ${r} [data-column-number] {
    padding-inline: 1.5ch;
    text-align: center;
  }

  ${r} [data-separator='line-info'] :is([data-separator-wrapper], [data-expand-button], [data-separator-content]) {
    border-radius: 0;
  }

  ${r} [data-separator='line-info'] [data-separator-wrapper] {
    padding: 0;
  }

  ${r} [data-unified] [data-separator='line-info'] [data-separator-wrapper] {
    grid-template-columns: var(--diffs-column-number-width) minmax(0, 1fr);
  }

  ${r} [data-unified] [data-separator='line-info'] [data-expand-button] {
    min-width: 0;
  }

  /* Pierre duplicates split separators into each gutter and content cell. */
  ${r} [data-deletions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    background-color: var(--diffs-bg);
    grid-template-columns: minmax(0, 1fr);
  }

  ${r} [data-deletions] [data-gutter] [data-separator='line-info'] [data-separator-content],
  ${r} [data-deletions] [data-content] [data-separator='line-info'] [data-expand-button] {
    display: none;
  }

  ${r} [data-deletions] [data-content] [data-separator='line-info'] [data-separator-wrapper] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  ${r} [data-deletions] [data-content] [data-separator='line-info'] [data-separator-content] {
    grid-column: 1;
  }

  ${r} [data-additions] [data-gutter] [data-separator='line-info'],
  ${r} [data-additions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    background-color: var(--diffs-bg-separator);
  }

  ${r}[data-overflow='scroll'] [data-additions] [data-gutter] [data-separator='line-info'] [data-separator-wrapper] {
    width: 100cqi;
  }

  ${r} [data-additions] [data-content] [data-separator='line-info'] [data-separator-wrapper] {
    margin-inline-end: 0;
  }
`:"",c=`
  /* Preserve the pre-beta split-column width instead of reserving a scrollbar gutter in every pane. */
  ${r} [data-code] {
    scrollbar-gutter: auto;
  }

  ${r} [data-line-type='change-addition']:is([data-line], [data-no-newline]) {
    --diffs-computed-diff-line-bg: var(--diffs-bg-addition);
  }

  ${r} [data-line-type='change-addition']:is([data-column-number], [data-gutter-buffer]) {
    --diffs-computed-diff-line-bg: var(--codex-diffs-addition-number);
  }

  ${r} [data-line-type='change-deletion']:is([data-line], [data-no-newline]) {
    --diffs-computed-diff-line-bg: var(--diffs-bg-deletion);
  }

  ${r} [data-line-type='change-deletion']:is([data-column-number], [data-gutter-buffer]) {
    --diffs-computed-diff-line-bg: var(--codex-diffs-deletion-number);
  }

  ${r} [data-line-type='change-addition'][data-hovered]:not([data-selected-line]) {
    --diffs-computed-hovered-line-bg: var(--codex-diffs-addition-hover);
  }

  ${r} [data-line-type='change-deletion'][data-hovered]:not([data-selected-line]) {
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
  ${i} {
    ${g}
    --diffs-bg: ${n} !important;
    background-color: ${n} !important;
  }

  ${r} [data-language-symbol-highlight] {
    background-color: var(--color-background-secondary-ghost-hover) !important;
  }

  ${r} [data-language-symbol-link] {
    text-decoration: underline;
    cursor: var(--cursor-interaction);
  }

  ${r} [data-utility-button] {
    background-color: var(--color-text);
    color: var(--color-surface-secondary);
    border: none;
    border-radius: 4px;
    margin-right: 0;
  }

  ${r} [data-utility-button]:hover {
    background-color: color-mix(
      in srgb,
      var(--color-text) 88%,
      var(--color-surface-secondary)
    );
  }

  ${r} [data-selected-line][data-line-annotation] {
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

  ${r} [data-line-type="change-deletion"][data-column-number]::before {
    background-color: var(--diffs-deletion-base);
    background-image: none;
  }

  /* Cover fractional-pixel gaps between consecutive solid change markers. */
  ${r} [data-line-type="change-addition"][data-column-number]
    + [data-line-type="change-addition"][data-column-number]::before,
  ${r} [data-line-type="change-deletion"][data-column-number]
    + [data-line-type="change-deletion"][data-column-number]::before {
    contain: none;
    top: -1px;
    height: calc(100% + 1px);
  }

${s}

${l}

${d}`},T:function(e,a){return e?"diff"===a?"var(--color-codex-diff-surface)":r:"var(--color-surface-secondary)"}})},uNhY(e,a,t){t.d(a,{},{S:function(){return"shiki-js"}})},Hz0q(e,a,t){let r={comment:["comment"],string:["string"],"string.escape":["constant.character.escape"],"string.regex":["string.regexp"],"text.literal":["markup.inline.raw"],keyword:["keyword","storage.type","storage.modifier"],operator:["keyword.operator"],preproc:["keyword.control.directive"],boolean:["constant.language.boolean","constant.language"],number:["constant.numeric"],constant:["constant"],variable:["variable"],"variable.special":["variable.language"],"variable.parameter":["variable.parameter"],property:["variable.other.property","support.type.property-name"],"property.json_key":["support.type.property-name.json"],function:["entity.name.function","support.function"],constructor:["entity.name.type.class"],type:["entity.name.type","support.type"],attribute:["entity.other.attribute-name"],tag:["entity.name.tag"],punctuation:["punctuation"],link_text:["markup.underline.link"],link_uri:["markup.underline.link","string.other.link"],"diff.plus":["markup.inserted.diff"],"diff.minus":["markup.deleted.diff"],emphasis:["markup.italic"],"emphasis.strong":["markup.bold"],title:["markup.heading"]};t.d(a,{},{K:function(e,a){let t=a.tokenColors??a.settings??[],n=t.find(e=>null==e.scope)?.settings,o="light"===a.type?"light":"dark",i=a.fg??a.colors?.["editor.foreground"]??n?.foreground??("light"===o?"#333333":"#bbbbbb"),d=a.bg??a.colors?.["editor.background"]??n?.background??("light"===o?"#ffffff":"#1e1e1e"),l={};for(let[e,a]of Object.entries(r)){let r={},n=-1,o=-1;for(let e of t)for(let t of"string"==typeof e.scope?e.scope.split(","):e.scope??[]){let i=t.trim();i&&a.some(e=>e===i||e.startsWith(`${i}.`))&&(null!=e.settings.foreground&&i.length>=n&&(r.color=e.settings.foreground,n=i.length),null!=e.settings.fontStyle&&i.length>=o&&(r.font_style=e.settings.fontStyle.includes("italic")?"italic":"normal",r.font_weight=e.settings.fontStyle.includes("bold")?700:400,o=i.length))}l[e]=r}return{name:e,type:o,fg:i,bg:d,colors:{...a.colors,"editor.foreground":i,"editor.background":d},textmate:{...a,name:e,type:o,fg:i,bg:d,settings:t},zed:{name:e,appearance:o,style:{"editor.foreground":i,"editor.background":d,syntax:l}}}}})},XAgL(e,a,t){var r=t("Jk6R"),n=t("kkEw"),o=t("Hz0q");for(let e of(0,n.I9)())(0,r.K)(e.name,async()=>(0,o.K)(e.name,await e.load()),"diffs")},kkEw(e,a,t){t.d(a,{aD:()=>r.aDj,oW:()=>d,I9:()=>i});var r=t("m088"),n=t("SMzt");let o={[n.Rg.AYU]:{dark:l("ayu-dark",()=>t.e(33247).then(()=>t("eNz5")))},[n.Rg.CATPPUCCIN]:{dark:l("catppuccin-mocha",()=>t.e(402734).then(()=>t("ed7L"))),light:l("catppuccin-latte",()=>t.e(571858).then(()=>t("R3uT")))},[n.Rg.ABSOLUTELY]:{dark:l("Absolutely Dark",()=>t.e(220243).then(()=>t.t("L0sD",19))),light:l("Absolutely Light",()=>t.e(607291).then(()=>t.t("i0wK",19)))},[n.Rg.CODEX]:{dark:l("Codex Dark",()=>t.e(366084).then(()=>t.t("i4nh",19))),light:l("Codex Light",()=>t.e(61942).then(()=>t.t("sEmq",19)))},[n.Rg.DRACULA]:{dark:l("dracula",()=>t.e(21885).then(()=>t("FUKF")))},[n.Rg.EVERFOREST]:{dark:l("everforest-dark",()=>t.e(773959).then(()=>t("dzPG"))),light:l("everforest-light",()=>t.e(818495).then(()=>t("UQgL")))},[n.Rg.GITHUB]:{dark:l("github-dark-default",()=>t.e(370905).then(()=>t("dOHO"))),light:l("github-light-default",()=>t.e(722017).then(()=>t("vosZ")))},[n.Rg.GRUVBOX]:{dark:l("gruvbox-dark-medium",()=>t.e(631953).then(()=>t("J8sX"))),light:l("gruvbox-light-medium",()=>t.e(416361).then(()=>t("Vizg")))},[n.Rg.LINEAR]:{dark:l("Linear Dark",()=>t.e(101912).then(()=>t.t("Aup8",19))),light:l("Linear Light",()=>t.e(583762).then(()=>t.t("Zmpt",19)))},[n.Rg.LOBSTER]:{dark:l("Lobster Dark",()=>t.e(233122).then(()=>t.t("Ouzr",19)))},[n.Rg.MATERIAL]:{dark:l("material-theme-darker",()=>t.e(939684).then(()=>t("rhk3")))},[n.Rg.MATRIX]:{dark:l("Matrix Dark",()=>t.e(894220).then(()=>t.t("t8qm",19)))},[n.Rg.MONOKAI]:{dark:l("monokai",()=>t.e(53709).then(()=>t("GBId")))},[n.Rg.NIGHT_OWL]:{dark:l("night-owl",()=>t.e(100450).then(()=>t("DOYB")))},[n.Rg.NORD]:{dark:l("nord",()=>t.e(301746).then(()=>t("zkIA")))},[n.Rg.NOTION]:{dark:l("Notion Dark",()=>t.e(1444).then(()=>t.t("PNJE",19))),light:l("Notion Light",()=>t.e(802582).then(()=>t.t("GQSi",19)))},[n.Rg.OG]:{dark:l("OG Dark",()=>t.e(797075).then(()=>t.t("CABk",19)))},[n.Rg.OSCURANGE]:{dark:l("Oscurange",()=>t.e(660933).then(()=>t.t("xrtt",19)))},[n.Rg.ONE]:{dark:l("one-dark-pro",()=>t.e(391298).then(()=>t("jIEz"))),light:l("one-light",()=>t.e(225750).then(()=>t("EiaD")))},[n.Rg.PROOF]:{light:l("Proof Light",()=>t.e(848341).then(()=>t.t("l9FY",19)))},[n.Rg.RAYCAST]:{dark:l("Raycast Dark",()=>t.e(720712).then(()=>t.t("NRWZ",19))),light:l("Raycast Light",()=>t.e(323106).then(()=>t.t("Aa5z",19)))},[n.Rg.ROSE_PINE]:{dark:l("rose-pine-moon",()=>t.e(757265).then(()=>t("MRBZ"))),light:l("rose-pine-dawn",()=>t.e(327938).then(()=>t("iUJo")))},[n.Rg.SENTRY]:{dark:l("Sentry Dark",()=>t.e(929734).then(()=>t.t("ddRp",19)))},[n.Rg.SOLARIZED]:{dark:l("solarized-dark",()=>t.e(854189).then(()=>t("YQJc"))),light:l("solarized-light",()=>t.e(899573).then(()=>t("JJ80")))},[n.Rg.TOKYO_NIGHT]:{dark:l("tokyo-night",()=>t.e(110734).then(()=>t("QD5o")))},[n.Rg.TEMPLE]:{dark:l("Temple Dark",()=>t.e(872908).then(()=>t.t("bzAW",19)))},[n.Rg.VERCEL]:{dark:l("Vercel Dark",()=>t.e(820950).then(()=>t.t("aE4H",19))),light:l("Vercel Light",()=>t.e(3528).then(()=>t.t("wyj1",19)))},[n.Rg.VSCODE_PLUS]:{dark:l("dark-plus",()=>t.e(574308).then(()=>t("Ql0N"))),light:l("light-plus",()=>t.e(442836).then(()=>t("Vs6L")))},[n.Rg.XCODE]:{dark:l("Xcode Dark",()=>t.e(617562).then(()=>t.t("nao7",19))),light:l("Xcode Light",()=>t.e(600788).then(()=>t.t("W6Nn",19)))}};function i(){return Object.values(o).flatMap(e=>Object.values(e))}function d(e,a){let{id:t}=(0,n.aD)(e,a),r=o[t][a];if(null==r)throw Error(`Missing ${a} code theme registration`);return r}function l(e,a){let t;return{name:e,load:()=>(null==t&&(t=a().then(({default:e})=>e).catch(e=>{throw t=void 0,e})),t)}}}};
//# sourceMappingURL=381691.682c649124.js.map