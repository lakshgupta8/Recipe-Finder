import{n as e}from"./chunk-zsgVPwQN.js";import{t}from"./jsx-runtime-DFR3fcOC.js";import{n,t as r}from"./es-CKHU-y7J.js";import{c as i,i as a,t as o}from"./lucide-react-BGv3SrJB.js";var s,c,l=e((()=>{r(),o(),s=t(),c=({message:e=`Something went wrong. Please try again.`,onRetry:t})=>(0,s.jsxs)(n.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},className:`flex flex-col items-center gap-4 py-20 text-center`,children:[(0,s.jsx)(`img`,{src:`https://cdn.jsdelivr.net/npm/@undraw/illustrations@1.0.0/svg/warning.svg`,alt:`Error illustration`,className:`opacity-60 w-32 h-32`,onError:e=>{e.target.style.display=`none`}}),(0,s.jsxs)(`div`,{className:`flex items-center gap-2 text-red-500`,children:[(0,s.jsx)(a,{size:20}),(0,s.jsx)(`p`,{className:`font-medium text-lg`,children:e})]}),t&&(0,s.jsxs)(`button`,{onClick:t,className:`inline-flex items-center gap-2 bg-cerulean hover:bg-dark-teal shadow px-5 py-2 rounded-xl font-semibold text-white transition`,children:[(0,s.jsx)(i,{size:16}),`Retry`]})]}),c.__docgenInfo={description:``,methods:[],displayName:`ErrorState`,props:{message:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Something went wrong. Please try again.'`,computed:!1}},onRetry:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})),u,d,f,p,m,h;e((()=>{l(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/ErrorState`,component:c},f={args:{onRetry:u()}},p={args:{message:`Network connection lost.`,onRetry:u()}},m={args:{message:`API key is invalid.`}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    onRetry: fn()
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Network connection lost.',
    onRetry: fn()
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'API key is invalid.'
  }
}`,...m.parameters?.docs?.source}}},h=[`Default`,`CustomMessage`,`WithoutRetry`]}))();export{p as CustomMessage,f as Default,m as WithoutRetry,h as __namedExportsOrder,d as default};