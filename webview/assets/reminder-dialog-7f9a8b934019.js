import{n as e,o as t}from"./rolldown-runtime-428824ca0286.js";import{JFn as n,SMn as r,Xpn as i,YEn as a,YFn as o,Ypn as s,_Nn as c,mNn as l,qEn as u,uNn as d,vNn as f}from"./app-initial-ff0144de356c.js";import{Brn as p,Hrn as m,LOt as h,NOt as g,POt as ee,ROt as _,UOt as v,WOt as y,Yfn as b,_fn as x,dfn as S,g4t as C,jOt as w,pun as T,v4t as E}from"./app-initial-785e0b93ac53.js";import{Bet as D,Bz as O,Dz as k,Gz as A,HL as j,Mz as te,R6 as M,Rz as N,Sz as P,W9 as F,XV as ne,Y5 as I,YV as L,Z9 as R,ett as z,ftt as B,grt as V,hrt as re,pet as ie,xz as ae}from"./app-initial-c91d744513d3.js";import{n as oe,t as se}from"./automation-schedule-time-dropdown-7abcbc65080a.js";import{m as ce}from"./startup-diagnostics-5ed2cd308218.js";import{a as le,n as ue,r as de,t as fe}from"./tooltip-70e6ddb43aaf.js";import{t as pe}from"./runtime-cbfef602c8eb.js";import{d as me,f as he,i as ge,l as H,n as _e,r as ve}from"./get-course-24d532cae948.js";import{n as ye,t as be}from"./icon-6afdefe7515a.js";var U;function W(){return(W=e((()=>{U=[`MO`,`TU`,`WE`,`TH`,`FR`,`SA`,`SU`]})))()}var G,K;function q(){return(q=e((()=>{G=`const ReminderEditor = (() => {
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
DIL.render(__dil.jsx(ReminderEditor, {}));`,K={version:`2.0`,code:G}})))()}var J;function Y(){return(Y=e((()=>{P(),J=ae({time:{id:`chatgpt.learning_course.reminder.editor.time.label`,defaultMessage:`Remind me at`,description:`Label for the local time picker in the course reminder editor.`},repeat:{id:`chatgpt.learning_course.reminder.editor.repeat.label`,defaultMessage:`Repeat`,description:`Label for the course reminder recurrence selector.`},daily:{id:`chatgpt.learning_course.reminder.editor.repeat.daily`,defaultMessage:`Daily`,description:`Reminder repeat option that selects all seven days.`},custom:{id:`chatgpt.learning_course.reminder.editor.repeat.custom`,defaultMessage:`Custom`,description:`Reminder repeat option that lets the learner choose weekdays.`},days:{id:`chatgpt.learning_course.reminder.editor.days.label`,defaultMessage:`Days`,description:`Accessible name of the weekday selection group in the reminder editor.`},enable:{id:`chatgpt.learning_course.reminder.editor.enable`,defaultMessage:`Turn on reminders`,description:`Explicit opt-in button to enable reminders for this course.`},save:{id:`chatgpt.learning_course.reminder.editor.save`,defaultMessage:`Save changes`,description:`Button to update an active course reminder schedule.`},pause:{id:`chatgpt.learning_course.reminder.editor.pause`,defaultMessage:`Turn off reminders`,description:`Button to pause reminders for this course, preserving the saved schedule.`},reload:{id:`chatgpt.learning_course.reminder.editor.reload`,defaultMessage:`Reload`,description:`Button to fetch the course's reminder settings again.`},retry:{id:`chatgpt.learning_course.reminder.editor.retry`,defaultMessage:`Retry`,description:`Button to retry the identical reminder update after a failed save.`},retryMessage:{id:`chatgpt.learning_course.reminder.editor.error.retry`,defaultMessage:`We couldn’t confirm the change. Retry to finish saving it.`,description:`Message after an ambiguous course reminder save or timer sync failure; retry repeats the same request.`},invalid:{id:`chatgpt.learning_course.reminder.editor.error.invalid`,defaultMessage:`Choose at least one day and a valid time.`,description:`Validation message for an invalid course reminder schedule.`},unavailable:{id:`chatgpt.learning_course.reminder.editor.unavailable`,defaultMessage:`Reminder settings are unavailable. Try reloading.`,description:`Error when the course reminder settings cannot be read, including older backend versions.`},loading:{id:`chatgpt.learning_course.reminder.editor.loading`,defaultMessage:`Loading reminders…`,description:`Status while the course reminder editor loads saved settings.`}})})))()}function xe(e){let t=(0,X.c)(6),{value:n,disabled:r,onChange:i}=e,a;t[0]!==i||t[1]!==n?(a=(0,Q.jsx)(se,{appearance:`prominent`,value:n,onChange:i}),t[0]=i,t[1]=n,t[2]=a):a=t[2];let o;return t[3]!==r||t[4]!==a?(o=(0,Q.jsx)(`fieldset`,{disabled:r,children:a}),t[3]=r,t[4]=a,t[5]=o):o=t[5],o}function Se(e){let t=(0,X.c)(55),r=O(n),i=(0,Z.useRef)(!1),o=a(me),s=A(b),l=A(S),u;t[0]!==e||t[1]!==r?(u=()=>!i.current&&e.isOpen()&&r.get(b)===e.accountId&&r.get(S)===e.userId&&c(r,`1506768434`),t[0]=e,t[1]=r,t[2]=u):u=t[2];let d=u,f;t[3]===e?f=t[4]:(f=()=>{i.current=!0,e.onClose()},t[3]=e,t[4]=f);let p=f,m=o&&s===e.accountId&&l===e.userId,{onPresented:h}=e,g,v;t[5]!==m||t[6]!==h?(g=()=>{m&&h()},v=[m,h],t[5]=m,t[6]=h,t[7]=g,t[8]=v):(g=t[7],v=t[8]),(0,Z.useEffect)(g,v);let y=e.onClose,x,C;t[9]!==m||t[10]!==y?(x=()=>{m||(i.current=!0,y())},C=[m,y],t[9]=m,t[10]=y,t[11]=x,t[12]=C):(x=t[11],C=t[12]),(0,Z.useEffect)(x,C);let T;t[13]!==e.accountId||t[14]!==e.courseId||t[15]!==e.loadId||t[16]!==e.userId?(T=[`learning-course-reminder`,e.accountId,e.userId,e.courseId,e.loadId],t[13]=e.accountId,t[14]=e.courseId,t[15]=e.loadId,t[16]=e.userId,t[17]=T):T=t[17];let E;t[18]!==d||t[19]!==e.accountId||t[20]!==e.courseId||t[21]!==e.userId?(E=t=>{let{signal:n}=t;return _e(e.courseId,{accountId:e.accountId,userId:e.userId},()=>{if(!d())throw Error(`Reminder unavailable`)},n)},t[18]=d,t[19]=e.accountId,t[20]=e.courseId,t[21]=e.userId,t[22]=E):E=t[22];let D;t[23]!==T||t[24]!==E?(D={queryKey:T,queryFn:E,staleTime:0,gcTime:0,retry:!1,refetchOnWindowFocus:!1,refetchOnReconnect:!1},t[23]=T,t[24]=E,t[25]=D):D=t[25];let{data:k,isPending:j,isError:te,refetch:M,dataUpdatedAt:N}=ne(D);if(!m)return null;let P;t[26]!==p||t[27]!==d||t[28]!==k?.reminder?.is_enabled||t[29]!==e?(P=t=>{t||(d()&&e.track(`dismissed`,{wasEnabled:k?.reminder?.is_enabled}),p())},t[26]=p,t[27]=d,t[28]=k?.reminder?.is_enabled,t[29]=e,t[30]=P):P=t[30];let F=k?.course_metadata,I;t[31]!==j||t[32]!==F?(I=(0,Q.jsx)(Ce,{loading:j,metadata:F}),t[31]=j,t[32]=F,t[33]=I):I=t[33];let L=te?null:k?.reminder,R;t[34]===M?R=t[35]:(R=()=>void M(),t[34]=M,t[35]=R);let z;t[36]!==p||t[37]!==d||t[38]!==N||t[39]!==j||t[40]!==e.accountId||t[41]!==e.courseId||t[42]!==e.onSaved||t[43]!==e.track||t[44]!==e.userId||t[45]!==L||t[46]!==R?(z=(0,Q.jsx)(ee,{spacing:`large`,children:(0,Q.jsx)(we,{reminder:L,loading:j,courseId:e.courseId,accountId:e.accountId,userId:e.userId,track:e.track,current:d,onClose:p,onSaved:e.onSaved,reload:R},N)}),t[36]=p,t[37]=d,t[38]=N,t[39]=j,t[40]=e.accountId,t[41]=e.courseId,t[42]=e.onSaved,t[43]=e.track,t[44]=e.userId,t[45]=L,t[46]=R,t[47]=z):z=t[47];let B;t[48]!==j||t[49]!==I||t[50]!==z?(B=(0,Q.jsxs)(w,{size:`viewport`,className:`min-h-92`,"aria-busy":j,children:[I,z]}),t[48]=j,t[49]=I,t[50]=z,t[51]=B):B=t[51];let V;return t[52]!==B||t[53]!==P?(V=(0,Q.jsx)(_,{open:!0,size:`responsiveSheet`,variant:`form`,contentOverflow:`visible`,widthHint:440,onOpenChange:P,children:B}),t[52]=B,t[53]=P,t[54]=V):V=t[54],V}function Ce(e){let t=(0,X.c)(9),{metadata:n,loading:r}=e,i=r!==void 0&&r,a;t[0]===i?a=t[1]:(a=i&&(0,Q.jsx)(`div`,{className:`mb-1 flex h-5 items-center`,"aria-hidden":!0,children:(0,Q.jsx)(C,{className:`w-48`,animate:!1})}),t[0]=i,t[1]=a);let o;t[2]!==i||t[3]!==n?(o=!i&&n?.title&&(0,Q.jsxs)(`div`,{className:`mb-1 flex items-center gap-1.5 text-sm font-normal text-secondary`,children:[(0,Q.jsx)(be,{iconUrlOrEmoji:n.icon_url_or_emoji}),(0,Q.jsx)(`span`,{children:n.title})]}),t[2]=i,t[3]=n,t[4]=o):o=t[4];let s;t[5]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,Q.jsx)(v,{children:(0,Q.jsx)(k,{id:`chatgpt.learning_course.reminder.editor.title`,defaultMessage:`Lesson reminders`,description:`Title of the dialog for scheduling reminders for one learning course.`})}),t[5]=s):s=t[5];let c;return t[6]!==a||t[7]!==o?(c=(0,Q.jsx)(g,{title:(0,Q.jsxs)(Q.Fragment,{children:[a,o,s]})}),t[6]=a,t[7]=o,t[8]=c):c=t[8],c}function we(e){let t=(0,X.c)(40),{reminder:n,loading:a,courseId:o,accountId:s,userId:c,current:l,track:u,onSaved:f,onClose:m,reload:h}=e,g=te(),ee=i(),_=(0,Z.useRef)(!1),v=(0,Z.useRef)(null),y;if(t[0]!==g.locale){let e=new Intl.Locale(g.locale);y=e.getWeekInfo?.().firstDay??e.weekInfo?.firstDay??1,t[0]=g.locale,t[1]=y}else y=t[1];let b=y,x,S,C;if(t[2]!==b||t[3]!==g){let e=[...U.slice(b-1),...U.slice(0,b-1)],n;t[7]===g?n=t[8]:(n=(0,Te.default)(J,e=>g.formatMessage(e)),t[7]=g,t[8]=n),x=n,S=x,C=e.map(e=>{let t=new Date(Date.UTC(2024,0,1+U.indexOf(e),12));return{value:e,short:g.formatDate(t,{weekday:`short`,timeZone:`UTC`}),full:g.formatDate(t,{weekday:`long`,timeZone:`UTC`})}}),t[2]=b,t[3]=g,t[4]=x,t[5]=S,t[6]=C}else x=t[4],S=t[5],C=t[6];let w;t[9]===Symbol.for(`react.memo_cache_sentinel`)?(w={kind:`host`},t[9]=w):w=t[9];let T;t[10]!==a||t[11]!==n?(T=n?{state:`ready`,enabled:n.is_enabled,localTime:n.local_time??null,weekdays:U.filter(e=>n.weekdays.includes(e))}:{state:a?`loading`:`unavailable`},t[10]=a,t[11]=n,t[12]=T):T=t[12];let E;t[13]!==S||t[14]!==C||t[15]!==T?(E={labels:S,days:C,picker:w,settings:T},t[13]=S,t[14]=C,t[15]=T,t[16]=E):E=t[16];let D=E,O;if(t[17]!==s||t[18]!==o||t[19]!==l||t[20]!==m||t[21]!==f||t[22]!==h||t[23]!==n||t[24]!==u||t[25]!==c){O=async function(t){let r=Ee.safeParse(t);if(!r.success||!l()||_.current||!ce())return`invalid`;let i=r.data;if(i.type===`reload`)return h(),`done`;if(!n)return`invalid`;let a;if(i.type===`retry`){if(!v.current)return`invalid`;a=v.current}else if(i.type===`pause`)a={is_enabled:!1};else{let e=Intl.DateTimeFormat().resolvedOptions().timeZone;if(!e)return`invalid`;a={is_enabled:!0,weekdays:U.filter(e=>i.weekdays.includes(e)),local_time:i.localTime,device_timezone:e}}return _.current=!0,e(a).finally(()=>{_.current=!1})};async function e(e){let t={operationId:crypto.randomUUID(),wasEnabled:n?.is_enabled};u(`attempted`,t);try{let n=await r.safePut(`/learning/courses/{course_id}/reminder`,{parameters:{path:{course_id:o}},requestBody:e,expectedIdentity:{accountId:s,userId:c},assertRequestCurrent:()=>{if(!l())throw Error(`Reminder unavailable`)},additionalHeaders:{"x-openai-use-sheep":`1`},expectedErrorStatuses:[404,422,503],retry:`never`});return l()&&(u(`result`,{...t,result:H.saved,settingsRevision:String(n.revision)}),f(n),m()),`done`}catch(n){let r=n;if(!l())return`done`;if(r instanceof d){if(r.status===404)return u(`result`,{...t,result:H.unavailable}),m(),`done`;if(r.status===422)return u(`result`,{...t,result:H.invalid}),v.current=null,`invalid`}return u(`result`,{...t,result:H.unconfirmed}),v.current=e,`retry`}}t[17]=s,t[18]=o,t[19]=l,t[20]=m,t[21]=f,t[22]=h,t[23]=n,t[24]=u,t[25]=c,t[26]=O}else O=t[26];let k;t[27]===O?k=t[28]:(k={LearningCourseReminderHost:{dispatch:O}},t[27]=O,t[28]=k);let A=ee?`dark`:`light`,j;t[29]!==x.reload||t[30]!==h?(j=(0,Q.jsx)(p,{onClick:h,children:x.reload}),t[29]=x.reload,t[30]=h,t[31]=j):j=t[31];let M;t[32]!==x.unavailable||t[33]!==j?(M=(0,Q.jsxs)(`div`,{role:`alert`,children:[x.unavailable,` `,j]}),t[32]=x.unavailable,t[33]=j,t[34]=M):M=t[34];let N;return t[35]!==D||t[36]!==M||t[37]!==k||t[38]!==A?(N=(0,Q.jsx)(de,{dil:K.code,components:De,appData:D,globals:k,theme:A,tooltipComponent:fe,errorFallback:M}),t[35]=D,t[36]=M,t[37]=k,t[38]=A,t[39]=N):N=t[39],N}var X,Te,Z,Q,Ee,De;function $(){return($=e((()=>{X=re(),le(),pe(),W(),q(),L(),Te=t(j(),1),N(),Z=V(),P(),I(),x(),oe(),T(),ue(),m(),y(),h(),E(),o(),u(),f(),s(),l(),ve(),ye(),ge(),Y(),he(),Q=M(),Ee=ie(`type`,[z({type:D(`save`),localTime:B().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/),weekdays:R(F(U)).min(1).max(7).refine(e=>new Set(e).size===e.length)}),z({type:D(`pause`)}),z({type:D(`retry`)}),z({type:D(`reload`)})]),De={"learning-course-reminder-time-picker":xe}})))()}$();export{Se as ReminderDialog};
//# sourceMappingURL=reminder-dialog-7f9a8b934019.js.map