import{t as e}from"./useTranslation-BdbtYATB.js";import{A as t,n,t as r,x as i}from"./iframe-DGXSTw3c.js";import{O as a,R as o}from"./scheduleStorage--O066ijX.js";import{r as s}from"./Schedule-DWc8A68-.js";import{t as c}from"./check-BbJZ1hIF.js";import{t as l}from"./chevron-right-BkAKfXeY.js";import{n as u,r as d,t as f}from"./lessonWebinarLinks-CwWdClNY.js";import{n as p,r as m}from"./motion-CUAkxiV4.js";import{t as h}from"./Badge-CNF_0JVC.js";import{n as g,t as _}from"./use-reduced-motion-BBG1cr80.js";import{t as v}from"./ModalOverlay-9-3JlopZ.js";import{t as y}from"./AnimatePresence-BrjLoIX5.js";import{t as b}from"./BlurTransition-Cmn-b6iG.js";import{n as x,t as S}from"./Typography-BdWaJd9-.js";import{t as C}from"./ModalHeader-Dnmd3OkU.js";import{n as w}from"./lessonTime-D1H0hmur.js";import{n as T,t as E}from"./lessonLecturers-DSoz2dmV.js";import{t as D}from"./normalize-CFnfbnQS.js";import{n as O,t as k}from"./AuditoriumMapLink-FlhQg-0v.js";import{t as A}from"./TeacherContact-8B8oDwFr.js";var j=r();function M({name:t,email:n,canOpenSchedule:r,isOpeningSchedule:i,onOpenSchedule:a}){let{t:o}=e(`schedule`);return(0,j.jsxs)(`div`,{className:`lesson-sheet__teacher-row${r?` lesson-sheet__teacher-row--linked`:``}`,children:[(0,j.jsx)(`span`,{className:`lesson-sheet__teacher-identity`,children:(0,j.jsx)(A,{name:t,email:n,wrapText:!0,className:`lesson-sheet__teacher-contact`})}),r?(0,j.jsx)(`button`,{type:`button`,className:`lesson-sheet__teacher-navigation`,"aria-label":o(`lesson.openTeacherAria`,{name:t}),"aria-busy":i||void 0,disabled:i,onClick:a,children:(0,j.jsx)(l,{"aria-hidden":`true`})}):null]})}M.__docgenInfo={description:``,methods:[],displayName:`LessonTeacherRow`,props:{name:{required:!0,tsType:{name:`string`},description:``},email:{required:!0,tsType:{name:`string`},description:``},canOpenSchedule:{required:!0,tsType:{name:`boolean`},description:``},isOpeningSchedule:{required:!0,tsType:{name:`boolean`},description:``},onOpenSchedule:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}};function N({variant:t,animateOnMount:n,commonGroup:r,commonLocation:i,hasCommonLinks:a,isCommonCancelled:o,canOpenTeacherSchedule:s,isOpeningSchedule:c,onOpenTeacherSchedule:l}){let{t:u}=e(`schedule`);return(0,j.jsx)(`div`,{className:`lesson-sheet__variant-transition`,children:(0,j.jsx)(y,{initial:!1,mode:`wait`,children:t?(0,j.jsx)(g.div,{className:`lesson-sheet__variant-transition-content`,initial:!1,animate:{opacity:1},exit:{opacity:0},transition:p.Fast,children:(0,j.jsx)(F,{variant:t,animateOnMount:n,commonGroup:r,commonLocation:i,hasCommonLinks:a,isCommonCancelled:o,canOpenTeacherSchedule:s,isOpeningSchedule:c,onOpenTeacherSchedule:l})},`selected-variant`):(0,j.jsx)(g.div,{initial:!1,animate:{opacity:1,filter:`blur(0px)`},exit:{opacity:0,filter:`blur(${m.Subtle})`},transition:p.Fast,children:(0,j.jsx)(x,{className:`lesson-sheet__selection-hint`,size:`sm`,tone:`muted`,children:u(`lesson.variantSelectionPrompt`)})},`selection-hint`)})})}function P({location:t,group:n,links:r}){let{t:i}=e(`schedule`);return!t&&!n&&r.length===0?null:(0,j.jsxs)(`div`,{className:`lesson-sheet__common-details`,children:[t?(0,j.jsx)(L,{location:t}):null,n?(0,j.jsx)(R,{label:i(`lesson.group`),value:n}):null,r.length>0?(0,j.jsx)(d,{links:r}):null]})}function F({variant:t,animateOnMount:n,commonGroup:r,commonLocation:i,hasCommonLinks:a,isCommonCancelled:o,canOpenTeacherSchedule:s,isOpeningSchedule:c,onOpenTeacherSchedule:l}){let{t:u}=e(`schedule`),f=!!(t.group&&!r),p=t.location?`${t.location.auditorium}\u0000${t.location.building}`:null,m=t.links.length?t.links.map(e=>e.href).join(`\0`):null;return(0,j.jsxs)(`div`,{className:`lesson-sheet__selected-details`,children:[(0,j.jsx)(I,{slot:`cancellation`,contentKey:t.isCancelled&&!o?`cancelled`:null,animateOnMount:n,children:(0,j.jsx)(h,{tone:`error`,children:u(`lesson.variantCancelled`)})}),(0,j.jsx)(I,{slot:`teacher`,contentKey:`teacher:${t.lecturerFullName}:${t.lecturerEmail}`,animateOnMount:n,children:(0,j.jsxs)(`section`,{className:`lesson-sheet__detail-section`,children:[(0,j.jsx)(x,{as:`span`,size:`caption`,tone:`muted`,children:u(`lesson.teacher`)}),(0,j.jsx)(M,{name:t.lecturerFullName,email:t.lecturerEmail,canOpenSchedule:s,isOpeningSchedule:c,onOpenSchedule:l})]})}),(0,j.jsx)(I,{slot:`location`,contentKey:i?null:p??`missing-location`,animateOnMount:n,children:t.location?(0,j.jsx)(L,{location:t.location}):(0,j.jsx)(R,{label:u(`lesson.rooms`),value:u(`common.notSpecified`)})}),(0,j.jsx)(I,{slot:`group`,contentKey:f?`group:${t.group}`:null,animateOnMount:n,children:(0,j.jsx)(R,{label:u(`lesson.group`),value:t.group})}),(0,j.jsx)(I,{slot:`links`,contentKey:a?null:m,animateOnMount:n,children:(0,j.jsx)(d,{links:t.links})})]})}function I({slot:e,contentKey:t,animateOnMount:n,children:r}){let i=!!_(),a=i?{opacity:0,filter:`blur(0px)`}:{opacity:.18,filter:`blur(${m.Content})`},o=i?p.Reduced:p.Fast;return(0,j.jsx)(y,{initial:n,children:t===null?null:(0,j.jsx)(g.div,{className:`lesson-sheet__animated-detail`,"data-lesson-detail-slot":e,initial:a,animate:{opacity:1,filter:`blur(0px)`,transition:o},exit:{...a,transition:o},children:(0,j.jsx)(b,{as:`div`,contentKey:t,animateOnMount:!1,children:r})},`visible`)})}function L({location:t}){let{t:n}=e(`schedule`),r=O(t.auditorium,t.building);return(0,j.jsxs)(`section`,{className:`lesson-sheet__detail-section`,children:[(0,j.jsx)(x,{as:`span`,size:`caption`,tone:`muted`,children:n(`lesson.location`)}),t.auditorium&&r?(0,j.jsx)(k,{room:t.auditorium,className:`lesson-sheet__room`,children:t.auditorium}):t.auditorium?(0,j.jsx)(x,{className:`lesson-sheet__room`,children:t.auditorium}):(0,j.jsx)(x,{className:`lesson-sheet__room`,children:n(`common.notSpecified`)}),t.building?(0,j.jsx)(x,{size:`sm`,tone:`soft`,className:`lesson-sheet__building`,children:t.building}):null]})}function R({label:e,value:t}){return(0,j.jsxs)(`section`,{className:`lesson-sheet__detail-section`,children:[(0,j.jsx)(x,{as:`span`,size:`caption`,tone:`muted`,children:e}),(0,j.jsx)(x,{className:`lesson-sheet__detail-value`,children:t})]})}N.__docgenInfo={description:``,methods:[],displayName:`LessonVariantDetailsTransition`,props:{variant:{required:!0,tsType:{name:`union`,raw:`LessonDetailsVariant | null`,elements:[{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}]},description:``},hasCommonLinks:{required:!0,tsType:{name:`boolean`},description:``},isCommonCancelled:{required:!0,tsType:{name:`boolean`},description:``},canOpenTeacherSchedule:{required:!0,tsType:{name:`boolean`},description:``},isOpeningSchedule:{required:!0,tsType:{name:`boolean`},description:``},onOpenTeacherSchedule:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}},P.__docgenInfo={description:``,methods:[],displayName:`CommonLessonDetails`,props:{location:{required:!0,tsType:{name:`union`,raw:`LessonDetailsLocation | null`,elements:[{name:`signature`,type:`object`,raw:`{
  auditorium: string;
  building: string;
}`,signature:{properties:[{key:`auditorium`,value:{name:`string`,required:!0}},{key:`building`,value:{name:`string`,required:!0}}]}},{name:`null`}]},description:``},group:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},links:{required:!0,tsType:{name:`Array`,raw:`LessonDetailsViewModel["commonLinks"]`},description:``}}};function z({variants:t,activeVariantId:n,onSelect:r}){let{t:i}=e(`schedule`),a=!!_();return(0,j.jsxs)(`section`,{className:`lesson-variant-selector`,"aria-labelledby":`lesson-variant-selector-title`,children:[(0,j.jsx)(S,{id:`lesson-variant-selector-title`,level:3,size:`sm`,children:i(`lesson.variantTitle`)}),(0,j.jsx)(`div`,{className:`lesson-variant-selector__list`,children:t.map(e=>{let t=e.id===n;return(0,j.jsxs)(`button`,{type:`button`,className:`lesson-variant-selector__row ${t?`lesson-variant-selector__row--active`:``}`,"aria-pressed":t,onClick:()=>r(e),children:[(0,j.jsx)(`span`,{className:`lesson-variant-selector__check`,"aria-hidden":`true`,children:(0,j.jsx)(y,{initial:!1,children:t?(0,j.jsx)(g.span,{className:`lesson-variant-selector__check-icon`,initial:a?{opacity:0}:{opacity:0,filter:`blur(${m.Subtle})`},animate:{opacity:1,filter:`blur(0px)`},exit:a?{opacity:0}:{opacity:0,filter:`blur(${m.Subtle})`},transition:a?p.Reduced:p.Standard,children:(0,j.jsx)(c,{})},`selected`):null})}),(0,j.jsx)(`span`,{className:`lesson-variant-selector__lecturer`,children:(0,j.jsx)(`bdi`,{children:e.lecturer})}),e.selectorMeta?(0,j.jsx)(`span`,{className:`lesson-variant-selector__meta`,title:e.selectorMeta,children:e.selectorMeta}):null,e.isCancelled?(0,j.jsx)(`span`,{className:`lesson-variant-selector__cancelled`,children:i(`lesson.cancelled`)}):null]},e.id)})})]})}z.__docgenInfo={description:``,methods:[],displayName:`LessonVariantSelector`,props:{variants:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
>`,required:!0}}]}},name:`variant`}],return:{name:`void`}}},description:``}}};function B(e){return String(e??``).trim()}function V(e){return{lesson_id:e.lesson_ids[0]??``,lecturer:e.lecturer,lecturer_full_name:e.lecturer_full_name,lecturerFullName:e.lecturerFullName,lecturer_email:e.lecturer_email,group:e.group,auditorium:e.auditorium,building:e.building,url1:e.url1,url2:e.url2,is_cancelled:e.is_cancelled,kind_of_work:e.kind_of_work[0],lesson_num:e.lesson_num}}function H(e){return[e.lecturer,e.lecturer_email,e.group,e.auditorium,e.building,e.kind_of_work,e.lesson_num,e.url1,e.url2,e.is_cancelled?`cancelled`:`active`].map(e=>B(String(e??``)).toLowerCase()).join(`|`)}function U(e){return B(e.lesson_id)||`legacy:${H(e)}`}function W(e){let t=B(e.auditorium),n=B(e.building);return t||n?{auditorium:t,building:n}:null}function G(e){return e.length===0||!e[0]||e.some(t=>t!==e[0])?null:e[0]}function K(e){return G(e.map(e=>e.location?`${e.location.auditorium}\u0000${e.location.building}`:``))?e[0].location:null}function q(e){return G(e.map(e=>e.links.map(e=>e.href).join(`\0`)))?e[0].links:[]}function J(e){let t=new Set(e.map(e=>e.location?.auditorium).filter(Boolean)),n=new Set(e.map(e=>e.group).filter(Boolean)),r=new Set(e.map(e=>e.kind).filter(Boolean));return e.map(e=>{let i=t.size>1&&e.location?.auditorium?e.location.auditorium:n.size>1&&e.group?e.group:r.size>1&&e.kind?e.kind:``;return{...e,selectorMeta:i}})}function Y(e,t=`ru`){let r=J((e.variants.length>0?e.variants:[V(e)]).map(r=>{let i=E(r.lecturer,e.source)||n.t(`schedule:lesson.teacherNotSpecified`,{lng:t});return{id:U(r),lecturer:i,lecturerFullName:T(r)||i,lecturerEmail:B(r.lecturer_email).replace(/^<(.+)>$/u,`$1`),group:B(r.group),location:W(r),isCancelled:!!r.is_cancelled,kind:D(r.kind_of_work,t),lessonId:B(r.lesson_id),links:f(r),selectorMeta:``,source:r}}));return{commonGroup:G(r.map(e=>e.group)),commonLinks:q(r),commonLocation:K(r),isCancelled:r.every(e=>e.isCancelled),variants:r}}function X(e,t){return e.length===1?e[0].id:t&&e.some(e=>e.id===t)?t:null}var Z=t();function Q({isOpen:t,onClose:n,lesson:r,scheduleType:c,studyPlace:l,scheduleGroupName:d,selectedVariantId:f,onSelectVariant:p,onOpenRelatedSchedule:m}){let{t:g,i18n:_}=e(`schedule`),b=i(_.resolvedLanguage??_.language),x=(0,Z.useMemo)(()=>Y(r,b),[r,b]),S=u({discipline:r.discipline,group:r.group,scheduleGroupName:d,studyPlace:l}),T=(0,Z.useMemo)(()=>X(x.variants,f),[x.variants,f]),[E,O]=(0,Z.useState)(T),[k,A]=(0,Z.useState)(!1);(0,Z.useEffect)(()=>{O(T),A(!1)},[T,r]);let M=x.variants.find(e=>e.id===E)??null,F=Array.from(new Set(r.kind_of_work.map(e=>D(e,b)).filter(Boolean))),I=o(r.date),L=[F.join(`, `),w(r,l)].filter(Boolean).join(` · `),R=I?`${a(I)}, ${r.day_of_week}`:r.day_of_week,B=e=>{e.id!==E&&(O(e.id),e.lessonId&&p?.(r,e.lessonId))},V=async()=>{if(!(!M||!m||k)){A(!0);try{await m(r,M.source)&&n()}finally{A(!1)}}},H=[M?.source.lecturer,M?.source.lecturer_full_name,M?.source.lecturerFullName].some(e=>!!e?.trim()),U=c!==s.PERSON&&!!m&&H;return(0,j.jsx)(y,{children:t&&(0,j.jsx)(v,{onClose:n,className:`lesson-info-wrapper lesson-sheet`,size:`content`,ariaLabelledBy:`lesson-sheet-title`,ariaDescribedBy:`lesson-sheet-summary`,children:(0,j.jsxs)(`div`,{className:`lesson-sheet__content`,children:[(0,j.jsx)(C,{titleId:`lesson-sheet-title`,descriptionId:`lesson-sheet-summary`,title:S,description:(0,j.jsxs)(`span`,{className:`lesson-sheet__summary`,children:[(0,j.jsx)(`span`,{children:L}),(0,j.jsx)(`span`,{children:R})]}),onClose:n}),x.isCancelled?(0,j.jsx)(h,{tone:`error`,className:`lesson-sheet__cancelled-badge`,children:g(`lesson.cancelled`)}):null,(0,j.jsx)(P,{location:x.commonLocation,group:c===`group`?null:x.commonGroup,links:x.commonLinks}),x.variants.length>1?(0,j.jsx)(z,{variants:x.variants,activeVariantId:E,onSelect:B}):null,(0,j.jsx)(N,{variant:M,animateOnMount:x.variants.length>1,commonGroup:x.commonGroup,commonLocation:x.commonLocation,hasCommonLinks:x.commonLinks.length>0,isCommonCancelled:x.isCancelled,canOpenTeacherSchedule:U,isOpeningSchedule:k,onOpenTeacherSchedule:()=>void V()})]})})})}Q.__docgenInfo={description:``,methods:[],displayName:`InformationAboutLesson`,props:{onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},isOpen:{required:!0,tsType:{name:`boolean`},description:``},lesson:{required:!0,tsType:{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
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
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},name:`lesson`},{type:{name:`intersection["variants"][number]`,raw:`GroupedLesson["variants"][number]`},name:`variant`}],return:{name:`union`,raw:`Promise<boolean> | boolean`,elements:[{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`},{name:`boolean`}]}}},description:``}}};export{Q as t};