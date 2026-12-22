var e=`Salinas Serviços`,t=`A cidade se conecta aqui.`,n=`Encontre profissionais, serviços e negócios em Salinas da Margarida, na Baía de Todos-os-Santos. Contato direto pelo WhatsApp.`,r=`Salinas da Margarida - BA`,i=`Salinas da Margarida`,a=`Baía de Todos-os-Santos · Bahia`,o=`https://bigfatalbear.github.io/salinas-servicos`,s=`🚀 NOVIDADE EM SALINAS DA MARGARIDA E REGIÃO! 🌴📲

🔎 SALINAS SERVIÇOS chegou para conectar você a serviços, profissionais, empresas e negócios da nossa região.

💼 Você tem um negócio ou presta algum serviço?
📢 Divulgue seu trabalho e seja encontrado por novos clientes!

🛠️ Está procurando um serviço?
🔍 Encontre profissionais e empresas de forma simples e rápida.

📍 Salinas da Margarida e regiões
🤝 Valorize quem trabalha e empreende por aqui!

🌐 ACESSE AGORA:
👉 ${o}/

📲 Conheça, cadastre seu negócio e compartilhe com seus amigos!

💙 SALINAS SERVIÇOS
Conectando pessoas, serviços e negócios da nossa região.`,c=`https://www.salinasdamargarida.ba.gov.br/site/dadosmunicipais`,l=`Olá! Encontrei seu perfil no Salinas Serviços e gostaria de saber mais.`,u=`(71) 99938-3974`,d=`https://wa.me/5571999383974?text=Ol%C3%A1!%20Vim%20pelo%20Salinas%20Servi%C3%A7os.%20Quero%20anunciar%20meu%20servi%C3%A7o%20ou%20preciso%20de%20ajuda%20para%20encontrar%20um%20profissional.`,f=`ss:favorites`,p=`ss:voter-token`,m=`ss:poll-voted`,h=`ss:theme`,g=`ss:install-dismissed`,_=[{key:`yes`,label:`Sim, quero avaliações`},{key:`no`,label:`Não preciso`},{key:`maybe`,label:`Talvez`}];function v(e){return`${e.photo_1_url??``} ${e.photo_2_url??``}`.includes(`images/demo/`)?!0:/99999000\d$/.test(C(e.whatsapp??``))}function y(...e){return e.filter(Boolean).join(` `)}function b(e){if(!e)return``;if(/^(https?:|data:|blob:)/i.test(e))return e;let t=`/salinas-servicos/`;return e.startsWith(t)?e:`${t}${e.replace(/^\/+/,``)}`}function x(e){return e.toLocaleString(`pt-BR`)}function S(e){return e.trim().split(/\s+/).slice(0,2).map(e=>e[0]?.toUpperCase()??``).join(``)}function C(e){return e.replace(/\D/g,``)}function w(e){let t=C(e);return t.length===13?`+${t.slice(0,2)} (${t.slice(2,4)}) ${t.slice(4,9)}-${t.slice(9)}`:t.length===12?`+${t.slice(0,2)} (${t.slice(2,4)}) ${t.slice(4,8)}-${t.slice(8)}`:t.length===11?`(${t.slice(0,2)}) ${t.slice(2,7)}-${t.slice(7)}`:t.length===10?`(${t.slice(0,2)}) ${t.slice(2,6)}-${t.slice(6)}`:e}function T(e,t){let n=C(e);return n.startsWith(`55`)||(n=`55${n}`),`https://wa.me/${n}?text=${encodeURIComponent(t)}`}function E(e,t=150){return e.length<=t?e:`${e.slice(0,t-1).trimEnd()}…`}function D(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)}function O(){let e=localStorage.getItem(p);if(e)return e;let t=crypto.randomUUID();return localStorage.setItem(p,t),t}function k(){try{let e=localStorage.getItem(f);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`):[]}catch{return[]}}function A(e){localStorage.setItem(f,JSON.stringify(e)),window.dispatchEvent(new Event(`ss:favorites-changed`))}function j(){try{let e=localStorage.getItem(`ss:recommended`);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`):[]}catch{return[]}}function M(e){localStorage.setItem(`ss:recommended`,JSON.stringify(e))}export{h as A,g as C,a as D,m as E,s as O,d as S,_ as T,e as _,b as a,i as b,C as c,D as d,E as f,n as g,M as h,O as i,l as j,o as k,k as l,A as m,x as n,S as o,T as p,w as r,v as s,y as t,j as u,t as v,c as w,u as x,r as y};