'use strict';
const icons = {
  shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
  building:'<path d="M4 21V7l8-4 8 4v14M2 21h20M9 21v-5h6v5M8 8h1m6 0h1M8 12h1m6 0h1"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5"/>',
  network:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="2"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="20" r="2"/><path d="m5.5 5.5 4.4 4.4m4.2 4.2 4.4 4.4m0-13-4.4 4.4m-4.2 4.2-4.4 4.4"/>',
  chart:'<path d="M4 3v17h17M8 15l4-6 4 3 4-7"/><circle cx="8" cy="15" r="1"/><circle cx="12" cy="9" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="20" cy="5" r="1"/>',
  brain:'<path d="M12 5a3 3 0 0 0-5-2 4 4 0 0 0-4 5 4 4 0 0 0 0 7 4 4 0 0 0 4 5 3 3 0 0 0 5-2m0-13a3 3 0 0 1 5-2 4 4 0 0 1 4 5 4 4 0 0 1 0 7 4 4 0 0 1-4 5 3 3 0 0 1-5-2Zm-5 3 2 2m-4 5 3-1m9-6-2 2m4 5-3-1"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  code:'<path d="m7 6-5 6 5 6m10-12 5 6-5 6m-4-15-2 18"/>',
  database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v7c0 4 16 4 16 0v-7"/>',
  layers:'<path d="m12 3 10 6-10 6L2 9Zm-9 11 9 5 9-5M3 18l9 5 9-5"/>',
  sparkles:'<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3ZM20 2v4m-2-2h4M3 19v4m-2-2h4"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  document:'<path d="M14 2H5v20h14V7Zm0 0v5h5M8 12h8m-8 4h8"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  server:'<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>'
};
function icon(name){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.layers}</svg>`;}
function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const faNumber=value=>new Intl.NumberFormat('fa-IR').format(value);
const categories=[{id:'all',title:'همه راهکارها'},{id:'risk',title:'ریسک و نظارت'},{id:'ai',title:'هوش مصنوعی'},{id:'data',title:'داده و یکپارچگی'},{id:'regulations',title:'مقررات'},{id:'platforms',title:'سامانه‌های بیمه‌ای'},{id:'tools',title:'ابزار توسعه'}];
const products=[
 {id:'claims-fraud-risk',sourceId:1,title:'ارزیابی ریسک تقلب خسارت',fullTitle:'سرویس ارزیابی ریسک تقلب پرونده‌های خسارت شخص ثالث',category:'risk',icon:'shield',type:'سرویس هوشمند',audience:'شرکت‌های بیمه، شرکت‌های ارزیاب خسارت و بیمه مرکزی',audienceKeys:['insurers','regulator','ecosystem'],description:'شناسایی پرونده‌های مشکوک به تقلب، پیش از پرداخت خسارت شخص ثالث.',detail:'این سرویس برای شناسایی ریسک تقلب در پرونده‌های خسارت شخص ثالث توسعه یافته است. بررسی پرونده پیش از پرداخت، به تیم رسیدگی کمک می‌کند موارد مشکوک را برای ارزیابی دقیق‌تر شناسایی کند.',outcomes:['شناسایی پرونده‌های مشکوک پیش از پرداخت خسارت','کمک به بررسی هدفمند پرونده‌های پرریسک','پشتیبانی از تصمیم‌گیری در فرایند رسیدگی به خسارت']},
 {id:'driver-risk',sourceId:3,title:'ارزیابی ریسک راننده',fullTitle:'سرویس ارزیابی ریسک راننده',category:'risk',icon:'target',type:'سرویس ارزیابی',audience:'شرکت‌های بیمه و کارگزاران برخط',audienceKeys:['insurers','ecosystem'],description:'شناخت ریسک راننده بر پایه سابقه بیمه‌ای و خسارت، پیش از صدور بیمه‌نامه.',detail:'سرویس ارزیابی ریسک راننده با استفاده از داده‌های سابقه بیمه‌ای و خسارت فرد، ریسک عملیاتی راننده را محاسبه می‌کند. کاربرد اصلی آن، کمک به ارزیابی ریسک پیش از صدور بیمه‌نامه جدید و تصمیم‌گیری درباره حق بیمه است.',outcomes:['ارزیابی بر اساس سابقه بیمه‌ای و خسارت فرد','قابل استفاده پیش از صدور بیمه‌نامه جدید','کمک به محاسبه حق بیمه متناسب با ریسک راننده']},
 {id:'insurance-assistant',sourceId:5,title:'دستیار هوشمند صنعت بیمه',fullTitle:'سامانه چت‌بات هوشمند صنعت بیمه',category:'ai',icon:'brain',type:'سامانه هوشمند',audience:'بیمه مرکزی، شرکت‌های بیمه و کسب‌وکارهای دارای ارتباط مستقیم با مشتری',audienceKeys:['insurers','regulator','ecosystem'],description:'پاسخ به پرسش‌های بیمه‌گذاران با تکیه بر هوش مصنوعی و پایگاه دانش.',detail:'این سامانه با استفاده از هوش مصنوعی، روش بازیابی و تولید پاسخ (RAG) و یک پایگاه دانش تعریف‌شده، به پرسش‌های بیمه‌ای پاسخ می‌دهد. این راهکار در پنجره خدمات هوشمند دولت برای راهنمایی بیمه‌گذاران به کار گرفته شده است.',outcomes:['پاسخ‌گویی بر پایه محتوای پایگاه دانش','راهنمایی بیمه‌گذاران در پرسش‌های بیمه‌ای','به‌کارگیری در پنجره خدمات هوشمند دولت']},
 {id:'insurance-regulations',sourceId:6,title:'جست‌وجوی مقررات بیمه',fullTitle:'سامانه جست‌وجوی مقررات بیمه‌های بازرگانی',category:'regulations',icon:'search',type:'سامانه جست‌وجو',audience:'شورای عالی بیمه، بیمه مرکزی و فعالان صنعت بیمه',audienceKeys:['regulator','insurers','ecosystem'],description:'دسترسی به قوانین و آیین‌نامه‌های بیمه‌های بازرگانی در یک مسیر روشن.',detail:'این سامانه به درخواست شورای عالی بیمه و با هدف گسترش آگاهی نسبت به قوانین و آیین‌نامه‌های بیمه‌های بازرگانی توسعه یافته و در حال خدمت‌رسانی است. موضوع اصلی آن، تسهیل جست‌وجو و دسترسی فعالان صنعت به مقررات بیمه است.',outcomes:['جست‌وجو در مقررات بیمه‌های بازرگانی','کمک به دسترسی به قوانین و آیین‌نامه‌های بیمه','پشتیبانی از آگاهی مقرراتی فعالان صنعت']},
 {id:'insurance-anomaly',sourceId:12,title:'تشخیص ناهنجاری بیمه‌ای',fullTitle:'سامانه تشخیص ناهنجاری رفتار بیمه‌ای شرکت‌ها',category:'risk',icon:'chart',type:'سامانه تحلیلی',audience:'بیمه مرکزی',audienceKeys:['regulator'],description:'شناسایی رفتار غیرمتعارف شرکت‌ها در شاخص‌های صدور و حق بیمه شخص ثالث.',detail:'این سامانه گزارش‌دهی برای شناسایی ناهنجاری در رفتار شرکت‌های بیمه در رشته شخص ثالث توسعه یافته است. شاخص‌های تعداد صدور بیمه‌نامه و مجموع مبلغ حق بیمه با امکان انتخاب بازه زمانی، فیلتر تاریخ و نام شرکت بررسی می‌شوند.',outcomes:['تحلیل شاخص تعداد بیمه‌نامه‌های صادرشده','بررسی مجموع مبلغ حق بیمه در رشته شخص ثالث','انتخاب بازه زمانی و فیلتر بر اساس تاریخ و شرکت']},
 {id:'ai-ide',sourceId:14,title:'محیط توسعه هوشمند',fullTitle:'AI IDE؛ محیط توسعه هوشمند آمیتیس',category:'tools',icon:'code',type:'ابزار داخلی آمیتیس',audience:'تیم‌های توسعه نرم‌افزار آمیتیس',audienceKeys:['internal'],description:'ابزار داخلی توسعه با هوش مصنوعی، با تمرکز بر تداوم کار تیم‌های نرم‌افزار.',detail:'آمیتیس این محیط توسعه مبتنی بر هوش مصنوعی را برای استفاده داخلی توسعه داده است. هدف این ابزار، کاهش وابستگی فرایند توسعه به دسترسی اینترنت بین‌المللی و پشتیبانی از تداوم کار تیم نرم‌افزار در شرایط محدودیت دسترسی است.',outcomes:['به‌کارگیری هوش مصنوعی در فرایند توسعه نرم‌افزار','تمرکز بر کاهش آسیب‌پذیری ناشی از محدودیت دسترسی','توسعه‌یافته برای استفاده داخلی تیم آمیتیس'],internal:true}
];
// Existing public portfolio, merged with completed additions; the assistant is deduplicated.
products.push(
 {id:'insurance-switch',title:'سوئیچ صنعت بیمه',fullTitle:'سوئیچ صنعت بیمه',category:'data',icon:'network',type:'زیرساخت تبادل داده',audience:'سازمان‌ها و شرکت‌های بیمه‌ای',audienceKeys:['regulator','insurers','ecosystem'],description:'زیرساخت تبادل و یکپارچه‌سازی داده میان سازمان‌های بیمه‌ای.',detail:'سوئیچ صنعت بیمه، ارتباط داده‌ای میان سازمان‌های بیمه‌ای را پشتیبانی می‌کند؛ بستری مشترک برای تبادل اطلاعات و یکپارچگی داده‌ها.',outcomes:['تبادل اطلاعات میان سازمان‌های بیمه‌ای','تمرکز بر یکپارچگی داده‌ها']},
 {id:'business-intelligence',title:'هوش تجاری صنعت بیمه',fullTitle:'سامانه هوش تجاری',category:'data',icon:'chart',type:'سامانه تحلیلی',audience:'مدیران و تحلیلگران صنعت بیمه',audienceKeys:['regulator','insurers','ecosystem'],description:'داشبورد و گزارش برای شناخت داده‌ها و تصمیم‌گیری مدیریتی.',detail:'سامانه هوش تجاری، داده‌های بیمه‌ای را در قالب گزارش و داشبوردهای تعاملی برای تحلیل و تصمیم‌گیری ارائه می‌کند.',outcomes:['داشبوردهای تعاملی','گزارش‌سازی و تحلیل اطلاعات']},
 {id:'insurance-monitoring',title:'پایش لحظه‌ای صنعت بیمه',fullTitle:'سامانه پایش لحظه‌ای صنعت بیمه',category:'risk',icon:'search',type:'سامانه نظارتی',audience:'نهاد ناظر و تیم‌های پایش صنعت بیمه',audienceKeys:['regulator'],description:'رصد فعالیت‌های بیمه‌ای با گزارش و هشدارهای نظارتی.',detail:'راهکاری برای رصد فعالیت‌های بیمه‌ای، گزارش‌دهی و توجه به الگوهای مشکوک در جریان اطلاعات صنعت.',outcomes:['پایش فعالیت‌ها و تراکنش‌های بیمه‌ای','هشدار و گزارش نظارتی']},
 {id:'reinsurance-reconciliation',title:'مغایرت‌گیری اتکایی',fullTitle:'سامانه مغایرت‌گیری اتکایی',category:'platforms',icon:'layers',type:'سامانه اتکایی',audience:'بیمه مرکزی و شرکت‌های بیمه',audienceKeys:['regulator','insurers'],description:'تطبیق داده‌ها و شناسایی ناسازگاری در اطلاعات بیمه‌ای.',detail:'سامانه مغایرت‌گیری اتکایی برای تطبیق داده‌های بیمه‌ای میان سازمان‌ها و شناسایی اختلافات و ناسازگاری‌ها معرفی شده است.',outcomes:['تطبیق و مغایرت‌گیری داده‌ها','گزارش اختلافات اطلاعاتی']},
 {id:'smart-services-window',title:'پنجره هوشمند خدمات',fullTitle:'سامانه پنجره هوشمند خدمات الکترونیکی',category:'platforms',icon:'building',type:'درگاه خدمات',audience:'بیمه مرکزی، شهروندان و سازمان‌ها',audienceKeys:['regulator','ecosystem'],description:'درگاه یکپارچه دسترسی به خدمات الکترونیکی بیمه مرکزی.',detail:'پنجره هوشمند خدمات الکترونیکی، مسیر مشترکی برای دسترسی شهروندان و سازمان‌ها به خدمات بیمه مرکزی فراهم می‌کند.',outcomes:['دسترسی یکپارچه به خدمات','پیگیری درخواست‌های الکترونیکی']}
);
const featuredProducts=()=>['insurance-switch','claims-fraud-risk','insurance-assistant'].map(id=>products.find(p=>p.id===id));
const ecosystemRoles={
 regulator:{name:'بیمه مرکزی؛ نهاد ناظر',description:'داده‌های یکپارچه و گزارش‌های تحلیلی، پایه‌ای برای نظارت و تصمیم‌گیری در سطح صنعت بیمه فراهم می‌کنند.'},
 insurers:{name:'شرکت‌های بیمه',description:'تبادل داده‌های بیمه‌ای و اتصال فرایندها به زیرساخت نظارتی، رابطه شرکت‌های بیمه با نهاد ناظر را پشتیبانی می‌کند.'},
 network:{name:'شبکه فروش و خدمات',description:'اطلاعات و فرایندهای مرتبط با فعالان صنعت، بخشی از گستره سامانه‌های نظارتی و خدماتی بیمه را شکل می‌دهند.'},
 public:{name:'بیمه‌گذاران و ذی‌نفعان',description:'ارزش این زیرساخت در شفافیت بیشتر، دسترسی به اطلاعات و پشتیبانی از اعتماد به خدمات بیمه‌ای دیده می‌شود.'}
};
function eyebrow(text){return `<div class="eyebrow">${text}</div>`;}
function breadcrumbs(text){return `<div class="breadcrumbs"><a href="/">خانه</a><span>/</span><span>${text}</span></div>`;}
function pageHero(title,description,label,actions=''){return `<section class="page-hero"><div class="shell">${breadcrumbs(label)}${eyebrow(label)}<h1>${title}</h1><p class="lede">${description}</p>${actions}</div></section>`;}
function productTabs(){return `<div class="product-tabs" role="group" aria-label="فیلتر حوزه راهکار">${categories.map(c=>`<button class="filter-button ${c.id==='all'?'active':''}" data-filter="${c.id}" aria-pressed="${c.id==='all'}">${c.title}</button>`).join('')}</div>`;}
function productCard(product){const cat=categories.find(c=>c.id===product.category);return `<article class="product-card" data-tone="${({risk:'amber',regulations:'amber',data:'teal',platforms:'teal'})[product.category]||'primary'}"><div class="card-visual"><span class="card-category">${cat.title}</span>${icon(product.icon)}</div><div class="card-body"><h3>${product.title}</h3><p>${product.description}</p><p class="print-audience" hidden>مخاطبان: ${product.audience}</p><div class="card-bottom"><span>${product.type}</span><a class="detail-button" href="/products/${product.id}/" data-product="${product.id}" aria-haspopup="dialog" aria-label="جزئیات ${product.title}">آشنایی با راهکار</a></div></div></article>`;}
function ecosystem(){return `<div class="ecosystem-interactive"><div class="ecosystem" aria-label="ارتباط سنهاب با ارکان صنعت بیمه"><svg class="ecosystem-lines" viewBox="0 0 540 380" preserveAspectRatio="none" fill="none" aria-hidden="true"><circle cx="270" cy="190" r="148" stroke="var(--teal)" stroke-dasharray="3 9"/><circle cx="270" cy="190" r="111" stroke="var(--line)"/><path d="M270 68V120M270 260V313M143 190H200M340 190H397" stroke="var(--teal)" stroke-width="1.3"/><circle cx="270" cy="94" r="3" fill="var(--amber)"/><circle cx="370" cy="190" r="3" fill="var(--amber)"/></svg><div class="eco-center"><strong>سنهاب</strong><span>نظارت و هدایت بیمه</span></div><button class="eco-node eco-top selected" data-eco="regulator" aria-pressed="true">${icon('building')}نهاد ناظر</button><button class="eco-node eco-right" data-eco="insurers" aria-pressed="false">${icon('layers')}شرکت‌های بیمه</button><button class="eco-node eco-left" data-eco="network" aria-pressed="false">${icon('network')}شبکه فروش و خدمات</button><button class="eco-node eco-bottom" data-eco="public" aria-pressed="false">${icon('people')}بیمه‌گذاران</button></div><div class="eco-info" aria-live="polite"><strong>${ecosystemRoles.regulator.name}</strong><p>${ecosystemRoles.regulator.description}</p></div></div>`;}
function careerBanner(){return `<section class="section"><div class="shell"><div class="career-banner"><div>${eyebrow('برای کسانی که اثر می‌سازند')}<h2>مسئله‌های بزرگ،<br>آدم‌های کنجکاو می‌خواهند.</h2></div><div><p>اینجا نرم‌افزار فقط چند خط کد نیست؛ بخشی از زیرساخت یک صنعت است. اگر دوست دارید نتیجه کارتان فراتر از صفحه نمایش دیده شود، با آمیتیس آشنا شوید.</p><a class="button" href="/careers/">کار در آمیتیس را بشناسید</a><span class="career-note">مهندسی نرم‌افزار · داده و هوش مصنوعی · زیرساخت · محصول</span></div></div></div></section>`;}
function homePage(){return `
<section class="hero"><div class="shell hero-inner"><div class="hero-copy">${eyebrow('آمیتیس؛ قلب تپنده صنعت بیمه')}<h1>زیرساختِ هوشمند،<br><em><span class="trust-word">اعتمادِ</span> یک صنعت.</em></h1><p>ما در راهبرد نگار آمیتیس، زیرساخت دیجیتال نظارت و هدایت صنعت بیمه را می‌سازیم؛ جایی که داده، فناوری و اعتماد به هم می‌رسند.</p><div class="hero-actions"><a class="button" href="/sanhab/">دنیای سنهاب را کشف کنید</a><a class="button secondary" href="/products/">محصولات و راهکارها</a></div><div class="hero-footnote">${icon('network')}توسعه، استقرار و پشتیبانی سامانه سنهاب</div></div><div class="hero-art"><img class="art-dark" src="/assets/crystal-network.svg" alt="بلور بنفش آمیتیست در مرکز شبکه‌ای از داده‌ها؛ تصویری از اتصال و اعتماد" width="700" height="700" fetchpriority="high"><img class="art-light" src="/assets/crystal-network-light.svg" alt="بلور بنفش آمیتیست در مرکز شبکه‌ای از داده‌ها؛ تصویری از اتصال و اعتماد" width="700" height="700" fetchpriority="high"><div class="orbit-tag tag-one">${icon('shield')}نظارت هوشمند</div><div class="orbit-tag tag-three">${icon('database')}داده‌های یکپارچه</div><div class="orbit-tag tag-two">${icon('network')}اتصال ارکان صنعت</div><span class="art-cross"></span><span class="orbit-caption" lang="en">THE DIGITAL CORE OF INSURANCE</span></div></div></section>
<section class="stakeholders" aria-label="مخاطبان آمیتیس"><div class="shell stakeholder-inner"><p>فناوری در خدمت<br>تمام ارکان صنعت بیمه</p><div class="stakeholder-list"><span class="stakeholder">${icon('building')}بیمه مرکزی</span><span class="stakeholder">${icon('layers')}شرکت‌های بیمه</span><span class="stakeholder">${icon('network')}شبکه فروش</span><span class="stakeholder">${icon('shield')}ارزیابان خسارت</span><span class="stakeholder">${icon('code')}کسب‌وکارهای بیمه‌ای</span></div></div></section>
<section class="section"><div class="shell"><div class="mission-head"><div>${eyebrow('تأثیری فراتر از یک نرم‌افزار')}<h2 class="section-title">فناوری ما، پشتِ صحنه است.<br>اثر آن، در سراسر صنعت.</h2></div><div><p class="section-intro">آمیتیس توسعه‌دهنده و پشتیبان سامانه سنهاب است؛ زیرساختی که داده‌ها و فرایندهای بیمه‌ای را به نظارت و تصمیم‌گیری پیوند می‌دهد. مسئولیت ما، ساختن و همراه ماندن با این زیرساخت است.</p><a class="text-link" href="/about/">داستان و مأموریت آمیتیس</a></div></div><div class="pillar-grid"><article class="pillar">${icon('database')}<div><h3>از داده تا تصمیم</h3><p>یکپارچگی اطلاعات و ابزارهای تحلیلی برای شناخت بهتر صنعت بیمه.</p></div></article><article class="pillar">${icon('shield')}<div><h3>توسعه و تداوم خدمت</h3><p>توسعه، استقرار و پشتیبانی از زیرساختی که صنعت به آن تکیه می‌کند.</p></div></article><article class="pillar">${icon('sparkles')}<div><h3>نوآوری با مسئله واقعی</h3><p>راهکارهایی برای ارزیابی ریسک، پاسخ‌گویی و دسترسی به دانش بیمه‌ای.</p></div></article></div></div></section>
<section class="section sanhab-section"><div class="shell sanhab-layout"><div class="sanhab-copy">${eyebrow('سنهاب؛ سامانه نظارت و هدایت بیمه')}<h2 class="section-title">یک هسته مشترک.<br>یک صنعتِ به‌هم‌پیوسته.</h2><p>برای شناخت صنعت بیمه، باید تصویر یکپارچه‌ای از آن داشت. سنهاب داده‌های بیمه‌ای را به هم پیوند می‌دهد تا نظارت، تحلیل و هدایت صنعت بر پایه اطلاعات انجام شود.</p><div class="sanhab-features"><span>${icon('check')}یکپارچگی داده‌های بیمه‌ای</span><span>${icon('check')}پشتیبانی از نظارت</span><span>${icon('check')}گزارش‌های تحلیلی</span><span>${icon('check')}ارتباط ارکان صنعت</span></div><a href="/sanhab/" class="text-link">سنهاب چگونه ارزش می‌آفریند؟</a></div>${ecosystem()}</div></section>
<section class="section product-section"><div class="shell"><div class="section-head"><div>${eyebrow('محصولات و راهکارهای آمیتیس')}<h2 class="section-title">برای چالش‌های امروزِ بیمه.</h2></div><a class="text-link" href="/products/">مشاهده همه راهکارها</a></div>${productTabs()}<div class="product-grid" data-products="home">${featuredProducts().map(productCard).join('')}</div></div></section>
${careerBanner()}`;}
function catalogPage(){return `${pageHero('فناوری، در پاسخ به یک نیاز واقعی.','راهکارهای آمیتیس برای ارزیابی ریسک، نظارت، دانش بیمه‌ای و توسعه نرم‌افزار. کاربرد و مخاطب هر راهکار را بررسی کنید.','محصولات و راهکارها')}<section class="page-content"><div class="shell"><h2 class="print-heading">کاتالوگ راهکارهای آمیتیس</h2><div class="catalog-toolbar"><div class="search-field"><label for="product-search" class="visually-hidden">جست‌وجو در محصولات</label>${icon('search')}<input type="search" id="product-search" placeholder="نام راهکار، کاربرد یا مخاطب..." autocomplete="off"></div><label class="visually-hidden" for="audience-filter">مخاطب راهکار</label><select id="audience-filter"><option value="all">همه مخاطبان</option><option value="regulator">نهاد ناظر</option><option value="insurers">شرکت‌های بیمه</option><option value="ecosystem">فعالان اکوسیستم بیمه</option><option value="internal">تیم داخلی آمیتیس</option></select><span class="results-meta" aria-live="polite" id="results-count">${faNumber(products.length)} راهکار</span></div>${productTabs()}<div class="product-grid catalog-grid" data-products="catalog">${products.map(productCard).join('')}</div><div class="catalog-bottom"><p>برای شناخت راهکار متناسب با نیاز سازمانتان، با ما گفت‌وگو کنید.</p><a class="button" href="/contact/?topic=product">گفت‌وگو درباره راهکارها</a><button class="button secondary" id="print-catalog">چاپ کاتالوگ</button></div></div></section>`;}
function sanhabPage(){return `${pageHero('سنهاب؛ زیرساختِ یک نگاه جامع.','سامانه نظارت و هدایت بیمه، نقطه پیوند داده‌های بیمه‌ای با نظارت و تصمیم‌گیری در سطح صنعت است. آمیتیس توسعه، استقرار و پشتیبانی این سامانه را بر عهده دارد.','دنیای سنهاب')}<section class="section"><div class="shell sanhab-layout"><div class="sanhab-copy">${eyebrow('چرا سنهاب اهمیت دارد؟')}<h2 class="section-title">اعتماد، به تصویرِ روشن<br>نیاز دارد.</h2><p>هر شرکت بیمه بخشی از تصویر صنعت را در اختیار دارد. یک زیرساخت مشترک، امکان جمع‌آوری و یکپارچه‌سازی این اطلاعات را فراهم می‌کند تا نهاد ناظر بتواند تصویری منسجم‌تر از عملکرد صنعت داشته باشد.</p><p style="margin-top:18px">ارزش سنهاب در اتصال همین تصویرهاست؛ از داده‌های بیمه‌ای تا گزارش‌های مورد نیاز نظارت و هدایت.</p></div>${ecosystem()}</div></section><section class="section sanhab-section"><div class="shell"><div class="section-head"><div>${eyebrow('از اطلاعات پراکنده تا بینش مشترک')}<h2 class="section-title">سه نقش، یک زیرساخت.</h2></div></div><div class="info-grid"><article class="info-card">${icon('database')}<h3>یکپارچگی اطلاعات</h3><p>گردآوری و استانداردسازی داده‌های بیمه‌ای برای شکل‌گیری یک تصویر مشترک از فعالیت‌های صنعت.</p></article><article class="info-card">${icon('search')}<h3>پشتیبانی از نظارت</h3><p>فراهم کردن اطلاعات مورد نیاز نهاد ناظر برای بررسی فعالیت‌ها و شناخت بهتر عملکرد صنعت بیمه.</p></article><article class="info-card">${icon('chart')}<h3>تحلیل و هدایت</h3><p>تبدیل داده‌های بیمه‌ای به گزارش و بینش تحلیلی برای پشتیبانی از تصمیم‌گیری و هدایت صنعت.</p></article></div></div></section><section class="section"><div class="shell"><div class="mission-head"><div>${eyebrow('آمیتیس، همراه زیرساخت')}<h2 class="section-title">ساختن، آغازِ مسئولیت ماست.</h2></div><p class="section-intro">توسعه یک سامانه ملی با نوشتن کد تمام نمی‌شود. آمیتیس در توسعه، استقرار، پشتیبانی و تکامل سنهاب همراه این زیرساخت است؛ مسئولیتی که دانش نرم‌افزار، داده، امنیت و شناخت صنعت بیمه را کنار هم می‌طلبد.</p></div><div class="subsection"><h2>پرسش‌های متداول</h2><div class="faq-list"><details><summary>سنهاب مخفف چیست؟</summary><p>سنهاب، نام کوتاه «سامانه نظارت و هدایت بیمه» است؛ سامانه‌ای برای یکپارچگی داده‌ها و پشتیبانی از نظارت و هدایت صنعت بیمه.</p></details><details><summary>نقش آمیتیس در سنهاب چیست؟</summary><p>شرکت راهبرد نگار آمیتیس مسئول توسعه، استقرار و پشتیبانی سامانه سنهاب است. این نقش، توسعه نرم‌افزار و همراهی فنی با زیرساخت را در بر می‌گیرد.</p></details><details><summary>اهمیت سنهاب برای بیمه‌گذاران چیست؟</summary><p>پیامد یکپارچگی اطلاعات و تقویت نظارت، پشتیبانی از شفافیت و اعتماد در صنعت بیمه است. ارزش این زیرساخت برای بیمه‌گذاران از همین مسیر شکل می‌گیرد.</p></details><details><summary>برای گفت‌وگو درباره نیازهای سازمانی از کجا شروع کنیم؟</summary><p>از صفحه «گفت‌وگو با ما» می‌توانید نیاز و زمینه همکاری را معرفی کنید. برای شناخت راهکارها نیز صفحه محصولات، کاربرد و مخاطب هر محصول را توضیح می‌دهد.</p></details></div></div></div></section>${careerBanner()}`;}
function boardSection(){return `<section class="section board-section" id="board" aria-labelledby="board-heading"><div class="shell"><div class="section-head"><div>${eyebrow('راهبری شرکت')}<h2 class="section-title" id="board-heading">اعضای هیئت‌مدیره</h2></div></div><div class="info-grid board-grid"><article class="board-member"><span class="board-monogram" aria-hidden="true">ح</span><div><h3>حمید بهزادی بخش</h3><p>مدیرعامل و نایب‌رئیس هیئت‌مدیره</p></div></article><article class="board-member"><span class="board-monogram" aria-hidden="true">م</span><div><h3>مهدیس نوروزی</h3><p>رئیس هیئت‌مدیره</p></div></article><article class="board-member"><span class="board-monogram" aria-hidden="true">م</span><div><h3>مهدی صابری</h3><p>عضو هیئت‌مدیره</p></div></article></div></div></section>`;}
function aboutPage(){return `${pageHero('پشتِ صحنه فناوری، در متنِ اعتماد.','راهبرد نگار آمیتیس، شرکت توسعه نرم‌افزار در صنعت بیمه؛ با مسئولیت توسعه، استقرار و پشتیبانی سامانه سنهاب.','درباره آمیتیس')}<section class="section"><div class="shell story-grid"><div>${eyebrow('ما چه می‌سازیم؟')}<h2 class="section-title" style="margin-bottom:23px">زیرساختی برای<br>دیدنِ تصویر بزرگ‌تر.</h2><p>صنعت بیمه از داده‌ها، تصمیم‌ها و ارتباط‌های به‌هم‌پیوسته ساخته شده است. ما در آمیتیس روی فناوری‌ای کار می‌کنیم که این ارتباط‌ها را پشتیبانی می‌کند؛ از زیرساخت سنهاب تا راهکارهای هوشمند بیمه‌ای.</p><p>شناخت مسائل صنعت در کنار تخصص نرم‌افزار، داده و زیرساخت، به کار ما معنا می‌دهد: ساختن ابزارهایی که در نظارت، تحلیل و ارائه خدمات بیمه‌ای کاربرد دارند.</p><a class="text-link" href="/sanhab/">نقش آمیتیس در سنهاب</a></div><div class="story-art"><img class="art-dark" src="/assets/crystal-network.svg" alt="بلور آمیتیست در مرکز شبکه داده‌های به‌هم‌پیوسته" width="420" height="420" loading="lazy"><img class="art-light" src="/assets/crystal-network-light.svg" alt="بلور آمیتیست در مرکز شبکه داده‌های به‌هم‌پیوسته" width="420" height="420" loading="lazy"></div></div></section><section class="section sanhab-section"><div class="shell"><div class="section-head"><div>${eyebrow('حوزه‌های فعالیت')}<h2 class="section-title">دانش فنی، با شناختِ صنعت.</h2></div></div><div class="info-grid"><article class="info-card">${icon('code')}<h3>توسعه و پشتیبانی نرم‌افزار</h3><p>توسعه، استقرار و تکامل سامانه‌های بیمه‌ای و همراهی فنی با زیرساخت سنهاب.</p></article><article class="info-card">${icon('brain')}<h3>داده و راهکارهای هوشمند</h3><p>ارزیابی ریسک، پاسخ‌گویی هوشمند، جست‌وجوی دانش بیمه‌ای و تحلیل رفتارهای غیرمتعارف.</p></article><article class="info-card">${icon('server')}<h3>زیرساخت و امنیت</h3><p>توجه به امنیت، پایداری و نیازهای عملیاتی در چرخه توسعه و پشتیبانی سامانه‌های صنعت.</p></article></div></div></section>${boardSection()}<section class="section"><div class="shell"><div class="mission-head"><div>${eyebrow('برای همه ارکان صنعت')}<h2 class="section-title">مسئله شما،<br>آغاز یک گفت‌وگوی فنی.</h2></div><div><p class="section-intro">از نهاد ناظر و شرکت‌های بیمه تا ارزیابان، کارگزاران و کسب‌وکارهای بیمه‌ای؛ کاربرد هر راهکار را بر اساس مخاطب آن معرفی کرده‌ایم تا نقطه شروع همکاری روشن باشد.</p><a class="button" href="/products/">شناخت محصولات آمیتیس</a></div></div></div></section>${careerBanner()}`;}
const careerAreas=[
 {title:'مهندسی نرم‌افزار',icon:'code',copy:'ساخت و تکامل سامانه‌هایی که بخشی از زیرساخت صنعت بیمه‌اند؛ با مسئله‌های واقعی در طراحی و توسعه نرم‌افزار.'},
 {title:'داده و هوش مصنوعی',icon:'brain',copy:'کار در نقطه تلاقی دانش بیمه‌ای، تحلیل داده و هوش مصنوعی؛ از ارزیابی ریسک تا دستیارهای هوشمند.'},
 {title:'زیرساخت و امنیت',icon:'server',copy:'همراهی با نیازهای عملیاتی سامانه‌ها و توجه به پایداری، امنیت و تداوم خدمت در زیرساخت‌های بیمه‌ای.'},
 {title:'محصول و تحلیل کسب‌وکار',icon:'layers',copy:'فهم نیازهای ارکان صنعت و تبدیل آن‌ها به مسئله‌های روشن، مسیرهای اجرایی و تجربه‌های کاربردی.'}
];
function careersPage(){return `${pageHero('کدی که می‌نویسی، اثری که می‌ماند.','کار در آمیتیس، روبه‌رو شدن با مسئله‌هایی است که از یک محصول فراتر می‌روند. اینجا فناوری با مقیاس و مسئولیت یک صنعت پیوند دارد.','کار در آمیتیس',`<div class="hero-actions"><a class="button" href="/contact/?topic=careers">درخواست همکاری</a><a class="button secondary" href="#career-areas">آشنایی با حوزه‌های همکاری</a></div>`)}<section class="section"><div class="shell"><div class="section-head"><div>${eyebrow('چرا اینجا؟')}<h2 class="section-title">معنای کار، در مسئله‌ای است<br>که حل می‌کنی.</h2></div></div><div class="career-principles"><div><h3>مقیاسِ یک صنعت</h3><p>روی زیرساخت و راهکارهایی کار کنید که با ارکان مختلف صنعت بیمه در ارتباط‌اند.</p></div><div><h3>چالش‌های چندرشته‌ای</h3><p>نرم‌افزار، داده، امنیت و دانش بیمه در حل یک مسئله کنار هم قرار می‌گیرند.</p></div><div><h3>اثرِ قابل توضیح</h3><p>کاربرد محصول را در یک نیاز واقعی ببینید؛ از نظارت و ریسک تا دسترسی به دانش.</p></div></div></div></section><section class="section sanhab-section" id="career-areas"><div class="shell"><div class="section-head"><div>${eyebrow('حوزه‌های تخصصی')}<h2 class="section-title">مسیر تو کدام است؟</h2></div></div><p class="career-statement">با حوزه‌های همکاری آشنا شوید و سوابق خود را برای بررسی امکان همکاری معرفی کنید.</p><div class="role-list">${careerAreas.map(area=>`<article class="role-item">${icon(area.icon)}<h3>${area.title}</h3><p>${area.copy}</p><a class="text-link" href="/contact/?topic=careers&amp;area=${encodeURIComponent(area.title)}">درخواست همکاری در این حوزه</a></article>`).join('')}</div></div></section><section class="section"><div class="shell"><div class="story-grid"><div>${eyebrow('پیش از شروع، بیشتر بشناس')}<h2 class="section-title" style="margin-bottom:22px">بدان قرار است<br>برای چه چیزی بسازی.</h2><p>پیشنهاد می‌کنیم پیش از معرفی خودتان، نقش سنهاب و راهکارهای آمیتیس را ببینید. شناخت مأموریت شرکت، به یک گفت‌وگوی دقیق‌تر درباره علایق و تجربه شما کمک می‌کند.</p><a class="text-link" href="/products/">آشنایی با مسئله‌ها و محصولات</a></div><div class="info-card">${icon('pin')}<h3>محل شرکت</h3><p>تهران، پارک فناوری پردیس، نوآوری ۳، پلاک ۳۸</p><p style="margin-top:15px">حوزه تخصصی و تجربه مرتبط را در فرم درخواست همکاری بنویسید و فایل رزومه را همان‌جا بارگذاری کنید.</p></div></div><div class="career-end"><div><h2>رزومه تو، آغاز یک گفت‌وگو.</h2><p>درباره تجربه‌ها، علاقه‌ها و مسئله‌هایی که دوست داری حل کنی برایمان بنویس.</p></div><a class="button" href="/contact/?topic=careers">درخواست همکاری</a></div></div></section>`;}
function contactPage(query = '') {
 const params = new URLSearchParams(query);
 const career = params.get('topic') === 'careers';
 const product = params.get('topic') === 'product' && !career;
 return `
  ${pageHero('گفت‌وگو، نقطه شروعِ همکاری است.','درباره نیاز سازمانتان، راهکارهای بیمه‌ای یا علاقه‌تان به همکاری با آمیتیس برای ما بنویسید.','گفت‌وگو با ما')}
  <section class="page-content"><div class="shell contact-grid">
   <div class="contact-details">
    <div class="contact-detail"><h2>ارتباط با آمیتیس</h2><a href="mailto:info@ameetis.ir" dir="ltr">info@ameetis.ir</a><a class="company-phone" href="tel:021966237000" dir="ltr" aria-label="تلفن شرکت آمیتیس 021966237000">021966237000</a></div>
    <div class="contact-detail"><h2>نشانی شرکت</h2><p>تهران، پارک فناوری پردیس<br>نوآوری ۳، پلاک ۳۸</p></div>
   </div>
   <form id="contact-form" class="contact-form" action="/send-message.php" method="post" enctype="multipart/form-data">
    <h2>برای ما بنویسید</h2>
    <div class="form-row">
     <div class="field"><label for="full-name">نام و نام خانوادگی *</label><input id="full-name" name="name" autocomplete="name" maxlength="120" required></div>
     <div class="field"><label for="email">ایمیل *</label><input type="email" id="email" name="email" dir="ltr" autocomplete="email" maxlength="200" required></div>
    </div>
    <div class="form-row">
     <div class="field"><label for="phone">شماره تماس *</label><input type="tel" id="phone" name="phone" dir="ltr" autocomplete="tel" maxlength="32" required></div>
     <div class="field"><label for="organization">نام سازمان یا حوزه تخصصی</label><input id="organization" name="organization" autocomplete="organization" maxlength="180"></div>
    </div>
    <div class="field"><label for="subject">موضوع گفت‌وگو</label><select id="subject" name="subject">
     <option value="همکاری سازمانی">همکاری سازمانی</option>
     <option value="آشنایی با محصولات" ${product?'selected':''}>آشنایی با محصولات</option>
     <option value="درخواست همکاری" ${career?'selected':''}>درخواست همکاری</option>
     <option value="سایر موضوعات">سایر موضوعات</option>
    </select></div>
    <div class="field" id="resume-field"><label for="resume">فایل رزومه (برای درخواست همکاری)</label><input type="file" id="resume" name="resume" accept=".pdf,.docx" aria-describedby="resume-hint"><small id="resume-hint">PDF یا DOCX، حداکثر ۵ مگابایت</small></div>
    <div class="field"><label for="message">پیام شما *</label><textarea id="message" name="message" rows="5" minlength="10" maxlength="6000" required></textarea></div>
    <button class="button" type="submit">ارسال پیام</button>
    <p class="form-feedback" id="contact-feedback" role="status" aria-live="polite" ${params.get('sent')==='1'?'data-state="success"':''}>${params.get('sent')==='1'?'پیام شما ثبت شد.':''}</p>
   </form>
  </div></section>`;
}
function productDetailHTML(product,inDialog=false){return `<span class="dialog-category">${categories.find(c=>c.id===product.category).title} · ${product.type}</span><h2 id="${inDialog?'dialog-title':'product-title'}">${product.fullTitle}</h2><p>${product.detail}</p><div class="dialog-meta"><h3>مخاطبان راهکار</h3><p>${product.audience}</p></div><ul class="dialog-outcomes">${product.outcomes.map(x=>`<li>${x}</li>`).join('')}</ul>${product.internal?'<p class="dialog-note">این محیط برای استفاده داخلی آمیتیس توسعه یافته است.</p>':''}<div class="dialog-actions"><a class="button" href="/contact/?topic=product&amp;product=${encodeURIComponent(product.fullTitle)}">${product.internal?'گفت‌وگو با آمیتیس':'گفت‌وگو درباره این راهکار'}</a><a class="button secondary" href="/products/">همه راهکارها</a></div>`;}
function productPage(product){return `${pageHero(product.title,product.description,'محصولات و راهکارها')}<section class="page-content"><div class="shell" style="max-width:850px"><article class="info-card" style="padding:40px">${productDetailHTML(product)}</article></div></section>`;}
const articleEntries = typeof module !== 'undefined' && module.exports
 ? require('./articles.js')
 : insuranceArticles;

function articlesPage(){
 const cards = articleEntries.map(item => `
   <article class="info-card article-card">
     <p class="article-topic">${item.topic}</p>
     <h2><a href="/articles/${item.slug}/">${item.title}</a></h2>
     <p>${item.summary}</p>
   </article>`).join('');
 return `${pageHero('مقالات صنعت بیمه','مفاهیم و مقررات بیمه به زبان روشن، همراه با منابع برای مطالعه بیشتر.','مقالات')}<section class="page-content"><div class="shell info-grid">${cards}</div></section>`;
}

function articlePage(item){
 const sources = item.sources.map(([label, href]) => `<li><a href="${escapeHTML(href)}">${escapeHTML(label)}</a></li>`).join('');
 return `
   <article>
     <header class="page-hero"><div class="shell">
       <nav class="breadcrumbs" aria-label="مسیر صفحه"><a href="/">خانه</a><span aria-hidden="true">/</span><a href="/articles/">مقالات</a></nav>
       ${eyebrow(item.topic)}
       <h1>${item.title}</h1><p class="lede">${item.summary}</p>
     </div></header>
     <div class="shell page-content article-content">
       ${item.body}
       <section class="article-sources" aria-labelledby="article-sources-heading">
         <h2 id="article-sources-heading">منابع</h2><ul>${sources}</ul>
       </section>
       <a class="text-link" href="/articles/">بازگشت به مقالات</a>
     </div>
   </article>`;
}

function renderPage(path,query=''){
 const segments=path.split('/').filter(Boolean),route=segments[0]||'home';let title='آمیتیس | زیرساخت اعتماد صنعت بیمه',description='راهبرد نگار آمیتیس؛ توسعه‌دهنده و پشتیبان سامانه سنهاب و راهکارهای هوشمند صنعت بیمه.',html;
 if(route==='home')html=homePage();
 else if(route==='products'&&segments[1]){const p=products.find(p=>p.id===segments[1]);if(p){html=productPage(p);title=p.title+' | آمیتیس';description=p.description;}}
 else if(route==='products'){html=catalogPage();title='محصولات و راهکارها | آمیتیس';description='راهکارهای آماده آمیتیس برای ارزیابی ریسک، نظارت، هوش مصنوعی، مقررات بیمه و توسعه نرم‌افزار.';}
 else if(route==='sanhab'){html=sanhabPage();title='سنهاب؛ سامانه نظارت و هدایت بیمه | آمیتیس';description='سنهاب چیست و چه نقشی در نظارت و هدایت صنعت بیمه دارد؟ با نقش آمیتیس در توسعه، استقرار و پشتیبانی سنهاب آشنا شوید.';}
 else if(route==='articles' && segments.length===1){html=articlesPage();title='مقالات صنعت بیمه | آمیتیس';description='مقالات آموزشی درباره بیمه اتکایی، شبکه فروش و وظایف بیمه مرکزی ایران.';}
 else if(route==='articles' && segments.length===2){
  const item=articleEntries.find(entry=>entry.slug===segments[1]);
  if(item){html=articlePage(item);title=item.title+' | آمیتیس';description=item.summary;}
 }
 else if(route==='about'){html=aboutPage();title='درباره راهبرد نگار آمیتیس';}
 else if(route==='careers'){html=careersPage();title='کار در آمیتیس | فناوری در مقیاس صنعت بیمه';description='حوزه‌های همکاری در آمیتیس؛ مهندسی نرم‌افزار، داده و هوش مصنوعی، زیرساخت و امنیت، محصول و تحلیل کسب‌وکار.';}
 else if(route==='contact'){html=contactPage(query);title='تماس و همکاری | راهبرد نگار آمیتیس';description='ارتباط با راهبرد نگار آمیتیس در پارک فناوری پردیس؛ همکاری سازمانی، آشنایی با محصولات و معرفی سوابق.';}
 if(!html){html='<section class="not-found shell"><h1>این صفحه پیدا نشد.</h1><p>از صفحه اصلی یا فهرست محصولات، مسیرتان را ادامه دهید.</p><a class="button" href="/">بازگشت به خانه</a></section>';title='صفحه پیدا نشد | آمیتیس';}
 return {html,title,description};
}
function initializeContactForm(form) {
 const subject = form.elements.namedItem('subject');
 const resume = form.elements.namedItem('resume');
 const feedback = document.getElementById('contact-feedback');
 const submit = form.querySelector('button[type="submit"]');
 function syncResume() {
  const careerRequest = subject.value === 'درخواست همکاری';
  document.getElementById('resume-field').hidden = !careerRequest;
  resume.disabled = !careerRequest;
  resume.required = careerRequest;
  if (!careerRequest) resume.value = '';
 }
 subject.addEventListener('change', syncResume);
 syncResume();
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  feedback.textContent = '';
  try {
   const response = await fetch(form.action, {
    method: 'POST',
    headers: {'Accept': 'application/json'},
    body: new FormData(form)
   });
   const result = await response.json();
   if (response.status !== 201 && response.ok) throw new Error('Unexpected response');
   feedback.dataset.state = response.status === 201 ? 'success' : 'error';
   feedback.textContent = result.message;
   if (response.status === 201) {
    form.reset();
    syncResume();
   }
  } catch {
   feedback.dataset.state = 'error';
   feedback.textContent = 'ثبت پیام ممکن نشد. لطفاً دوباره تلاش کنید یا با شماره شرکت تماس بگیرید.';
  } finally {
   submit.disabled = false;
  }
 });
}
function init(){
 const path=location.pathname,main=document.getElementById('main'),page=renderPage(path,location.search);main.innerHTML=page.html;document.title=page.title;
 document.querySelector('meta[name="description"]').content=page.description;
 document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',path.startsWith('/'+a.dataset.nav)));
 document.getElementById('copyright-year').textContent=new Intl.DateTimeFormat('fa-IR',{year:'numeric'}).format(new Date());
 const menuButton=document.querySelector('.menu-toggle'),mobileNav=document.getElementById('mobile-nav');
 menuButton.addEventListener('click',()=>{const expanded=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!expanded));menuButton.setAttribute('aria-label',expanded?'باز کردن منو':'بستن منو');mobileNav.hidden=expanded;});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','باز کردن منو');mobileNav.hidden=true;menuButton.focus();}});
 document.querySelectorAll('[data-eco]').forEach(button=>button.addEventListener('click',()=>{const component=button.closest('.ecosystem-interactive');component.querySelectorAll('[data-eco]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button));});const role=ecosystemRoles[button.dataset.eco];component.querySelector('.eco-info').innerHTML=`<strong>${role.name}</strong><p>${role.description}</p>`;}));
 let filter='all',search='',audience='all';
 const normalize=s=>s.normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
 function updateProducts(){const grid=document.querySelector('[data-products]');if(!grid)return;let shown=products.filter(p=>(filter==='all'||p.category===filter)&&(audience==='all'||p.audienceKeys.includes(audience))&&(!search||normalize([p.title,p.fullTitle,p.description,p.audience,p.type].join(' ')).includes(search)));if(grid.dataset.products==='home')shown=filter==='all'?featuredProducts():shown.slice(0,3);grid.innerHTML=shown.length?shown.map(productCard).join(''):'<div class="empty-state"><h3>راهکاری با این مشخصات پیدا نشد.</h3><p>عبارت دیگری را امتحان کنید یا فیلترها را بردارید.</p><button class="button secondary" data-reset>پاک کردن فیلترها</button></div>';const count=document.getElementById('results-count');if(count)count.textContent=faNumber(shown.length)+' راهکار';}
 document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});updateProducts();}));
 const searchInput=document.getElementById('product-search');if(searchInput)searchInput.addEventListener('input',()=>{search=normalize(searchInput.value);updateProducts();});
 const audienceSelect=document.getElementById('audience-filter');if(audienceSelect)audienceSelect.addEventListener('change',()=>{audience=audienceSelect.value;updateProducts();});
 const dialog=document.getElementById('product-dialog');let dialogOpener;
 function closeDialog(){dialog.close();document.body.style.overflow='';if(dialogOpener?.isConnected)dialogOpener.focus();}
 document.querySelector('.dialog-close').addEventListener('click',closeDialog);
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
 document.addEventListener('click',e=>{const opener=e.target.closest('[data-product]');if(opener&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();const product=products.find(p=>p.id===opener.dataset.product);if(!product)return;dialogOpener=opener;document.getElementById('dialog-content').innerHTML=productDetailHTML(product,true);dialog.showModal();document.body.style.overflow='hidden';}if(e.target.closest('[data-reset]')){filter='all';search='';audience='all';if(searchInput)searchInput.value='';if(audienceSelect)audienceSelect.value='all';document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter==='all');b.setAttribute('aria-pressed',String(b.dataset.filter==='all'));});updateProducts();}});
 const printButton=document.getElementById('print-catalog');if(printButton)printButton.addEventListener('click',()=>{const grid=document.querySelector('[data-products]'),oldHTML=grid.innerHTML;grid.innerHTML=products.map(productCard).join('');window.print();grid.innerHTML=oldHTML;});
 const contactForm = document.getElementById('contact-form');
 if (contactForm) initializeContactForm(contactForm);
 if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView();}
}
let toastTimeout;
function showToast(message){const toast=document.querySelector('.toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>toast.classList.remove('show'),3500);}
if(typeof module!=='undefined'&&module.exports)module.exports={products,renderPage};
else init();
