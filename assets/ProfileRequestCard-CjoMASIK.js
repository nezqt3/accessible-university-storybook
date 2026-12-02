import{n as e,t,y as n}from"./iframe-Dya7HyQm.js";import{t as r}from"./Badge-CIVG0W1o.js";import{t as i}from"./Card-DLqKEjBy.js";import{n as a,t as o}from"./Typography-DvZJVP1Y.js";import{t as s}from"./Inline-DlsIq_Uq.js";function c(t,r=n(e.resolvedLanguage??e.language),i=e.getFixedT(null,`profileRequests`)){if(!t)return i(`common.notSpecified`);let a=t<1e10?t*1e3:t,o=new Date(a);return Number.isNaN(o.getTime())?i(`common.notSpecified`):new Intl.DateTimeFormat(r,{day:`2-digit`,month:`long`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(o)}function l(t,r=n(e.resolvedLanguage??e.language)){return t==null?null:new Intl.NumberFormat(r,{style:`currency`,currency:`RUB`,maximumFractionDigits:0}).format(t)}function u(t,r=n(e.resolvedLanguage??e.language)){if(!t)return null;let i=t<1e10?t*1e3:t,a=new Date(i);return Number.isNaN(a.getTime())?null:new Intl.DateTimeFormat(r,{day:`2-digit`,month:`long`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(a)}const d={new:`statuses.new`,open:`statuses.open`,opened:`statuses.open`,pending:`statuses.pending`,processing:`statuses.processing`,in_progress:`statuses.processing`,inprogress:`statuses.processing`,work:`statuses.work`,in_work:`statuses.work`,active:`statuses.active`,confirmed:`statuses.confirmed`,approved:`statuses.approved`,ready:`statuses.ready`,completed:`statuses.completed`,complete:`statuses.completed`,closed:`statuses.closed`,closed_successful:`statuses.closedSuccessful`,closed_unsuccessful:`statuses.closedUnsuccessful`,done:`statuses.done`,cancelled:`statuses.cancelled`,canceled:`statuses.cancelled`,rejected:`statuses.rejected`,refused:`statuses.rejected`,expired:`statuses.expired`,paid:`statuses.paid`,unpaid:`statuses.unpaid`,wait:`statuses.waiting`,waiting:`statuses.waiting`,waiting_for_signing:`statuses.waitingForSigning`},f={phone:`fields.phone`,phone_number:`fields.phone`,email:`fields.email`,territory:`fields.address`,department:`fields.faculty`,faculty:`fields.faculty`,form_of_study:`fields.studyForm`,document_type:`fields.documentType`,organization_name:`fields.organization`,delivery_method:`fields.deliveryMethod`,delivery_place:`fields.deliveryPlace`,comment:`fields.comment`,note:`fields.note`,first_name:`fields.firstName`,last_name:`fields.lastName`,middle_name:`fields.middleName`,student_card_number:`fields.studentCardNumber`},p={commercial:`serviceTypes.commercial`,free:`serviceTypes.free`,event:`serviceTypes.event`,event_ticket:`serviceTypes.eventTicket`},m={paid:`paymentStatuses.paid`,unpaid:`paymentStatuses.unpaid`,pending:`paymentStatuses.pending`,canceled:`paymentStatuses.cancelled`,cancelled:`paymentStatuses.cancelled`,refunded:`paymentStatuses.refunded`};function h(e){return e?.trim().toLowerCase().replace(/[\s-]+/g,`_`)??``}function g(e){return e.trim().replace(/[_-]+/g,` `).replace(/\s+/g,` `).replace(/^./,e=>e.toUpperCase())}function _(e,t){if(typeof e==`string`&&e.trim())return e.trim();if(!e||typeof e!=`object`)return null;let n=e;for(let e of t){let t=n[e];if(typeof t==`string`&&t.trim())return t.trim()}return null}function v(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function y(e){return e==null?!1:typeof e==`string`?e.trim().length>0:Array.isArray(e)?e.length>0:!0}function b(e){return e.replace(/\s+/g,` `).trim()}function x(e){return e?.trim()&&b(e.replace(/<br\s*\/?>/gi,`
`).replace(/<\/p>/gi,`
`).replace(/<[^>]*>/g,` `).replace(/&nbsp;/g,` `).replace(/&amp;/g,`&`).replace(/&quot;/g,`"`).replace(/&#39;/g,`'`).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`))||null}function S(t,n=e.getFixedT(null,`profileRequests`)){let r=f[t.trim().toLowerCase()];return r?n(r):t.replace(/[_-]+/g,` `).replace(/\s+/g,` `).trim().replace(/^./,e=>e.toUpperCase())}function C(t,n,r=e.getFixedT(null,`profileRequests`)){let i=n[h(t)];return i?r(i):t}function w(t,n=e.getFixedT(null,`profileRequests`)){if(!y(t))return null;if(typeof t==`boolean`)return n(t?`common.yes`:`common.no`);if(typeof t==`number`)return String(t);if(typeof t==`string`)return b(t);if(Array.isArray(t)){let e=t.map(e=>w(e,n)).filter(e=>!!e);return e.length>0?e.join(`, `):null}return v(t)?_(t,[`title`,`name`,`value`,`label`]):null}function T(t,n,r,i=e.getFixedT(null,`profileRequests`),a){let o=a?a(r):w(r,i);o&&t.push({label:n,value:o})}function E(e){let t=e.ticket?.statuses;if(!Array.isArray(t)||t.length===0)return null;for(let e of t.slice().reverse()){let t=_(e,[`state`,`status`,`name`,`title`]);if(t)return t;if(e&&typeof e==`object`){let t=_(e.ticketState,[`name`,`title`,`state`]);if(t)return t}}return null}function D(e){return E(e)||_(e.ticket?.state,[`title`,`name`,`state`])||_(e.ticket?.stateType,[`title`,`name`,`stateType`])||e.status?.trim()||e.ticket?.status?.trim()||null}function O(t,n=e.getFixedT(null,`profileRequests`)){return t.title?.trim()||t.service?.title?.trim()||t.service?.name?.trim()||t.ticket?.title?.trim()||n(`ticket.titleFallback`,{number:t.id})}function k(t,n=e.getFixedT(null,`profileRequests`)){let r=D(t);if(!r)return n(`ticket.statusFallback`);let i=d[h(r)];return i?n(i):g(r)}function A(e){return e.ticket?.ticketNumber?.trim()||e.ticket?.number?.trim()||e.extId?.trim()||String(e.id)}function j(t,n=e.getFixedT(null,`profileRequests`)){return t.service?.title?.trim()||t.service?.name?.trim()||n(`ticket.serviceFallback`)}function M(e){let t=D(e);if(!t)return`neutral`;let n=h(t);return new Set([`ready`,`completed`,`complete`,`closed`,`closed_successful`,`done`,`paid`]).has(n)?`done`:new Set([`new`,`open`,`opened`,`pending`,`processing`,`in_progress`,`inprogress`,`work`,`in_work`,`active`,`confirmed`,`approved`,`wait`,`waiting`,`waiting_for_signing`]).has(n)?`progress`:`neutral`}function N(t,r=n(e.resolvedLanguage??e.language)){return typeof t==`number`?u(t,r):null}function P(e){return typeof e==`number`&&e>0}function F(e){return/^pe-\d+$/i.test(e.trim())||/^\d+$/.test(e.trim())}function I(e){if(typeof e!=`string`)return null;let t=e.trim();return!t||F(t)?null:t}function L(t,n=e.getFixedT(null,`profileRequests`)){if(typeof t!=`string`)return null;let r=p[h(t)];return r?n(r):null}function R(t,r=e.getFixedT(null,`profileRequests`),i=n(e.resolvedLanguage??e.language)){let a=[],o=t.ticket?.serviceType||t.service?.type;return T(a,r(`detail.fields.createdAt`),t.createdAt,r,e=>N(e,i)),T(a,r(`detail.fields.requestNumber`),A(t),r),T(a,r(`detail.fields.service`),j(t,r),r),T(a,r(`detail.fields.type`),o,r,e=>L(e,r)),T(a,r(`detail.fields.readyAt`),t.readyTime,r,e=>N(e,i)),T(a,r(`detail.fields.closedAt`),t.closedAt,r,e=>N(e,i)),T(a,r(`detail.fields.confirmedAt`),t.confirmedAt,r,e=>N(e,i)),a}function z(t,r=e.getFixedT(null,`profileRequests`),i=n(e.resolvedLanguage??e.language)){let a=[];return T(a,r(`detail.fields.paymentRequired`),t.paymentRequired===!0?r(`detail.values.required`):null,r),T(a,r(`detail.fields.freeOfCharge`),t.freeOfCharge===!0?r(`detail.values.free`):null,r),T(a,r(`detail.fields.amount`),P(t.totalPrice)?t.totalPrice:null,r,e=>typeof e==`number`?l(e,i):null),T(a,r(`detail.fields.amountRemaining`),P(t.remainingToPay)?t.remainingToPay:null,r,e=>typeof e==`number`?l(e,i):null),T(a,r(`detail.fields.paymentStatus`),t.paymentStatus,r,e=>typeof e==`string`?C(e,m,r):null),T(a,r(`detail.fields.paymentMethod`),t.paymentType,r),T(a,r(`detail.fields.payer`),t.payer,r,I),a}function B(t,n=e.getFixedT(null,`profileRequests`)){return Array.isArray(t.dynamicFields)?t.dynamicFields.reduce((e,t,r)=>{if(!v(t))return T(e,n(`detail.fields.field`,{number:r+1}),t,n),e;let i=_(t.name,[`name`,`title`,`label`])??n(`detail.fields.field`,{number:r+1}),a=w(t.value??t.values,n);return a&&e.push({label:S(i,n),value:a}),e},[]):[]}function V(e){let t=x(e.service?.description);return!t||/^(описание|description)$/i.test(t)?null:t}var H=t();function U({ticket:e,onClick:t}){let n=M(e);return(0,H.jsxs)(i,{interactive:!0,className:`service-ticket-card`,onClick:t,children:[(0,H.jsx)(i.Header,{children:(0,H.jsx)(r,{tone:n===`done`?`success`:n===`progress`?`warning`:`neutral`,children:k(e)})}),(0,H.jsxs)(i.Content,{children:[(0,H.jsx)(o,{level:3,children:O(e)}),(0,H.jsx)(a,{size:`sm`,tone:`muted`,children:j(e)})]}),(0,H.jsxs)(s,{gap:`2`,justify:`between`,wrap:!0,children:[(0,H.jsxs)(a,{as:`span`,size:`caption`,tone:`muted`,children:[`#`,A(e)]}),(0,H.jsx)(a,{as:`span`,size:`caption`,tone:`muted`,children:c(e.createdAt)})]})]})}U.__docgenInfo={description:``,methods:[],displayName:`ProfileRequestCard`,props:{ticket:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: number;
  createdAt?: number | null;
  extId?: string | null;
  title?: string | null;
  ticket?: ServiceTicketInnerTicket | null;
  serviceId?: number | null;
  service?: ServiceTicketService | null;
  status?: string | null;
  confirmedAt?: number | null;
  paymentStatus?: string | null;
  paymentType?: string | null;
  payer?: string | null;
  freeOfCharge?: boolean | null;
  comment?: string | null;
  userId?: number | null;
  readyTime?: number | null;
  totalPrice?: number | null;
  expireAt?: number | null;
  dynamicFields?: unknown[] | null;
  metadata?: unknown | null;
  paymentRequired?: boolean | null;
  remainingToPay?: number | null;
  closedAt?: number | null;
  parentId?: number | null;
  customer?: ServiceTicketCustomer | null;
}`,signature:{properties:[{key:`id`,value:{name:`number`,required:!0}},{key:`createdAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`extId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`ticket`,value:{name:`union`,raw:`ServiceTicketInnerTicket | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  createdAt?: number | null;
  ticketNumber?: string | null;
  number?: string | null;
  title?: string | null;
  status?: string | null;
  state?:
    | string
    | {
        id?: number | null;
        name?: string | null;
        title?: string | null;
        type?: string | null;
      }
    | null;
  stateType?:
    | string
    | {
        id?: number | null;
        name?: string | null;
        title?: string | null;
        comments?: string | null;
      }
    | null;
  statuses?: Array<Record<string, unknown>> | null;
  serviceType?: string | null;
  serviceId?: number | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`createdAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`ticketNumber`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`number`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`state`,value:{name:`union`,raw:`| string
| {
    id?: number | null;
    name?: string | null;
    title?: string | null;
    type?: string | null;
  }
| null`,elements:[{name:`string`},{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  name?: string | null;
  title?: string | null;
  type?: string | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`type`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`stateType`,value:{name:`union`,raw:`| string
| {
    id?: number | null;
    name?: string | null;
    title?: string | null;
    comments?: string | null;
  }
| null`,elements:[{name:`string`},{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  name?: string | null;
  title?: string | null;
  comments?: string | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`comments`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`statuses`,value:{name:`union`,raw:`Array<Record<string, unknown>> | null`,elements:[{name:`Array`,elements:[{name:`Record`,elements:[{name:`string`},{name:`unknown`}],raw:`Record<string, unknown>`}],raw:`Array<Record<string, unknown>>`},{name:`null`}],required:!1}},{key:`serviceType`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`serviceId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`serviceId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`service`,value:{name:`union`,raw:`ServiceTicketService | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  name?: string | null;
  title?: string | null;
  type?: string | null;
  description?: string | null;
  images?: string[] | null;
  freeOfCharge?: boolean | null;
  available?: boolean | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`type`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`description`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`images`,value:{name:`union`,raw:`string[] | null`,elements:[{name:`Array`,elements:[{name:`string`}],raw:`string[]`},{name:`null`}],required:!1}},{key:`freeOfCharge`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`available`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`confirmedAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`paymentStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`paymentType`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`payer`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`freeOfCharge`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`comment`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`userId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`readyTime`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`totalPrice`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`expireAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`dynamicFields`,value:{name:`union`,raw:`unknown[] | null`,elements:[{name:`Array`,elements:[{name:`unknown`}],raw:`unknown[]`},{name:`null`}],required:!1}},{key:`metadata`,value:{name:`union`,raw:`unknown | null`,elements:[{name:`unknown`},{name:`null`}],required:!1}},{key:`paymentRequired`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`remainingToPay`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`closedAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`parentId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`customer`,value:{name:`union`,raw:`ServiceTicketCustomer | null`,elements:[{name:`signature`,type:`object`,raw:`{
  name?: string | null;
  phone?: string | null;
  email?: string | null;
}`,signature:{properties:[{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`phone`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`email`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}}]}},description:``},onClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}};export{V as a,k as c,z as i,M as l,B as n,A as o,R as r,j as s,U as t,O as u};