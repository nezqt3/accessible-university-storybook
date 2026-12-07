import{t as e}from"./useTranslation-BTiw689G.js";import{A as t,n,t as r,x as i}from"./iframe-BxSU484y.js";import{O as a,R as o}from"./scheduleStorage-S5lnmPeV.js";import{r as s}from"./Schedule-ZdJy3SJg.js";import{n as c}from"./format-tVWTuvEy.js";import{t as l}from"./check-9qqmsx0J.js";import{t as u}from"./chevron-right-BH16JuCG.js";import{n as d,r as f,t as p}from"./lessonWebinarLinks-sAL83unc.js";import{n as m,r as h}from"./motion-CRZH9WoR.js";import{t as g}from"./Badge-6N48O7sT.js";import{n as _,t as v}from"./use-reduced-motion-tcG2nsSf.js";import{t as y}from"./ModalOverlay-DoS1BRkM.js";import{t as b}from"./AnimatePresence-C2my5YzU.js";import{t as x}from"./BlurTransition-CdTvLWV0.js";import{n as S,t as C}from"./Typography-DqxFua_6.js";import{t as w}from"./ModalHeader-Dnjz6SBc.js";import{t as T}from"./useApiText-BgEdxYcQ.js";import{t as E}from"./ApiText-ClKXmiGz.js";import{n as D}from"./lessonTime-BCdjbhVE.js";import{n as O,t as k}from"./lessonLecturers-BNB7svez.js";import{t as A}from"./normalize-_-r47R9x.js";import{n as j,t as M}from"./AuditoriumMapLink-RxjRvraj.js";import{t as N}from"./TeacherContact-BE_YTRWq.js";var P=r();function F({name:t,email:n,canOpenSchedule:r,isOpeningSchedule:i,onOpenSchedule:a}){let{t:o,i18n:s}=e(`schedule`),l=s?.resolvedLanguage??s?.language;return(0,P.jsxs)(`div`,{className:`lesson-sheet__teacher-row${r?` lesson-sheet__teacher-row--linked`:``}`,children:[(0,P.jsx)(`span`,{className:`lesson-sheet__teacher-identity`,children:(0,P.jsx)(N,{name:t,email:n,wrapText:!0,className:`lesson-sheet__teacher-contact`})}),r?(0,P.jsx)(`button`,{type:`button`,className:`lesson-sheet__teacher-navigation`,"aria-label":o(`lesson.openTeacherAria`,{name:c(t,l)}),"aria-busy":i||void 0,disabled:i,onClick:a,children:(0,P.jsx)(u,{"aria-hidden":`true`})}):null]})}F.__docgenInfo={description:``,methods:[],displayName:`LessonTeacherRow`,props:{name:{required:!0,tsType:{name:`string`},description:``},email:{required:!0,tsType:{name:`string`},description:``},canOpenSchedule:{required:!0,tsType:{name:`boolean`},description:``},isOpeningSchedule:{required:!0,tsType:{name:`boolean`},description:``},onOpenSchedule:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}};function I({variant:t,animateOnMount:n,commonGroup:r,commonLocation:i,hasCommonLinks:a,isCommonCancelled:o,canOpenTeacherSchedule:s,isOpeningSchedule:c,onOpenTeacherSchedule:l}){let{t:u}=e(`schedule`);return(0,P.jsx)(`div`,{className:`lesson-sheet__variant-transition`,children:(0,P.jsx)(b,{initial:!1,mode:`wait`,children:t?(0,P.jsx)(_.div,{className:`lesson-sheet__variant-transition-content`,initial:!1,animate:{opacity:1},exit:{opacity:0},transition:m.Fast,children:(0,P.jsx)(R,{variant:t,animateOnMount:n,commonGroup:r,commonLocation:i,hasCommonLinks:a,isCommonCancelled:o,canOpenTeacherSchedule:s,isOpeningSchedule:c,onOpenTeacherSchedule:l})},`selected-variant`):(0,P.jsx)(_.div,{initial:!1,animate:{opacity:1,filter:`blur(0px)`},exit:{opacity:0,filter:`blur(${h.Subtle})`},transition:m.Fast,children:(0,P.jsx)(S,{className:`lesson-sheet__selection-hint`,size:`sm`,tone:`muted`,children:u(`lesson.variantSelectionPrompt`)})},`selection-hint`)})})}function L({location:t,group:n,links:r}){let{t:i}=e(`schedule`);return!t&&!n&&r.length===0?null:(0,P.jsxs)(`div`,{className:`lesson-sheet__common-details`,children:[t?(0,P.jsx)(B,{location:t}):null,n?(0,P.jsx)(V,{label:i(`lesson.group`),value:n}):null,r.length>0?(0,P.jsx)(f,{links:r}):null]})}function R({variant:t,animateOnMount:n,commonGroup:r,commonLocation:i,hasCommonLinks:a,isCommonCancelled:o,canOpenTeacherSchedule:s,isOpeningSchedule:c,onOpenTeacherSchedule:l}){let{t:u}=e(`schedule`),d=!!(t.group&&!r),p=t.location?`${t.location.auditorium}\u0000${t.location.building}`:null,m=t.links.length?t.links.map(e=>e.href).join(`\0`):null;return(0,P.jsxs)(`div`,{className:`lesson-sheet__selected-details`,children:[(0,P.jsx)(z,{slot:`cancellation`,contentKey:t.isCancelled&&!o?`cancelled`:null,animateOnMount:n,children:(0,P.jsx)(g,{tone:`error`,children:u(`lesson.variantCancelled`)})}),(0,P.jsx)(z,{slot:`teacher`,contentKey:`teacher:${t.lecturerFullName}:${t.lecturerEmail}`,animateOnMount:n,children:(0,P.jsxs)(`section`,{className:`lesson-sheet__detail-section`,children:[(0,P.jsx)(S,{as:`span`,size:`caption`,tone:`muted`,children:u(`lesson.teacher`)}),(0,P.jsx)(F,{name:t.lecturerFullName,email:t.lecturerEmail,canOpenSchedule:s,isOpeningSchedule:c,onOpenSchedule:l})]})}),(0,P.jsx)(z,{slot:`location`,contentKey:i?null:p??`missing-location`,animateOnMount:n,children:t.location?(0,P.jsx)(B,{location:t.location}):(0,P.jsx)(V,{label:u(`lesson.rooms`),value:u(`common.notSpecified`)})}),(0,P.jsx)(z,{slot:`group`,contentKey:d?`group:${t.group}`:null,animateOnMount:n,children:(0,P.jsx)(V,{label:u(`lesson.group`),value:t.group})}),(0,P.jsx)(z,{slot:`links`,contentKey:a?null:m,animateOnMount:n,children:(0,P.jsx)(f,{links:t.links})})]})}function z({slot:e,contentKey:t,animateOnMount:n,children:r}){let i=!!v(),a=i?{opacity:0,filter:`blur(0px)`}:{opacity:.18,filter:`blur(${h.Content})`},o=i?m.Reduced:m.Fast;return(0,P.jsx)(b,{initial:n,children:t===null?null:(0,P.jsx)(_.div,{className:`lesson-sheet__animated-detail`,"data-lesson-detail-slot":e,initial:a,animate:{opacity:1,filter:`blur(0px)`,transition:o},exit:{...a,transition:o},children:(0,P.jsx)(x,{as:`div`,contentKey:t,animateOnMount:!1,children:r})},`visible`)})}function B({location:t}){let{t:n}=e(`schedule`),r=j(t.auditorium,t.building);return(0,P.jsxs)(`section`,{className:`lesson-sheet__detail-section`,children:[(0,P.jsx)(S,{as:`span`,size:`caption`,tone:`muted`,children:n(`lesson.location`)}),t.auditorium&&r?(0,P.jsx)(M,{room:t.auditorium,className:`lesson-sheet__room`,children:t.auditorium}):t.auditorium?(0,P.jsx)(S,{className:`lesson-sheet__room`,children:t.auditorium}):(0,P.jsx)(S,{className:`lesson-sheet__room`,children:n(`common.notSpecified`)}),t.building?(0,P.jsx)(S,{size:`sm`,tone:`soft`,className:`lesson-sheet__building`,children:(0,P.jsx)(E,{children:t.building})}):null]})}function V({label:e,value:t}){return(0,P.jsxs)(`section`,{className:`lesson-sheet__detail-section`,children:[(0,P.jsx)(S,{as:`span`,size:`caption`,tone:`muted`,children:e}),(0,P.jsx)(S,{className:`lesson-sheet__detail-value`,children:t})]})}I.__docgenInfo={description:``,methods:[],displayName:`LessonVariantDetailsTransition`,props:{variant:{required:!0,tsType:{name:`union`,raw:`LessonDetailsVariant | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  lecturer: string;
  lecturerFullName: string;
  lecturerEmail: string;
  group: string;
  location: LessonDetailsLocation | null;
  isCancelled: boolean;
  kind: string;
  lessonId: string;
  links: LessonWebinarLink[];
  selectorMeta: string;
  source: GroupedLessonVariant;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`lecturer`,value:{name:`string`,required:!0}},{key:`lecturerFullName`,value:{name:`string`,required:!0}},{key:`lecturerEmail`,value:{name:`string`,required:!0}},{key:`group`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`union`,raw:`LessonDetailsLocation | null`,elements:[{name:`signature`,type:`object`,raw:`{
  auditorium: string;
  building: string;
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!0}},{key:`isCancelled`,value:{name:`boolean`,required:!0}},{key:`kind`,value:{name:`string`,required:!0}},{key:`lessonId`,value:{name:`string`,required:!0}},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  href: string;
  label: string;
}`,signature:{properties:[{key:`href`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}}]}}],raw:`LessonWebinarLink[]`,required:!0}},{key:`selectorMeta`,value:{name:`string`,required:!0}},{key:`source`,value:{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`,required:!0}}]}},{name:`null`}]},description:``},animateOnMount:{required:!0,tsType:{name:`boolean`},description:``},commonGroup:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},commonLocation:{required:!0,tsType:{name:`union`,raw:`LessonDetailsLocation | null`,elements:[{name:`signature`,type:`object`,raw:`{
  auditorium: string;
  building: string;
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}]},description:``},hasCommonLinks:{required:!0,tsType:{name:`boolean`},description:``},isCommonCancelled:{required:!0,tsType:{name:`boolean`},description:``},canOpenTeacherSchedule:{required:!0,tsType:{name:`boolean`},description:``},isOpeningSchedule:{required:!0,tsType:{name:`boolean`},description:``},onOpenTeacherSchedule:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}},L.__docgenInfo={description:``,methods:[],displayName:`CommonLessonDetails`,props:{location:{required:!0,tsType:{name:`union`,raw:`LessonDetailsLocation | null`,elements:[{name:`signature`,type:`object`,raw:`{
  auditorium: string;
  building: string;
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}]},description:``},group:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},links:{required:!0,tsType:{name:`Array`,raw:`LessonDetailsViewModel["commonLinks"]`},description:``}}};function H({variants:t,activeVariantId:n,onSelect:r}){let{t:i,i18n:a}=e(`schedule`),o=a?.resolvedLanguage??a?.language,s=!!v();return(0,P.jsxs)(`section`,{className:`lesson-variant-selector`,"aria-labelledby":`lesson-variant-selector-title`,children:[(0,P.jsx)(C,{id:`lesson-variant-selector-title`,level:3,size:`sm`,children:i(`lesson.variantTitle`)}),(0,P.jsx)(`div`,{className:`lesson-variant-selector__list`,children:t.map(e=>{let t=e.id===n;return(0,P.jsxs)(`button`,{type:`button`,className:`lesson-variant-selector__row ${t?`lesson-variant-selector__row--active`:``}`,"aria-pressed":t,onClick:()=>r(e),children:[(0,P.jsx)(`span`,{className:`lesson-variant-selector__check`,"aria-hidden":`true`,children:(0,P.jsx)(b,{initial:!1,children:t?(0,P.jsx)(_.span,{className:`lesson-variant-selector__check-icon`,initial:s?{opacity:0}:{opacity:0,filter:`blur(${h.Subtle})`},animate:{opacity:1,filter:`blur(0px)`},exit:s?{opacity:0}:{opacity:0,filter:`blur(${h.Subtle})`},transition:s?m.Reduced:m.Standard,children:(0,P.jsx)(l,{})},`selected`):null})}),(0,P.jsx)(`span`,{className:`lesson-variant-selector__lecturer`,children:(0,P.jsx)(`bdi`,{children:c(e.lecturer,o)})}),e.selectorMeta?(0,P.jsx)(`span`,{className:`lesson-variant-selector__meta`,title:e.selectorMeta,children:e.selectorMeta}):null,e.isCancelled?(0,P.jsx)(`span`,{className:`lesson-variant-selector__cancelled`,children:i(`lesson.cancelled`)}):null]},e.id)})})]})}H.__docgenInfo={description:``,methods:[],displayName:`LessonVariantSelector`,props:{variants:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  lecturer: string;
  lecturerFullName: string;
  lecturerEmail: string;
  group: string;
  location: LessonDetailsLocation | null;
  isCancelled: boolean;
  kind: string;
  lessonId: string;
  links: LessonWebinarLink[];
  selectorMeta: string;
  source: GroupedLessonVariant;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`lecturer`,value:{name:`string`,required:!0}},{key:`lecturerFullName`,value:{name:`string`,required:!0}},{key:`lecturerEmail`,value:{name:`string`,required:!0}},{key:`group`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`union`,raw:`LessonDetailsLocation | null`,elements:[{name:`signature`,type:`object`,raw:`{
  auditorium: string;
  building: string;
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!0}},{key:`isCancelled`,value:{name:`boolean`,required:!0}},{key:`kind`,value:{name:`string`,required:!0}},{key:`lessonId`,value:{name:`string`,required:!0}},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  href: string;
  label: string;
}`,signature:{properties:[{key:`href`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}}]}}],raw:`LessonWebinarLink[]`,required:!0}},{key:`selectorMeta`,value:{name:`string`,required:!0}},{key:`source`,value:{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`,required:!0}}]}}],raw:`LessonDetailsVariant[]`},description:``},activeVariantId:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},onSelect:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(variant: LessonDetailsVariant) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  id: string;
  lecturer: string;
  lecturerFullName: string;
  lecturerEmail: string;
  group: string;
  location: LessonDetailsLocation | null;
  isCancelled: boolean;
  kind: string;
  lessonId: string;
  links: LessonWebinarLink[];
  selectorMeta: string;
  source: GroupedLessonVariant;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`lecturer`,value:{name:`string`,required:!0}},{key:`lecturerFullName`,value:{name:`string`,required:!0}},{key:`lecturerEmail`,value:{name:`string`,required:!0}},{key:`group`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`union`,raw:`LessonDetailsLocation | null`,elements:[{name:`signature`,type:`object`,raw:`{
  auditorium: string;
  building: string;
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}],required:!0}},{key:`isCancelled`,value:{name:`boolean`,required:!0}},{key:`kind`,value:{name:`string`,required:!0}},{key:`lessonId`,value:{name:`string`,required:!0}},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  href: string;
  label: string;
}`,signature:{properties:[{key:`href`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}}]}}],raw:`LessonWebinarLink[]`,required:!0}},{key:`selectorMeta`,value:{name:`string`,required:!0}},{key:`source`,value:{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`,required:!0}}]}},name:`variant`}],return:{name:`void`}}},description:``}}};function U(e){return String(e??``).trim()}function W(e){return{lesson_id:e.lesson_ids[0]??``,lecturer:e.lecturer,lecturer_full_name:e.lecturer_full_name,lecturerFullName:e.lecturerFullName,lecturer_email:e.lecturer_email,group:e.group,auditorium:e.auditorium,building:e.building,url1:e.url1,url2:e.url2,is_cancelled:e.is_cancelled,kind_of_work:e.kind_of_work[0],lesson_num:e.lesson_num}}function G(e){return[e.lecturer,e.lecturer_email,e.group,e.auditorium,e.building,e.kind_of_work,e.lesson_num,e.url1,e.url2,e.is_cancelled?`cancelled`:`active`].map(e=>U(String(e??``)).toLowerCase()).join(`|`)}function K(e){return U(e.lesson_id)||`legacy:${G(e)}`}function q(e){let t=U(e.auditorium),n=U(e.building);return t||n?{auditorium:t,building:n}:null}function J(e){return e.length===0||!e[0]||e.some(t=>t!==e[0])?null:e[0]}function Y(e){return J(e.map(e=>e.location?`${e.location.auditorium}\u0000${e.location.building}`:``))?e[0].location:null}function X(e){return J(e.map(e=>e.links.map(e=>e.href).join(`\0`)))?e[0].links:[]}function Z(e){let t=new Set(e.map(e=>e.location?.auditorium).filter(Boolean)),n=new Set(e.map(e=>e.group).filter(Boolean)),r=new Set(e.map(e=>e.kind).filter(Boolean));return e.map(e=>{let i=t.size>1&&e.location?.auditorium?e.location.auditorium:n.size>1&&e.group?e.group:r.size>1&&e.kind?e.kind:``;return{...e,selectorMeta:i}})}function ee(e,t=`ru`){let r=Z((e.variants.length>0?e.variants:[W(e)]).map(r=>{let i=k(r.lecturer,e.source)||n.t(`schedule:lesson.teacherNotSpecified`,{lng:t});return{id:K(r),lecturer:i,lecturerFullName:O(r)||i,lecturerEmail:U(r.lecturer_email).replace(/^<(.+)>$/u,`$1`),group:U(r.group),location:q(r),isCancelled:!!r.is_cancelled,kind:A(r.kind_of_work,t),lessonId:U(r.lesson_id),links:p(r),selectorMeta:``,source:r}}));return{commonGroup:J(r.map(e=>e.group)),commonLinks:X(r),commonLocation:Y(r),isCancelled:r.every(e=>e.isCancelled),variants:r}}function te(e,t){return e.length===1?e[0].id:t&&e.some(e=>e.id===t)?t:null}var Q=t();function $({isOpen:t,onClose:n,lesson:r,scheduleType:c,studyPlace:l,scheduleGroupName:u,selectedVariantId:f,onSelectVariant:p,onOpenRelatedSchedule:m}){let{t:h,i18n:_}=e(`schedule`),v=i(_.resolvedLanguage??_.language),x=(0,Q.useMemo)(()=>ee(r,v),[r,v]),S=T(d({...r,scheduleGroupName:u,studyPlace:l})),C=(0,Q.useMemo)(()=>te(x.variants,f),[x.variants,f]),[E,O]=(0,Q.useState)(C),[k,j]=(0,Q.useState)(!1);(0,Q.useEffect)(()=>{O(C),j(!1)},[C,r]);let M=x.variants.find(e=>e.id===E)??null,N=Array.from(new Set(r.kind_of_work.map(e=>A(e,v)).filter(Boolean))),F=o(r.date),R=[N.join(`, `),D(r,l)].filter(Boolean).join(` · `),z=F?`${a(F)}, ${r.day_of_week}`:r.day_of_week,B=e=>{e.id!==E&&(O(e.id),e.lessonId&&p?.(r,e.lessonId))},V=async()=>{if(!(!M||!m||k)){j(!0);try{await m(r,M.source)&&n()}finally{j(!1)}}},U=[M?.source.lecturer,M?.source.lecturer_full_name,M?.source.lecturerFullName].some(e=>!!e?.trim()),W=c!==s.PERSON&&!!m&&U;return(0,P.jsx)(b,{children:t&&(0,P.jsx)(y,{onClose:n,className:`lesson-info-wrapper lesson-sheet`,size:`content`,ariaLabelledBy:`lesson-sheet-title`,ariaDescribedBy:`lesson-sheet-summary`,children:(0,P.jsxs)(`div`,{className:`lesson-sheet__content`,children:[(0,P.jsx)(w,{titleId:`lesson-sheet-title`,descriptionId:`lesson-sheet-summary`,title:S,description:(0,P.jsxs)(`span`,{className:`lesson-sheet__summary`,children:[(0,P.jsx)(`span`,{children:R}),(0,P.jsx)(`span`,{children:z})]}),onClose:n}),x.isCancelled?(0,P.jsx)(g,{tone:`error`,className:`lesson-sheet__cancelled-badge`,children:h(`lesson.cancelled`)}):null,(0,P.jsx)(L,{location:x.commonLocation,group:c===`group`?null:x.commonGroup,links:x.commonLinks}),x.variants.length>1?(0,P.jsx)(H,{variants:x.variants,activeVariantId:E,onSelect:B}):null,(0,P.jsx)(I,{variant:M,animateOnMount:x.variants.length>1,commonGroup:x.commonGroup,commonLocation:x.commonLocation,hasCommonLinks:x.commonLinks.length>0,isCommonCancelled:x.isCancelled,canOpenTeacherSchedule:W,isOpeningSchedule:k,onOpenTeacherSchedule:()=>void V()})]})})})}$.__docgenInfo={description:``,methods:[],displayName:`InformationAboutLesson`,props:{onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},isOpen:{required:!0,tsType:{name:`boolean`},description:``},lesson:{required:!0,tsType:{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,elements:[{name:`Omit`,elements:[{name:`Lesson`},{name:`union`,raw:`"kind_of_work" | "lesson_id"`,elements:[{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_id"`}]}],raw:`Omit<Lesson, "kind_of_work" | "lesson_id">`},{name:`signature`,type:`object`,raw:`{
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,signature:{properties:[{key:`source`,value:{name:`literal`,value:`"xlsx"`,required:!1}},{key:`lesson_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`kind_of_work`,value:{name:`Array`,elements:[{name:`TypesOfPair`}],raw:`TypesOfPair[]`,required:!0}},{key:`variants`,value:{name:`Array`,elements:[{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},description:``},scheduleType:{required:!1,tsType:{name:`RuzType`},description:``},studyPlace:{required:!1,tsType:{name:`union`,raw:`"fin" | "kip" | "lyceum" | "mfk" | string`,elements:[{name:`literal`,value:`"fin"`},{name:`literal`,value:`"kip"`},{name:`literal`,value:`"lyceum"`},{name:`literal`,value:`"mfk"`},{name:`string`}]},description:``},scheduleGroupName:{required:!1,tsType:{name:`string`},description:``},selectedVariantId:{required:!1,tsType:{name:`string`},description:``},onSelectVariant:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(lesson: GroupedLesson, variantId: string) => void`,signature:{arguments:[{type:{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,elements:[{name:`Omit`,elements:[{name:`Lesson`},{name:`union`,raw:`"kind_of_work" | "lesson_id"`,elements:[{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_id"`}]}],raw:`Omit<Lesson, "kind_of_work" | "lesson_id">`},{name:`signature`,type:`object`,raw:`{
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,signature:{properties:[{key:`source`,value:{name:`literal`,value:`"xlsx"`,required:!1}},{key:`lesson_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`kind_of_work`,value:{name:`Array`,elements:[{name:`TypesOfPair`}],raw:`TypesOfPair[]`,required:!0}},{key:`variants`,value:{name:`Array`,elements:[{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},name:`lesson`},{type:{name:`string`},name:`variantId`}],return:{name:`void`}}},description:``},onOpenRelatedSchedule:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(
  lesson: GroupedLesson,
  variant: GroupedLesson["variants"][number]
) => Promise<boolean> | boolean`,signature:{arguments:[{type:{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,elements:[{name:`Omit`,elements:[{name:`Lesson`},{name:`union`,raw:`"kind_of_work" | "lesson_id"`,elements:[{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_id"`}]}],raw:`Omit<Lesson, "kind_of_work" | "lesson_id">`},{name:`signature`,type:`object`,raw:`{
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,signature:{properties:[{key:`source`,value:{name:`literal`,value:`"xlsx"`,required:!1}},{key:`lesson_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`kind_of_work`,value:{name:`Array`,elements:[{name:`TypesOfPair`}],raw:`TypesOfPair[]`,required:!0}},{key:`variants`,value:{name:`Array`,elements:[{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},name:`lesson`},{type:{name:`intersection["variants"][number]`,raw:`GroupedLesson["variants"][number]`},name:`variant`}],return:{name:`union`,raw:`Promise<boolean> | boolean`,elements:[{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`},{name:`boolean`}]}}},description:``}}};export{$ as t};