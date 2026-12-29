import"./preload-helper-DGWYlufl.js";import{i as e,n as t,r as n,t as r}from"./ChatHelpModal-BAceQSaL.js";import"./useTranslation-BI1JmxCG.js";import{A as i,t as a}from"./iframe-BhcHssTf.js";import"./react-dom-CBx-0hA3.js";import"./errors-CadjFMeq.js";import"./client-DYSe92WP.js";import"./request-Dj9fUDYw.js";import"./api-BwoQNXdc.js";import"./cache-D1vVcFNs.js";import{i as o}from"./chunk-OE4NN4TA-BiHkmRG1.js";import"./createLucideIcon-ancsRr1D.js";import"./arrow-up-right-CIJpLh5w.js";import"./circle-alert-CFF8Ubwn.js";import"./circle-check-Cw8JIT66.js";import"./clock-3-BAiqRkds.js";import"./info-CjJBW58c.js";import"./search-CBLK6KtQ.js";import"./send-ReOdfGEz.js";import"./trash-2-B5cEb4N7.js";import"./Alert-CmV25dUj.js";import"./x-DD8oDhDg.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-D65ykABH.js";import"./InlineSpinner-DNzDDKiE.js";import{t as s}from"./Button-Ckz_L74y.js";import"./Button-BZuW4Qra.js";import"./IconButton-CXDdv2lu.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-CyYanbHR.js";import{t as c}from"./CloseButton-Bb4ID6D4.js";import"./CloseButton-CtKIHW8C.js";import"./Pressable-BXazRsok.js";import"./Pressable-BIvilC0h.js";import"./use-reduced-motion-BJStesAx.js";import{t as l}from"./ModalOverlay-BPyAtBLc.js";import"./AnimatePresence-BPNu9kto.js";import"./LoaderTransitionContext-BH-u5WrC.js";import"./BlurTransition-QMBlLim-.js";import"./BlurTransition-DqTAlQFr.js";import"./Card-BrY0V4Lk.js";import"./Card-DL18jfIZ.js";import"./Typography-CzvQNkHM.js";import"./Typography-C8qSOXNy.js";import"./Alert-Dud1_Fzi.js";import"./EmptyState-IQee5IY7.js";import"./EmptyState-Cbkh9yGG.js";import"./FormField-dCOjZaq7.js";import"./FormField-BG-Z7xcq.js";import"./Input-E-nsYUac.js";import"./Input-DU_Erg2N.js";import"./Modal-CA7_-NI0.js";import"./Textarea-CVTAkcNJ.js";import"./Textarea-zm4Aw_3u.js";import"./Stack-BPGMkESH.js";import"./Stack-DCK1uUDO.js";import"./Tabs-NMJRV2aS.js";import"./Tabs-C0dcJ1GW.js";import"./ListRow-67VMPDdO.js";import"./ListRow-BJwlN9nY.js";import{n as u,r as d,t as f}from"./ChatModalTabs-B47K0xDq.js";import"./Radio-CItFr65W.js";import"./Radio-D_HznYp4.js";import"./dom-BShIwMo-.js";var p=i(),m=a(),h={title:`Screens/HelpSearch`,component:t,parameters:{layout:`fullscreen`},decorators:[(t,n)=>n.parameters.interactiveChat?(0,m.jsx)(o,{children:(0,m.jsx)(t,{})}):(0,m.jsx)(l,{size:`expanded`,onClose:()=>{},children:(0,m.jsxs)(`div`,{className:`chat-modal`,children:[(0,m.jsxs)(`div`,{className:`chat-modal__top-nav`,children:[(0,m.jsx)(f,{activeTab:n.parameters.ai?u.AI:u.SEARCH,onChange:()=>{},aiEnabled:!!n.parameters.ai}),(0,m.jsx)(c,{onClose:()=>{}})]}),(0,m.jsx)(`div`,{className:`chat-modal__content`,children:(0,m.jsx)(t,{})}),n.parameters.ai?(0,m.jsx)(e,{chatQuery:``,setChatQuery:()=>{},onSend:()=>{},onStop:()=>{},isSending:!!n.parameters.sending}):null]})})],args:{searchQuery:``,setSearchQuery:()=>{},setIsSearchFocused:()=>{},recentQueries:[],onRecentQueryClick:()=>{},onRecentQueryRemove:()=>{},isSearchEmpty:!0,isSearchReady:!1,showRecentQueries:!1,isSearchLoading:!1,searchError:null,searchResults:[],searchGuideMessage:`Найдите расписание, профиль или нужный сервис по названию.`,onSearchResultClick:()=>{},getSearchResultMeta:()=>`Сервисы`,getSearchResultDescription:e=>e}};const g={},_={args:{showRecentQueries:!0,recentQueries:[`Расписание международных образовательных программ`,`Справка о периоде обучения`]}},v={args:{searchQuery:`р`,isSearchEmpty:!1}},y={args:{searchQuery:`справка`,isSearchEmpty:!1,isSearchReady:!0,isSearchLoading:!0}},b={args:{searchQuery:`справка`,isSearchEmpty:!1,isSearchReady:!0,searchError:`Не удалось загрузить результаты поиска. Попробуйте ещё раз.`}},x={args:{searchQuery:`справка`,isSearchEmpty:!1,isSearchReady:!0}},S={args:{searchQuery:`справка`,isSearchEmpty:!1,isSearchReady:!0,searchResults:[{title:`Заказ справок и документов для предоставления в государственные учреждения`,url:`/main/profile/requests`,content:`Оформление справки об обучении, получение документов и просмотр текущего статуса обращения в учебное подразделение.`},{title:`Международные образовательные программы`,url:`/main/home/services`,content:`Подробные сведения о направлениях, подразделениях и контактах ответственных сотрудников.`}]}},C={render:()=>(0,m.jsx)(n,{chat:[]}),parameters:{ai:!0,docs:{description:{story:`Начальное состояние помощника Answer Flow.`}}}},w={parameters:{ai:!0},render:()=>(0,m.jsx)(n,{chat:[{id:`question`,type:d.USER,message:`Какие документы есть в коллекции?`},{id:`answer`,type:d.AI,message:`В коллекции есть правила обучения и другие документы университета.`,state:`done`,answerId:`answer-example`,canFeedback:!0}]})},T={parameters:{ai:!0,sending:!0},render:()=>(0,m.jsx)(n,{chat:[{id:`question`,type:d.USER,message:`Кто ректор Финансового университета?`},{id:`answer`,type:d.AI,message:``,state:`loading`}]})},E={...S,globals:{theme:`dark`}},D={...S,globals:{textScale:`large`}},O={render:function(e){let[n,r]=(0,p.useState)(``);return(0,m.jsx)(t,{...e,searchQuery:n,setSearchQuery:r,isSearchEmpty:!n,isSearchReady:n.length>=2})}},k={parameters:{interactiveChat:!0,docs:{description:{story:`Реальное окно ассистента: переключение Поиск / Ответ ИИ, закрытие и повторное открытие с подготовленной иллюстрацией. Чтобы увидеть подсказку поиска, уберите фокус из поля.`}}},render:function({reducedMotion:e}){let[t,n]=(0,p.useState)(!0);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{onClick:()=>n(!0),children:`Открыть ассистент`}),(0,m.jsx)(r,{isOpen:t,onClose:()=>n(!1),reducedMotion:e})]})}},A={...k,args:{reducedMotion:!0}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    showRecentQueries: true,
    recentQueries: ["Расписание международных образовательных программ", "Справка о периоде обучения"]
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    searchQuery: "р",
    isSearchEmpty: false
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    searchQuery: "справка",
    isSearchEmpty: false,
    isSearchReady: true,
    isSearchLoading: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    searchQuery: "справка",
    isSearchEmpty: false,
    isSearchReady: true,
    searchError: "Не удалось загрузить результаты поиска. Попробуйте ещё раз."
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    searchQuery: "справка",
    isSearchEmpty: false,
    isSearchReady: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    searchQuery: "справка",
    isSearchEmpty: false,
    isSearchReady: true,
    searchResults: [{
      title: "Заказ справок и документов для предоставления в государственные учреждения",
      url: "/main/profile/requests",
      content: "Оформление справки об обучении, получение документов и просмотр текущего статуса обращения в учебное подразделение."
    }, {
      title: "Международные образовательные программы",
      url: "/main/home/services",
      content: "Подробные сведения о направлениях, подразделениях и контактах ответственных сотрудников."
    }]
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <ChatAiSection chat={[]} />,
  parameters: {
    ai: true,
    docs: {
      description: {
        story: "Начальное состояние помощника Answer Flow."
      }
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    ai: true
  },
  render: () => <ChatAiSection chat={[{
    id: "question",
    type: TypeUser.USER,
    message: "Какие документы есть в коллекции?"
  }, {
    id: "answer",
    type: TypeUser.AI,
    message: "В коллекции есть правила обучения и другие документы университета.",
    state: "done",
    answerId: "answer-example",
    canFeedback: true
  }]} />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    ai: true,
    sending: true
  },
  render: () => <ChatAiSection chat={[{
    id: "question",
    type: TypeUser.USER,
    message: "Кто ректор Финансового университета?"
  }, {
    id: "answer",
    type: TypeUser.AI,
    message: "",
    state: "loading"
  }]} />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...Results,
  globals: {
    theme: "dark"
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...Results,
  globals: {
    textScale: "large"
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function InteractiveInputExample(args) {
    const [query, setQuery] = useState("");
    return <ChatSearchSection {...args} searchQuery={query} setSearchQuery={setQuery} isSearchEmpty={!query} isSearchReady={query.length >= 2} />;
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    interactiveChat: true,
    docs: {
      description: {
        story: "Реальное окно ассистента: переключение Поиск / Ответ ИИ, закрытие и повторное открытие с подготовленной иллюстрацией. Чтобы увидеть подсказку поиска, уберите фокус из поля."
      }
    }
  },
  render: function GuideTabSwitchingExample({
    reducedMotion
  }) {
    const [isOpen, setIsOpen] = useState(true);
    return <>
        <Button onClick={() => setIsOpen(true)}>Открыть ассистент</Button>
        <ChatModal isOpen={isOpen} onClose={() => setIsOpen(false)} reducedMotion={reducedMotion} />
      </>;
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...GuideTabSwitching,
  args: {
    reducedMotion: true
  }
}`,...A.parameters?.docs?.source}}};const j=[`Empty`,`Recent`,`ShortQuery`,`Loading`,`Error`,`NoResults`,`Results`,`AiWelcome`,`AiAnswer`,`AiLoading`,`Dark`,`LargeText`,`InteractiveInput`,`GuideTabSwitching`,`GuideTabSwitchingReducedMotion`];export{w as AiAnswer,T as AiLoading,C as AiWelcome,E as Dark,g as Empty,b as Error,k as GuideTabSwitching,A as GuideTabSwitchingReducedMotion,O as InteractiveInput,D as LargeText,y as Loading,x as NoResults,_ as Recent,S as Results,v as ShortQuery,j as __namedExportsOrder,h as default};