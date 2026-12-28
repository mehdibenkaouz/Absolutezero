const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const dialog = $('dialog'), video = $('video'), photo = $('dialog img');
const shot = $('.shot'), tabs = all('.choices button');
const texts = all('[data-t]');
const translations = {
 it: texts.map(node => node.textContent),
 en: ['Contact','Software for Windows and Linux','Shifts, service calls, accounts. Open your everyday apps and manage updates in one place.','Request the launcher','Discover Flow','Watch the video','Shift planning','Who can cover tomorrow’s shift?','Record an absence and find a replacement. Flow checks availability, rest periods and your team’s rules.','Install Flow','Try in browser','Inside Flow','Weekly shifts','Overview','Rules and rest periods','Pricing and terms','Let’s talk.','One Launcher is being prepared for Windows and Linux. Ask us about availability, including USB installation.','Ask about availability','Back to top','Open video ↗'],
 fr: ['Contact','Logiciels pour Windows et Linux','Plannings, interventions, comptes. Ouvrez vos applications et gérez leurs mises à jour au même endroit.','Demander le lanceur','Découvrir Flow','Voir la vidéo','Gestion des horaires','Qui peut assurer le service de demain ?','Signalez une absence et trouvez un remplaçant. Flow tient compte des disponibilités, des temps de repos et des règles de votre équipe.','Installer Flow','Essayer en ligne','Dans Flow','Planning de la semaine','Vue d’ensemble','Règles et repos','Tarifs et conditions','Parlons-en.','One Launcher est en préparation pour Windows et Linux. Contactez-nous pour connaître sa disponibilité, y compris sur clé USB.','Nous contacter','Haut de page','Ouvrir la vidéo ↗'],
 es: ['Contacto','Software para Windows y Linux','Turnos, intervenciones, cuentas. Abre tus aplicaciones y gestiona las actualizaciones desde un solo lugar.','Solicitar el lanzador','Conoce Flow','Ver el vídeo','Planificación de turnos','¿Quién cubre el turno de mañana?','Registra una ausencia y busca un sustituto. Flow tiene en cuenta la disponibilidad, los descansos y las reglas de tu equipo.','Instalar Flow','Probar en línea','Dentro de Flow','Turnos de la semana','Vista general','Reglas y descansos','Precios y condiciones','Hablemos.','Estamos preparando One Launcher para Windows y Linux. Escríbenos para conocer la disponibilidad, también en memoria USB.','Consultar disponibilidad','Volver arriba','Abrir el vídeo ↗'],
 ar: ['تواصل معنا','برامج لنظامي Windows وLinux','المناوبات ومهام الصيانة والحسابات. افتح تطبيقاتك اليومية وأدر تحديثاتها من مكان واحد.','اطلب المشغّل','اكتشف Flow','شاهد الفيديو','تخطيط المناوبات','من يغطي مناوبة الغد؟','سجّل الغياب واعرف من يمكنه تغطية المناوبة. يراعي Flow أوقات التوفر والراحة وقواعد فريقك.','تثبيت Flow','جرّب في المتصفح','داخل Flow','مناوبات الأسبوع','نظرة عامة','القواعد وفترات الراحة','الأسعار والشروط','لنتحدث.','نعمل على تجهيز One Launcher لنظامي Windows وLinux. تواصل معنا لمعرفة موعد توفره وإمكانية تثبيته من ذاكرة USB.','استفسر عن التوفر','إلى الأعلى','افتح الفيديو ↗'],
 zh: ['联系我们','适用于 Windows 和 Linux','排班、现场服务、账目。在同一个地方打开日常应用并管理更新。','咨询启动器','了解 Flow','观看视频','班次安排','谁能顶替明天的班次？','登记缺勤，查看谁可以代班。Flow 会考虑员工的可用时间、休息时间和团队规则。','安装 Flow','在浏览器中体验','探索 Flow','每周排班','工作概览','规则和休息时间','价格和条款','联系我们','One Launcher 的 Windows 和 Linux 版本正在筹备中。请联系我们了解发布日期和 U 盘安装方式。','咨询上市时间','返回顶部','打开视频 ↗'],
 ja: ['お問い合わせ','Windows・Linux 対応ソフト','シフト、訪問作業、会計。毎日使うアプリの起動と更新を一か所で管理できます。','入手方法を確認','Flow を見る','動画を見る','シフト管理','明日のシフトを代われるのは誰？','欠勤を登録すると、代わりに入れる人が分かります。Flow は勤務可能な時間や休息時間、チームのルールを考慮します。','Flow をインストール','ブラウザで試す','Flow の画面','週間シフト','ダッシュボード','ルールと休息時間','料金と条件','ご相談ください','One Launcher は Windows と Linux 向けに準備中です。提供時期や USB メモリでの導入についてはお問い合わせください。','提供時期を問い合わせる','ページ上部へ','動画を開く ↗']
};
const languages = $('select');
function translate(code) {
  if (!Object.hasOwn(translations, code)) code = 'it';
  document.documentElement.lang = languages.value = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  texts.forEach((node,i) => {node.textContent = translations[code][i]});
  $('.shot img').alt = tabs.find(t => t.getAttribute('aria-pressed') === 'true').textContent;
  $('.close').ariaLabel = {it:'Chiudi',en:'Close',fr:'Fermer',es:'Cerrar',ar:'إغلاق',ja:'閉じる',zh:'关闭'}[code];
}
languages.onchange = () => {
  translate(languages.value);
  try { localStorage.setItem('az-locale',languages.value) } catch {}
};
let preference;
try { preference = localStorage.getItem('az-locale') } catch {}
translate(preference || navigator.language.split('-')[0]);
for(const tab of tabs) tab.onclick = () => {
  for(const item of tabs) item.setAttribute('aria-pressed',String(item === tab));
  $('.shot img').alt = tab.textContent;
  $('.shot img').src = shot.dataset.picture = 'flow/screenshots/'+tab.dataset.file+'.png';
};
for(const button of all('[data-picture]')) button.onclick = () => {
  photo.src = button.dataset.picture;
  photo.alt = button.querySelector('img').alt;
  photo.hidden = false;
  dialog.showModal();
};
$('.film').onclick = () => {
  video.hidden = $('.fallback').hidden = false;
  video.src = $('.fallback').href;
  dialog.showModal();
  video.play().catch(()=>{});
};
dialog.onclick = e => { if(e.target === dialog) dialog.close() };
dialog.onclose = () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
  photo.hidden = video.hidden = $('.fallback').hidden = true;
};
