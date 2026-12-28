const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const dialog = $('dialog'), video = $('video'), photo = $('dialog img');
const shot = $('.shot'), tabs = all('details'), stage = $('.stage');
const texts = all('[data-t]');
const captionIndex = texts.findIndex(node => node.dataset.t === 'caption');
const translations = {
 it: texts.map(node => node.textContent),
 en: ['Apps','Contact','Available for Windows and Linux · x64','Choose the apps your business needs. One Launcher lets you install, open and update them in one window.','Download for Windows x64','Linux x64 · AppImage','The Windows installer has no Authenticode signature. Windows may show a warning.','Version 0.4.0 · One Launcher only (~6 MB), no pre-installed apps.','Explore apps','What do you need to do?','Plan shifts','Someone called in sick? Check who can cover the shift based on availability and rest periods.','Explore Flow and try the demo','Track a repair','Look up estimates, parts and service history for each item from check-in to collection.','Plan service calls','Review upcoming visits, log hours and materials and prepare a report for your customer.','Check payments','Compare XML invoices with CSV bank transactions to spot possible duplicate payments and missing refunds.','Flow · Weekly schedule with sample data','Video','More than one PC?','For offline USB installation or inquiries about apps for your business, write to Mehdi with the apps and operating system you use.','Back to top','Open video ↗'],
 de: ['Apps','Kontakt','Verfügbar für Windows und Linux · x64','Wählen Sie die passenden Apps für Ihren Betrieb. Mit One Launcher installieren, öffnen und aktualisieren Sie diese in einem Fenster.','Für Windows x64 herunterladen','Linux x64 · AppImage','Das Windows-Installationsprogramm hat keine Authenticode-Signatur. Windows zeigt möglicherweise eine Warnung an.','Version 0.4.0 · Nur One Launcher (~6 MB), keine vorinstallierten Apps.','Apps ansehen','Was möchten Sie erledigen?','Schichten planen','Jemand fällt aus? Sehen Sie nach, wer unter Berücksichtigung von Verfügbarkeit und Ruhezeiten einspringen kann.','Flow ansehen und Demo testen','Reparaturen verfolgen','Von der Annahme bis zur Abholung finden Sie für jedes Gerät den Kostenvoranschlag, die Ersatzteile und den Reparaturverlauf.','Einsätze planen','Prüfen Sie die Termine des Tages, erfassen Sie Arbeitszeit und Material und erstellen Sie den Einsatzbericht.','Zahlungen prüfen','Vergleichen Sie XML-Rechnungen und Bankumsätze im CSV-Format, um mögliche Doppelzahlungen und fehlende Erstattungen zu finden.','Flow · Wochenplan mit Beispieldaten','Video','Mehrere PCs?','Für die Offline-Installation per USB-Stick oder Fragen zu den Anwendungen schreiben Sie Mehdi, welche Apps und welches Betriebssystem Sie nutzen.','Nach oben','Video öffnen ↗'],
 fr: ['Applications','Contact','Disponible pour Windows et Linux · x64','Choisissez les applications utiles à votre activité. One Launcher permet de les installer, de les ouvrir et de les mettre à jour dans une seule fenêtre.','Télécharger pour Windows x64','Linux x64 · AppImage','Le programme d’installation Windows ne porte pas de signature Authenticode. Windows peut afficher un avertissement.','Version 0.4.0 · One Launcher uniquement (~6 Mo), aucune application préinstallée.','Voir les applications','Que voulez-vous faire ?','Organiser les horaires','Un collègue est absent ? Trouvez un remplaçant selon les disponibilités et les temps de repos.','Découvrir Flow et essayer la démo','Suivre une réparation','Retrouvez le devis, les pièces et l’historique des réparations de chaque article, du dépôt au retrait.','Planifier les interventions','Consultez les visites du jour, notez les heures et les matériaux et préparez le rapport pour le client.','Vérifier les paiements','Comparez les factures XML aux relevés bancaires CSV pour détecter les éventuels doublons et remboursements manquants.','Flow · Planning hebdomadaire avec données fictives','Vidéo','Plusieurs PC ?','Pour une installation hors ligne sur clé USB ou des renseignements sur les applications, indiquez à Mehdi les applications souhaitées et votre système d’exploitation.','Haut de page','Ouvrir la vidéo ↗'],
 es: ['Aplicaciones','Contacto','Disponible para Windows y Linux · x64','Elige las aplicaciones que necesita tu negocio. One Launcher te permite instalarlas, abrirlas y actualizarlas desde una sola ventana.','Descargar para Windows x64','Linux x64 · AppImage','El instalador de Windows no tiene firma Authenticode. Windows puede mostrar una advertencia.','Versión 0.4.0 · Solo One Launcher (~6 MB), sin aplicaciones preinstaladas.','Ver aplicaciones','¿Qué necesitas hacer?','Organizar turnos','¿Falta un compañero? Comprueba quién puede cubrir su turno según la disponibilidad y los descansos.','Descubre Flow y prueba la demo','Seguir una reparación','Consulta el presupuesto, los repuestos y el historial de cada artículo desde la entrega hasta la recogida.','Planificar visitas','Consulta las visitas del día, registra horas y materiales y prepara el informe para el cliente.','Verificar pagos','Compara facturas XML y movimientos bancarios CSV para detectar posibles pagos duplicados y reembolsos pendientes.','Flow · Plan semanal con datos de ejemplo','Vídeo','¿Varios equipos?','Para instalación sin conexión mediante USB o consultas sobre las aplicaciones, indica a Mehdi qué programas te interesan y qué sistema operativo utilizas.','Volver arriba','Abrir el vídeo ↗'],
 ar: ['التطبيقات','اتصل بنا','متاح لنظامي Windows وLinux · x64','اختر التطبيقات التي تحتاج إليها في عملك. يتيح لك One Launcher تثبيتها وفتحها وتحديثها من نافذة واحدة.','تنزيل لنظام Windows x64','Linux x64 · AppImage','مثبّت Windows غير موقّع بتوقيع Authenticode. قد يعرض Windows تحذيرًا.','الإصدار 0.4.0 · يتضمن One Launcher فقط (~6 ميغابايت)، دون تطبيقات مثبّتة مسبقًا.','استكشف التطبيقات','ما المهمة التي تريد إنجازها؟','تنظيم المناوبات','غاب زميل؟ تحقق ممن يمكنه تغطية المناوبة حسب التوفر وفترات الراحة.','اكتشف Flow وجرّب العرض','متابعة الإصلاحات','راجع عرض السعر وقطع الغيار وسجل الإصلاحات لكل جهاز من الاستلام إلى التسليم.','تخطيط الزيارات','راجع زيارات اليوم وسجّل الساعات والمواد وأعدّ تقرير العميل.','مراجعة المدفوعات','قارن فواتير XML بالحركات المصرفية بصيغة CSV لرصد المدفوعات المكررة المحتملة والمبالغ التي لم تُسترد.','Flow · جدول أسبوعي ببيانات توضيحية','فيديو','هل تستخدم عدة أجهزة؟','للتثبيت دون اتصال عبر ذاكرة USB أو للاستفسار عن التطبيقات المناسبة لنشاطك، راسل مهدي مع ذكر التطبيقات المطلوبة ونظام التشغيل.','إلى الأعلى','افتح الفيديو ↗'],
 zh: ['应用','联系我们','现已支持 Windows 和 Linux · x64','选择适合您业务的应用。使用 One Launcher，在同一个窗口中安装、打开和更新这些应用。','下载 Windows x64 版','Linux x64 · AppImage','Windows 安装程序没有 Authenticode 签名。Windows 可能会显示警告。','版本 0.4.0 · 仅含 One Launcher（约 6 MB），无预装应用。','浏览应用','您需要完成什么工作？','安排班次','同事缺勤了？根据员工的可用时间和休息时间查看谁能代班。','了解 Flow 并试用演示版','跟进维修','从接收到取件，查看每件物品的报价、零件和维修记录。','安排上门服务','查看当天行程，记录工时和材料，并为客户准备服务报告。','核对付款','对比 XML 发票和 CSV 银行流水，查找可能重复的付款和未到账的退款。','Flow · 使用示例数据的周排班表','视频','需要在多台电脑上使用？','如需通过 U 盘离线安装或咨询适合您业务的应用，请发邮件告诉 Mehdi 您感兴趣的应用和操作系统。','返回顶部','打开视频 ↗'],
 ja: ['アプリ','お問い合わせ','Windows・Linux（x64）対応','仕事に必要なアプリを選び、One Launcher の画面からインストール、起動、更新ができます。','Windows x64 版をダウンロード','Linux x64 · AppImage','Windows インストーラーには Authenticode 署名がありません。Windows が警告を表示する場合があります。','バージョン 0.4.0 · One Launcher 本体のみ（約 6 MB）、事前同梱アプリなし。','アプリを見る','どんな作業をしますか？','シフトを組む','急な欠勤があったら、勤務可能時間と休息時間から代わりに入れる人を確認できます。','Flow の詳細とデモを見る','修理の進捗を確認する','受付から引き渡しまで、品物ごとの見積もり、部品、修理履歴を確認できます。','訪問作業を計画する','当日の訪問予定を確認し、作業時間と材料を記録してお客様向けの報告書を作成します。','支払いを確認する','XML 請求書と CSV 銀行取引明細を照合し、二重払いや返金漏れの可能性を確認します。','Flow · サンプルデータで見る週間シフト','動画','複数のパソコンでご利用ですか？','USB メモリでのオフライン導入や各アプリのご相談は、ご希望のアプリと OS を添えて Mehdi にご連絡ください。','ページ上部へ','動画を開く ↗']
};
const languages = $('select');
const compact = matchMedia('(max-width:760px)');
const files = ['turni','Workshop','Intervention','Recovery'];
function show(tab) {
  const idx = tabs.indexOf(tab);
  if(idx<0) return;
  const img = shot.querySelector('img');
  img.alt = tab.querySelector('small').textContent;
  img.width = idx ? 1140 : 1398;
  img.height = idx ? 820 : 676;
  const file=files[idx]+'.png';
  if(shot.dataset.picture!==file) img.src = shot.dataset.picture = file;
  $('[data-t="caption"]').textContent = idx ? img.alt+' · '+tab.querySelector('summary span').textContent : translations[languages.value][captionIndex];
  $('.film').hidden = idx!==0;
  const host = compact.matches ? tab : $('.gallery');
  if(stage.parentElement!==host) host.append(stage);
}
const contactText = {
  it:'Chiedi informazioni su %', en:'Ask about %', de:'Informationen zu % anfragen',
  fr:'Se renseigner sur %', es:'Consultar sobre %', ar:'استفسر عن %', ja:'% について問い合わせる', zh:'咨询 %'
};
const linuxHelp = {
  it: $('#linux-note span').textContent,
  en: 'Allow execution in the AppImage file properties, then open it. If FUSE 2 is missing, choose the package for your distribution.',
  de: 'Erlaube in den Dateieigenschaften das Ausführen des AppImage und öffne es. Ohne FUSE 2 nutze das Paket deiner Distribution.',
  fr: 'Autorisez l’exécution dans les propriétés du fichier AppImage, puis ouvrez-le. Sans FUSE 2, choisissez le paquet de votre distribution.',
  es: 'Permite la ejecución en las propiedades del archivo AppImage y ábrelo. Si no tienes FUSE 2, elige el paquete de tu distribución.',
  ar: 'اسمح بالتنفيذ من خصائص ملف AppImage ثم افتحه. إذا لم يتوفر FUSE 2، اختر حزمة توزيعتك.',
  zh: '在 AppImage 文件属性中允许执行，然后打开文件。如果没有 FUSE 2，请选择适合您发行版的软件包。',
  ja: 'AppImage のプロパティで実行を許可してから開きます。FUSE 2 がない場合は、お使いのディストリビューション用のパッケージを選んでください。'
};
function translate(code) {
  if (!Object.hasOwn(translations, code)) code = 'it';
  document.documentElement.lang = languages.value = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  $('#linux-note span').textContent = linuxHelp[code];
  texts.forEach((node,i) => {node.textContent = translations[code][i]});
  for(const a of all('.inquiry')) a.textContent = contactText[code].replace('%',a.closest('details').querySelector('small').textContent)+' ↗';
  $('.close').ariaLabel = {it:'Chiudi',en:'Close',de:'Schließen',fr:'Fermer',es:'Cerrar',ar:'إغلاق',ja:'閉じる',zh:'关闭'}[code];
  show($('details[open]'));
}
languages.onchange = () => {
  translate(languages.value);
  try { localStorage.setItem('az-locale',languages.value) } catch {}
};
let preference;
try { preference = localStorage.getItem('az-locale') } catch {}
translate(preference || navigator.language.split('-')[0]);
function activate(tab) {
  tabs.forEach(item=>{item.open=item===tab});
  show(tab);
}
for (const tab of tabs) tab.querySelector('summary').onclick = e=>{
  e.preventDefault();
  history.replaceState(null, "", "#"+tab.id);
  activate(tab);
  if(compact.matches) tab.scrollIntoView({block:'start'});
};
compact.addEventListener('change',()=>show($('details[open]')));
function fromHash(){
  const target = tabs.find(el=>'#'+el.id===location.hash);
  if(target) { activate(target); target.scrollIntoView({block:"start",behavior:"instant"}); }
}
fromHash();
window.addEventListener('hashchange',fromHash);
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
