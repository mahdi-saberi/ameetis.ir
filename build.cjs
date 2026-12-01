const fs=require('node:fs');
const path=require('node:path');
const {products,renderPage}=require('./dist/app.js');
const articles=require('./dist/articles.js');
const root=__dirname;
const origin='https://ameetis-insurance-digital.luckyaloes64.chatgpt.site';
const routes=['/','/about/','/sanhab/','/products/','/careers/','/contact/','/articles/',...articles.map(article=>'/articles/'+article.slug+'/'),...products.map(p=>'/products/'+p.id+'/')];
const template=fs.readFileSync(path.join(root,'template.html'),'utf8');
const escape=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const organization={'@context':'https://schema.org','@type':'Organization',name:'راهبرد نگار آمیتیس',url:origin,logo:origin+'/assets/logo.png',email:'info@ameetis.ir',sameAs:['https://ameetis.ir/'],address:{'@type':'PostalAddress',streetAddress:'پارک فناوری پردیس، نوآوری ۳، پلاک ۳۸',addressLocality:'پردیس',addressCountry:'IR'}};
for(const route of routes){
 const page=renderPage(route);
 let html=template.replace('<main id="main" tabindex="-1"></main>','<main id="main" tabindex="-1">'+page.html+'</main>')
  .replace('property="og:type" content="website"',route.startsWith('/articles/') && route!=='/articles/'?'property="og:type" content="article"':'property="og:type" content="website"')
  .replace(/<title>.*?<\/title>/,'<title>'+escape(page.title)+'</title>')
  .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+escape(page.description)+'">')
  .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="'+escape(page.title)+'">')
  .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="'+escape(page.description)+'">')
  .replace('content="/assets/legacy-heart.png"','content="'+origin+'/assets/legacy-heart.png"')
  .replace('</head>','<link rel="canonical" href="'+origin+route+'"><meta property="og:url" content="'+origin+route+'"><script type="application/ld+json">'+JSON.stringify(organization)+'</script></head>');
 const target=path.join(root,'dist',route,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);
}
fs.writeFileSync(path.join(root,'dist/404.html'),template.replace('<main id="main" tabindex="-1"></main>','<main id="main" tabindex="-1">'+renderPage('/missing/').html+'</main>'));
fs.writeFileSync(path.join(root,'dist/sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(route=>'<url><loc>'+origin+route+'</loc></url>').join('')+'</urlset>');
fs.writeFileSync(path.join(root,'dist/robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log(JSON.stringify({pages:routes.length,products:products.length,output:'dist'}));
