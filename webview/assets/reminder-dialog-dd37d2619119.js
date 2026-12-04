import{n as e,o as t}from"./rolldown-runtime-428824ca0286.js";import{$En as n,CNn as r,OMn as i,bNn as a,eIn as o,emn as s,gNn as c,tDn as l,tIn as u,tmn as d,wNn as f}from"./app-initial-70d544727061.js";import{FOt as p,GOt as m,MOt as h,POt as g,ROt as _,Urn as v,Vrn as y,WOt as b,Xfn as x,_4t as S,ffn as C,mun as w,vfn as T,y4t as E,zOt as D}from"./app-initial-eb195f36ad6f.js";import{Bz as O,Dz as k,G9 as A,Gz as j,HL as M,Mz as ee,Q9 as N,Rz as P,Sz as F,Vet as I,X5 as L,XV as te,YV as R,_rt as z,grt as B,met as V,ptt as H,ttt as U,xz as ne,z6 as re}from"./app-initial-4f5d48dfe382.js";import{n as ie,t as ae}from"./automation-schedule-time-dropdown-a12cbc59ef87.js";import{m as oe}from"./startup-diagnostics-5ed2cd308218.js";import{a as se,n as ce,r as le,t as ue}from"./tooltip-87d23ece9504.js";import{t as de}from"./runtime-8f118cf48833.js";import{d as fe,f as pe,i as me,l as W,n as he,r as ge}from"./get-course-6f266e998b0b.js";import{n as _e,t as ve}from"./icon-147d113633ab.js";var G;function K(){return(K=e((()=>{G=[`MO`,`TU`,`WE`,`TH`,`FR`,`SA`,`SU`]})))()}var q,J;function Y(){return(Y=e((()=>{q=`const ReminderEditor = (() => {
var __dilDefaultExport = (function() {


//#region ReminderEditorContent.dil.tsx
	function EditorForm({ data, settings, dispatchAction }) {
		const { labels, days, picker, usesAccessibilityLayout } = data;
		const [custom, setCustom] = DIL.useState(settings.weekdays.length > 0 && settings.weekdays.length < 7);
		const [selected, setSelected] = DIL.useState(settings.weekdays);
		const [time, setTime] = DIL.useState(settings.localTime ?? "19:00");
		const [error, setError] = DIL.useState("done");
		const [pending, setPending] = DIL.useState(false);
		const busy = DIL.useRef(false);
		const locked = pending || error === "retry";
		const scheduledDays = custom ? selected : days.map((day) => day.value);
		const valid = /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(time) && scheduledDays.length > 0;
		async function dispatch(action) {
			if (busy.current) return;
			busy.current = true;
			setPending(true);
			let outcome;
			try {
				outcome = await dispatchAction(action);
			} catch {
				outcome = "retry";
			}
			if (outcome === "done") return;
			setError(outcome);
			busy.current = false;
			setPending(false);
		}
		const primaryAction = () => {
			if (error === "retry") dispatch({ type: "retry" });
			else if (valid) dispatch({
				type: "save",
				weekdays: scheduledDays,
				localTime: time
			});
		};
		const repeatMode = custom ? "custom" : "daily";
		const repeatOptions = [{
			value: "daily",
			label: labels.daily
		}, {
			value: "custom",
			label: labels.custom
		}];
		function changeRepeat(mode) {
			setCustom(mode === "custom");
			if (mode === "custom" && !selected.length) setSelected(days.map((day) => day.value));
		}
		const timeControls = /* @__PURE__ */ __dil.jsx(__dil.Fragment, null, /* @__PURE__ */ __dil.jsx("text", {
			size: "sm",
			weight: "medium"
		}, labels.time), picker.kind === "host" ? /* @__PURE__ */ __dil.jsx("learning-course-reminder-time-picker", {
			ariaLabel: labels.time,
			value: time,
			disabled: locked,
			onChange: setTime
		}) : /* @__PURE__ */ __dil.jsx("select", {
			ariaLabel: labels.time,
			variant: "ghost",
			value: time,
			disabled: locked,
			options: picker.options,
			onChange: setTime
		}));
		const pauseButton = settings.enabled && error !== "retry" && /* @__PURE__ */ __dil.jsx("button", {
			label: labels.pause,
			variant: "ghost",
			size: "xl",
			block: usesAccessibilityLayout,
			disabled: locked,
			onClick: () => void dispatch({ type: "pause" })
		}, /* @__PURE__ */ __dil.jsx("text", {
			size: "sm",
			color: "tertiary"
		}, labels.pause));
		const saveButton = /* @__PURE__ */ __dil.jsx("button", {
			size: "xl",
			block: usesAccessibilityLayout,
			disabled: pending || !locked && !valid,
			onClick: primaryAction
		}, error === "retry" ? labels.retry : settings.enabled ? labels.save : labels.enable);
		return /* @__PURE__ */ __dil.jsx("col", {
			minHeight: 248,
			justify: "between",
			gap: custom ? 5 : 4
		}, /* @__PURE__ */ __dil.jsx("col", { gap: 3 }, usesAccessibilityLayout ? /* @__PURE__ */ __dil.jsx("col", {
			width: "100%",
			align: "stretch",
			border: true,
			radius: "xl",
			padding: 4,
			gap: 2
		}, timeControls) : /* @__PURE__ */ __dil.jsx("row", {
			minHeight: 64,
			border: true,
			radius: "xl",
			padding: { x: 4 },
			justify: "between",
			align: "center"
		}, timeControls), /* @__PURE__ */ __dil.jsx("col", { gap: 2 }, /* @__PURE__ */ __dil.jsx("text", {
			size: "sm",
			weight: "medium"
		}, labels.repeat), usesAccessibilityLayout ? /* @__PURE__ */ __dil.jsx("col", {
			role: "group",
			ariaLabel: labels.repeat,
			gap: 2
		}, repeatOptions.map((option) => {
			const active = option.value === repeatMode;
			return /* @__PURE__ */ __dil.jsx("pressable", {
				key: option.value,
				direction: "row",
				width: "100%",
				minHeight: 44,
				align: "center",
				gap: 2,
				padding: {
					x: 4,
					y: 2
				},
				border: true,
				radius: "md",
				background: active ? "surface-secondary" : "transparent",
				ariaLabel: option.label,
				ariaPressed: active,
				disabled: locked,
				onClick: () => {
					if (!active) changeRepeat(option.value);
				}
			}, /* @__PURE__ */ __dil.jsx("box", {
				flex: 1,
				minWidth: 0
			}, /* @__PURE__ */ __dil.jsx("text", {
				size: "md",
				weight: active ? "semibold" : void 0
			}, option.label)), active && /* @__PURE__ */ __dil.jsx("icon", {
				name: "check",
				size: "sm"
			}));
		})) : /* @__PURE__ */ __dil.jsx("segmented-control", {
			label: labels.repeat,
			block: true,
			pill: false,
			variant: "soft",
			size: "xl",
			disabled: locked,
			value: repeatMode,
			options: repeatOptions,
			onChange: changeRepeat
		}), custom && /* @__PURE__ */ __dil.jsx("row", {
			role: "group",
			ariaLabel: labels.days,
			gap: 1
		}, days.map((day) => {
			const active = selected.includes(day.value);
			return /* @__PURE__ */ __dil.jsx("pressable", {
				key: day.value,
				flex: 1,
				minWidth: 0,
				minHeight: 36,
				align: "center",
				justify: "center",
				radius: "md",
				border: active ? {
					size: 1,
					color: "transparent"
				} : true,
				background: active ? "surface-inverted" : "surface-secondary",
				disabled: locked,
				ariaLabel: day.full,
				ariaPressed: active,
				onClick: () => setSelected(active ? selected.filter((d) => d !== day.value) : [...selected, day.value])
			}, /* @__PURE__ */ __dil.jsx("text", {
				size: "sm",
				color: active ? {
					light: "gray-0",
					dark: "gray-1000"
				} : "primary"
			}, day.short));
		}))), error !== "done" && /* @__PURE__ */ __dil.jsx("row", {
			role: "alert",
			align: "start",
			gap: 2,
			radius: "lg",
			padding: 3,
			background: "danger",
			border: {
				color: "danger",
				size: 1
			}
		}, /* @__PURE__ */ __dil.jsx("icon", {
			name: "info-circle",
			size: "sm",
			color: "danger"
		}), /* @__PURE__ */ __dil.jsx("box", { flex: 1 }, /* @__PURE__ */ __dil.jsx("text", {
			size: "sm",
			color: "danger"
		}, error === "retry" ? labels.retryMessage : labels[error])))), usesAccessibilityLayout ? /* @__PURE__ */ __dil.jsx("col", {
			width: "100%",
			gap: 2,
			align: "stretch"
		}, pauseButton, saveButton) : /* @__PURE__ */ __dil.jsx("row", {
			gap: 2,
			justify: "end",
			align: "center"
		}, pauseButton && /* @__PURE__ */ __dil.jsx("box", {
			flex: 1,
			align: "start"
		}, pauseButton), saveButton));
	}
	function ReminderEditorContent({ dispatchAction }) {
		const data = DIL.useAppData((value) => value);
		const { settings, labels } = data;
		if (settings.state === "ready") return /* @__PURE__ */ __dil.jsx(EditorForm, {
			data,
			settings,
			dispatchAction
		});
		if (settings.state === "unavailable") return /* @__PURE__ */ __dil.jsx("col", {
			gap: 3,
			align: "start"
		}, /* @__PURE__ */ __dil.jsx("box", { role: "alert" }, /* @__PURE__ */ __dil.jsx("text", null, labels.unavailable)), /* @__PURE__ */ __dil.jsx("button", { onClick: () => void dispatchAction({ type: "reload" }) }, labels.reload));
		return /* @__PURE__ */ __dil.jsx("col", {
			minHeight: 248,
			justify: "between",
			gap: 4,
			role: "status",
			ariaLabel: labels.loading
		}, /* @__PURE__ */ __dil.jsx("col", {
			gap: 3,
			ariaHidden: true
		}, /* @__PURE__ */ __dil.jsx("row", {
			minHeight: 64,
			border: true,
			radius: "xl",
			padding: { x: 4 },
			justify: "between",
			align: "center"
		}, /* @__PURE__ */ __dil.jsx("loading-block", {
			width: 96,
			height: 16,
			radius: "md",
			reducedMotion: true
		}), /* @__PURE__ */ __dil.jsx("loading-block", {
			width: 112,
			height: 28,
			radius: "md",
			reducedMotion: true
		})), /* @__PURE__ */ __dil.jsx("col", { gap: 2 }, /* @__PURE__ */ __dil.jsx("loading-block", {
			width: 64,
			height: 20,
			radius: "md",
			reducedMotion: true
		}), /* @__PURE__ */ __dil.jsx("loading-block", {
			width: "100%",
			height: 40,
			radius: "md",
			reducedMotion: true
		}))), /* @__PURE__ */ __dil.jsx("row", {
			justify: "end",
			ariaHidden: true
		}, /* @__PURE__ */ __dil.jsx("loading-block", {
			width: 144,
			height: 44,
			radius: "full",
			reducedMotion: true
		})));
	}

//#endregion
//#region ReminderEditor.dil.tsx
	function ReminderEditor() {
		return /* @__PURE__ */ __dil.jsx(ReminderEditorContent, { dispatchAction: (action) => LearningCourseReminderHost.dispatch(action) });
	}

//#endregion
return ReminderEditor;
})();
return __dilDefaultExport;
})();
DIL.render(__dil.jsx(ReminderEditor, {}));`,J={version:`2.0`,code:q}})))()}var ye;function be(){return(be=e((()=>{F(),ye=ne({time:{id:`chatgpt.learning_course.reminder.editor.time.label`,defaultMessage:`Remind me at`,description:`Label for the local time picker in the course reminder editor.`},repeat:{id:`chatgpt.learning_course.reminder.editor.repeat.label`,defaultMessage:`Repeat`,description:`Label for the course reminder recurrence selector.`},daily:{id:`chatgpt.learning_course.reminder.editor.repeat.daily`,defaultMessage:`Daily`,description:`Reminder repeat option that selects all seven days.`},custom:{id:`chatgpt.learning_course.reminder.editor.repeat.custom`,defaultMessage:`Custom`,description:`Reminder repeat option that lets the learner choose weekdays.`},days:{id:`chatgpt.learning_course.reminder.editor.days.label`,defaultMessage:`Days`,description:`Accessible name of the weekday selection group in the reminder editor.`},enable:{id:`chatgpt.learning_course.reminder.editor.enable`,defaultMessage:`Turn on reminders`,description:`Explicit opt-in button to enable reminders for this course.`},save:{id:`chatgpt.learning_course.reminder.editor.save`,defaultMessage:`Save changes`,description:`Button to update an active course reminder schedule.`},pause:{id:`chatgpt.learning_course.reminder.editor.pause`,defaultMessage:`Turn off reminders`,description:`Button to pause reminders for this course, preserving the saved schedule.`},reload:{id:`chatgpt.learning_course.reminder.editor.reload`,defaultMessage:`Reload`,description:`Button to fetch the course's reminder settings again.`},retry:{id:`chatgpt.learning_course.reminder.editor.retry`,defaultMessage:`Retry`,description:`Button to retry the identical reminder update after a failed save.`},retryMessage:{id:`chatgpt.learning_course.reminder.editor.error.retry`,defaultMessage:`We couldn’t confirm the change. Retry to finish saving it.`,description:`Message after an ambiguous course reminder save or timer sync failure; retry repeats the same request.`},invalid:{id:`chatgpt.learning_course.reminder.editor.error.invalid`,defaultMessage:`Choose at least one day and a valid time.`,description:`Validation message for an invalid course reminder schedule.`},unavailable:{id:`chatgpt.learning_course.reminder.editor.unavailable`,defaultMessage:`Reminder settings are unavailable. Try reloading.`,description:`Error when the course reminder settings cannot be read, including older backend versions.`},loading:{id:`chatgpt.learning_course.reminder.editor.loading`,defaultMessage:`Loading reminders…`,description:`Status while the course reminder editor loads saved settings.`}})})))()}function xe(e){let t=(0,X.c)(6),{value:n,disabled:r,onChange:i}=e,a;t[0]!==i||t[1]!==n?(a=(0,Q.jsx)(ae,{appearance:`prominent`,value:n,onChange:i}),t[0]=i,t[1]=n,t[2]=a):a=t[2];let o;return t[3]!==r||t[4]!==a?(o=(0,Q.jsx)(`fieldset`,{disabled:r,children:a}),t[3]=r,t[4]=a,t[5]=o):o=t[5],o}function Se(e){let t=(0,X.c)(55),n=O(o),i=(0,Z.useRef)(!1),a=l(fe),s=j(x),c=j(C),u;t[0]!==e||t[1]!==n?(u=()=>!i.current&&e.isOpen()&&n.get(x)===e.accountId&&n.get(C)===e.userId&&r(n,`1506768434`),t[0]=e,t[1]=n,t[2]=u):u=t[2];let d=u,f;t[3]===e?f=t[4]:(f=()=>{i.current=!0,e.onClose()},t[3]=e,t[4]=f);let m=f,g=a&&s===e.accountId&&c===e.userId,{onPresented:_}=e,v,y;t[5]!==g||t[6]!==_?(v=()=>{g&&_()},y=[g,_],t[5]=g,t[6]=_,t[7]=v,t[8]=y):(v=t[7],y=t[8]),(0,Z.useEffect)(v,y);let b=e.onClose,S,w;t[9]!==g||t[10]!==b?(S=()=>{g||(i.current=!0,b())},w=[g,b],t[9]=g,t[10]=b,t[11]=S,t[12]=w):(S=t[11],w=t[12]),(0,Z.useEffect)(S,w);let T;t[13]!==e.accountId||t[14]!==e.courseId||t[15]!==e.loadId||t[16]!==e.userId?(T=[`learning-course-reminder`,e.accountId,e.userId,e.courseId,e.loadId],t[13]=e.accountId,t[14]=e.courseId,t[15]=e.loadId,t[16]=e.userId,t[17]=T):T=t[17];let E;t[18]!==d||t[19]!==e.accountId||t[20]!==e.courseId||t[21]!==e.userId?(E=t=>{let{signal:n}=t;return he(e.courseId,{accountId:e.accountId,userId:e.userId},()=>{if(!d())throw Error(`Reminder unavailable`)},n)},t[18]=d,t[19]=e.accountId,t[20]=e.courseId,t[21]=e.userId,t[22]=E):E=t[22];let k;t[23]!==T||t[24]!==E?(k={queryKey:T,queryFn:E,staleTime:0,gcTime:0,retry:!1,refetchOnWindowFocus:!1,refetchOnReconnect:!1},t[23]=T,t[24]=E,t[25]=k):k=t[25];let{data:A,isPending:M,isError:ee,refetch:N,dataUpdatedAt:P}=te(k);if(!g)return null;let F;t[26]!==m||t[27]!==d||t[28]!==A?.reminder?.is_enabled||t[29]!==e?(F=t=>{t||(d()&&e.track(`dismissed`,{wasEnabled:A?.reminder?.is_enabled}),m())},t[26]=m,t[27]=d,t[28]=A?.reminder?.is_enabled,t[29]=e,t[30]=F):F=t[30];let I=A?.course_metadata,L;t[31]!==M||t[32]!==I?(L=(0,Q.jsx)(Ce,{loading:M,metadata:I}),t[31]=M,t[32]=I,t[33]=L):L=t[33];let R=ee?null:A?.reminder,z;t[34]===N?z=t[35]:(z=()=>void N(),t[34]=N,t[35]=z);let B;t[36]!==m||t[37]!==d||t[38]!==P||t[39]!==M||t[40]!==e.accountId||t[41]!==e.courseId||t[42]!==e.onSaved||t[43]!==e.track||t[44]!==e.userId||t[45]!==R||t[46]!==z?(B=(0,Q.jsx)(p,{spacing:`large`,children:(0,Q.jsx)(we,{reminder:R,loading:M,courseId:e.courseId,accountId:e.accountId,userId:e.userId,track:e.track,current:d,onClose:m,onSaved:e.onSaved,reload:z},P)}),t[36]=m,t[37]=d,t[38]=P,t[39]=M,t[40]=e.accountId,t[41]=e.courseId,t[42]=e.onSaved,t[43]=e.track,t[44]=e.userId,t[45]=R,t[46]=z,t[47]=B):B=t[47];let V;t[48]!==M||t[49]!==L||t[50]!==B?(V=(0,Q.jsxs)(h,{size:`viewport`,className:`min-h-92`,"aria-busy":M,children:[L,B]}),t[48]=M,t[49]=L,t[50]=B,t[51]=V):V=t[51];let H;return t[52]!==V||t[53]!==F?(H=(0,Q.jsx)(D,{open:!0,size:`responsiveSheet`,variant:`form`,contentOverflow:`visible`,widthHint:440,onOpenChange:F,children:V}),t[52]=V,t[53]=F,t[54]=H):H=t[54],H}function Ce(e){let t=(0,X.c)(9),{metadata:n,loading:r}=e,i=r!==void 0&&r,a;t[0]===i?a=t[1]:(a=i&&(0,Q.jsx)(`div`,{className:`mb-1 flex h-5 items-center`,"aria-hidden":!0,children:(0,Q.jsx)(S,{className:`w-48`,animate:!1})}),t[0]=i,t[1]=a);let o;t[2]!==i||t[3]!==n?(o=!i&&n?.title&&(0,Q.jsxs)(`div`,{className:`mb-1 flex items-center gap-1.5 text-sm font-normal text-secondary`,children:[(0,Q.jsx)(ve,{iconUrlOrEmoji:n.icon_url_or_emoji}),(0,Q.jsx)(`span`,{children:n.title})]}),t[2]=i,t[3]=n,t[4]=o):o=t[4];let s;t[5]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,Q.jsx)(b,{children:(0,Q.jsx)(k,{id:`chatgpt.learning_course.reminder.editor.title`,defaultMessage:`Lesson reminders`,description:`Title of the dialog for scheduling reminders for one learning course.`})}),t[5]=s):s=t[5];let c;return t[6]!==a||t[7]!==o?(c=(0,Q.jsx)(g,{title:(0,Q.jsxs)(Q.Fragment,{children:[a,o,s]})}),t[6]=a,t[7]=o,t[8]=c):c=t[8],c}function we(e){let t=(0,X.c)(40),{reminder:n,loading:r,courseId:a,accountId:o,userId:s,current:l,track:u,onSaved:f,onClose:p,reload:m}=e,h=ee(),g=d(),_=(0,Z.useRef)(!1),v=(0,Z.useRef)(null),b;if(t[0]!==h.locale){let e=new Intl.Locale(h.locale);b=e.getWeekInfo?.().firstDay??e.weekInfo?.firstDay??1,t[0]=h.locale,t[1]=b}else b=t[1];let x=b,S,C,w;if(t[2]!==x||t[3]!==h){let e=[...G.slice(x-1),...G.slice(0,x-1)],n;t[7]===h?n=t[8]:(n=(0,Te.default)(ye,e=>h.formatMessage(e)),t[7]=h,t[8]=n),S=n,C=S,w=e.map(e=>{let t=new Date(Date.UTC(2024,0,1+G.indexOf(e),12));return{value:e,short:h.formatDate(t,{weekday:`short`,timeZone:`UTC`}),full:h.formatDate(t,{weekday:`long`,timeZone:`UTC`})}}),t[2]=x,t[3]=h,t[4]=S,t[5]=C,t[6]=w}else S=t[4],C=t[5],w=t[6];let T;t[9]===Symbol.for(`react.memo_cache_sentinel`)?(T={kind:`host`},t[9]=T):T=t[9];let E;t[10]!==r||t[11]!==n?(E=n?{state:`ready`,enabled:n.is_enabled,localTime:n.local_time??null,weekdays:G.filter(e=>n.weekdays.includes(e))}:{state:r?`loading`:`unavailable`},t[10]=r,t[11]=n,t[12]=E):E=t[12];let D;t[13]!==C||t[14]!==w||t[15]!==E?(D={labels:C,days:w,picker:T,settings:E},t[13]=C,t[14]=w,t[15]=E,t[16]=D):D=t[16];let O=D,k;if(t[17]!==o||t[18]!==a||t[19]!==l||t[20]!==p||t[21]!==f||t[22]!==m||t[23]!==n||t[24]!==u||t[25]!==s){k=async function(t){let r=Ee.safeParse(t);if(!r.success||!l()||_.current||!oe())return`invalid`;let i=r.data;if(i.type===`reload`)return m(),`done`;if(!n)return`invalid`;let a;if(i.type===`retry`){if(!v.current)return`invalid`;a=v.current}else if(i.type===`pause`)a={is_enabled:!1};else{let e=Intl.DateTimeFormat().resolvedOptions().timeZone;if(!e)return`invalid`;a={is_enabled:!0,weekdays:G.filter(e=>i.weekdays.includes(e)),local_time:i.localTime,device_timezone:e}}return _.current=!0,e(a).finally(()=>{_.current=!1})};async function e(e){let t={operationId:crypto.randomUUID(),wasEnabled:n?.is_enabled};u(`attempted`,t);try{let n=await i.safePut(`/learning/courses/{course_id}/reminder`,{parameters:{path:{course_id:a}},requestBody:e,expectedIdentity:{accountId:o,userId:s},assertRequestCurrent:()=>{if(!l())throw Error(`Reminder unavailable`)},additionalHeaders:{"x-openai-use-sheep":`1`},expectedErrorStatuses:[404,422,503],retry:`never`});return l()&&(u(`result`,{...t,result:W.saved,settingsRevision:String(n.revision)}),f(n),p()),`done`}catch(n){let r=n;if(!l())return`done`;if(r instanceof c){if(r.status===404)return u(`result`,{...t,result:W.unavailable}),p(),`done`;if(r.status===422)return u(`result`,{...t,result:W.invalid}),v.current=null,`invalid`}return u(`result`,{...t,result:W.unconfirmed}),v.current=e,`retry`}}t[17]=o,t[18]=a,t[19]=l,t[20]=p,t[21]=f,t[22]=m,t[23]=n,t[24]=u,t[25]=s,t[26]=k}else k=t[26];let A;t[27]===k?A=t[28]:(A={LearningCourseReminderHost:{dispatch:k}},t[27]=k,t[28]=A);let j=g?`dark`:`light`,M;t[29]!==S.reload||t[30]!==m?(M=(0,Q.jsx)(y,{onClick:m,children:S.reload}),t[29]=S.reload,t[30]=m,t[31]=M):M=t[31];let N;t[32]!==S.unavailable||t[33]!==M?(N=(0,Q.jsxs)(`div`,{role:`alert`,children:[S.unavailable,` `,M]}),t[32]=S.unavailable,t[33]=M,t[34]=N):N=t[34];let P;return t[35]!==O||t[36]!==N||t[37]!==A||t[38]!==j?(P=(0,Q.jsx)(le,{dil:J.code,components:De,appData:O,globals:A,theme:j,tooltipComponent:ue,errorFallback:N}),t[35]=O,t[36]=N,t[37]=A,t[38]=j,t[39]=P):P=t[39],P}var X,Te,Z,Q,Ee,De;function $(){return($=e((()=>{X=B(),se(),de(),K(),Y(),R(),Te=t(M(),1),P(),Z=z(),F(),L(),T(),ie(),w(),ce(),v(),m(),_(),E(),u(),n(),f(),s(),a(),ge(),_e(),me(),be(),pe(),Q=re(),Ee=V(`type`,[U({type:I(`save`),localTime:H().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/),weekdays:N(A(G)).min(1).max(7).refine(e=>new Set(e).size===e.length)}),U({type:I(`pause`)}),U({type:I(`retry`)}),U({type:I(`reload`)})]),De={"learning-course-reminder-time-picker":xe}})))()}$();export{Se as ReminderDialog};
//# sourceMappingURL=reminder-dialog-dd37d2619119.js.map