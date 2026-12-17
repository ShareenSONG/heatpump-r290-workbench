// Translate presentation only. Keep filter keys, input values and exported records intact.
(()=>{
const strings = {
'原文 ↗':'Source ↗','报价型号 / 配置':'Quoted model / Configuration','类型 / 市场':'Type / Market','额定COP/EER历史候选值（已撤出比较列）':'Historical COP/EER candidates (excluded from comparison)','SCOP说明':'SCOP notes','ηs说明':'ηs notes','完整资料':'Full documentation','原始单元格索引':'Original cells','本轮复核日期':'Review date','官宣复核边界':'Scope of review','本轮变更说明':'Changes','12.03表中SCOP空白，不沿用旧值或补造。':'SCOP was blank in the 3 Dec sheet. No value was carried forward or inferred.','由当前SCOP按原表公式(SCOP/2.5−0.03)×100推算，非厂家实测值。':'Calculated as (SCOP/2.5−0.03)×100, not measured by the manufacturer.','M+ 采用 12.17 内部截图，未列字段沿用 12.03 内部表。COP、EER 范围见补充参数。':'M+ uses the 17 Dec internal sheet, with other fields from 3 Dec. See additional specs for COP and EER ranges.','B2室外机与E30/ER90套装需区分':'The B2 outdoor unit differs from E30/ER90 packages.',

'选择总表显示字段':'Choose columns','列宽（像素）':'Column width (px)','产品 / 型号':'Product / Model','全部字段':'All columns','应用':'Apply','每页记录数':'Rows per page','待确认':'Unverified','仅暖气候双A+++':'Dual A+++ · Warm climate only','双A+++ · 匹配配置':'Dual A+++ · Matched configuration','未取得精确型号图':'No exact model photo','未取得匹配公开报价；需询价':'Request a quote','未公开':'Not published','未公布':'Not published','参考价格':'Reference price','保加利亚':'Bulgaria','爱尔兰':'Ireland','拉脱维亚':'Latvia','立陶宛':'Lithuania','罗马尼亚':'Romania','希腊':'Greece',
'资料与产品图片':'Sources & product photos','按资料版本追溯；参数截图保留资料页码与原始条件。':'Original sources, page references and test conditions.','校核与变更记录':'Review history','保留旧值、新值、原因及来源，便于复查。':'Previous and revised values, reasons and sources.','技术支持10项':'Technical review (10)','保存':'Save','下载能效依据PDF':'Rating PDF','销售提交需求':'Sales requests','统一核验与发布':'Review and publication','正式版本与本机草稿':'Published data and local drafts','备份与恢复':'Backup and restore','下载完整操作SOP':'Download SOP (Chinese)','恢复初始看板数据':'Restore published data',
'下载参数收集模板，填写黄色必填项和所需型号，连同资料交负责人汇总。模板示例不自动成为任务。':'Complete the yellow fields and requested models in the template. Send it with supporting documents to the coordinator. Examples are not submitted automatically.',
'负责人将需求交给AI检索参数、价格和证据，审核变更清单后统一更新工作台。销售无需配置API或自行维护正式数据版本。':'The coordinator requests AI research and reviews changes before publishing. Sales staff do not need an API or a separate master copy.',
'团队以负责人发布的公共版本为准。本机编辑仅是草稿，不会自动修改公共数据。导入功能供核验后的兼容数据和备份使用；原始销售需求表不能直接入库。':'Use the published version as the team reference. Local edits are drafts only. Import verified records or backups, not request forms.',
'Excel用于复核，JSON保留完整编辑状态，保存看板生成独立HTML。若本机以前有修改，先导出备份，再恢复当前已发布基线；不要用旧备份覆盖新正式版。':'Use Excel for review, JSON for backups and Save dashboard for standalone HTML. Back up edits before restoring published data. Avoid replacing newer data with older backups.',
'价格比较需区分币种、税费和单机/套装。资料不足、冲突和估算值保留待核实说明。':'Check currencies, taxes and packages before comparing. Estimates, conflicts and incomplete data are flagged for review.',

'竞品参数对比工作台':'Heat Pump Benchmark','本机保存':'Saved locally','模板下载':'Template','导出数据 ↓':'Export ↓','更多':'More','数据导入（管理员操作）':'Import data (admin)','保存看板':'Save dashboard','使用说明':'Help',
'当前修改保存在此浏览器，尚未开启多人同步':'Edits are saved in this browser only.',
'导出 Excel · 当前完整数据':'Excel · All records','导出 CSV · 当前筛选结果':'CSV · Filtered results','导出 JSON · 数据与编辑记录':'JSON · Records and edits','打印 / 导出 PDF':'Print / Save PDF',
'参数总表':'Specifications','产品对比':'Compare models','价格对比':'Compare prices','资料与图片':'Sources & images','校核与变更':'Review & changes','原始工作表':'Original sheets','产品参数':'Product specifications',
'个品牌':'brands','个系列':'series','份PDF':'PDFs','款有参考价':'models with prices','显示字段':'Columns','＋ 新增产品':'+ Add model','搜索型号、品牌或参数':'Search by model, brand or specification',
'全部品牌':'All brands','全部能效':'All ratings','双A+++':'Dual A+++','其他等级':'Other ratings','等级待确认':'Rating unverified','全部电源':'All phases','单相':'Single-phase','三相':'Three-phase','全部资料状态':'All statuses','仍需确认':'Pending review','有修订':'Revised','缺精确产品图':'No exact photo','缺参数截图':'No spec image','清除筛选':'Clear filters','仅看本轮更新':'Latest changes only','本轮核查记录':'Review log','款产品':'models','正式版':'Published','原表数值':'Original values','查看原表':'View original','返回正式版':'Back to published','横向对比':'Compare','清空选择':'Clear selection',
'产品 / 原表位置':'Model / Source row','品牌':'Brand','品牌属地':'Origin','调查人':'Researcher','系列':'Series','型号':'Model','容量 kW':'Capacity (kW)','电源':'Power supply','净重 kg':'Net wt. (kg)','毛重 kg':'Gross wt. (kg)','机组尺寸 mm':'Unit size (mm)','包装尺寸 mm':'Pack size (mm)','声功率 dB(A)':'Sound power (dBA)','参数来源':'Spec source','参考价格（原币）':'Price (local currency)','价格/原始来源':'Price source','参数与图源 ↗':'Sources ↗','报价来源 ↗':'Quote ↗','资料':'Files','参数截图':'Spec sheet','图源待补':'Image pending','双A+++ · 内部估算':'Dual A+++ · Estimate','双A+++ · 待核实':'Dual A+++ · Unverified','待核实':'Unverified','本轮新增':'New','全部':'All','上一页':'Previous','下一页':'Next',
'产品横向对比':'Model comparison','在总表勾选2–6个型号，按相同字段并排核对。':'Select 2–6 models in Specifications to compare them side by side.','请先在参数总表勾选产品，再进行横向对比。':'Select models in Specifications to start comparing.','返回选型':'Back to models','导出对比CSV':'Export CSV','参数 / 工况':'Specification / Conditions','采暖能效等级（35℃ / 55℃）':'Heating class (35°C / 55°C)','产品图':'Product photo','查看截图':'View sheet','未取得精确截图':'Exact sheet unavailable','数据来源':'Sources',
'12.17 内部截图标注平均气候 35℃ / 55℃ 均为 A+++，未列季节能效数值。':'Internal sheet (17 Dec) lists A+++ at both 35°C and 55°C for average climate. Seasonal values are not listed.',
'关闭 ×':'Close ×','查看参数截图':'View specs','查看产品图':'View photo','官方/原始资料 ↗':'Original source ↗','下载PDF':'Download PDF','采暖能效等级':'Heating energy class','平均气候 · 热泵采暖':'Average climate · Space heating','能效等级依据 ↗':'Rating source ↗','新增图片（只保存在本看板，不上传）':'Add photo (local only)','修改原因 / 备注':'Reason for edit / Notes','例如：依据厂家2026技术单册第3页修订…':'Example: Updated from the 2026 technical guide, p. 3','工况与补充参数':'Conditions & additional specifications','字段':'Field','原值':'Original','修订值':'Revised','依据':'Evidence','取消':'Cancel','移除此产品':'Remove model','保存修改':'Save changes','新增产品':'Add model',
'销售填写参数收集模板后交负责人统一处理。':'Sales staff should return the completed template to the coordinator.','下载参数收集模板':'Download specification template',
'全部币种':'All currencies','全部税费口径':'All tax bases','含税':'Tax included','未税':'Excl. tax','未注明':'Unspecified','全部供应范围':'All packages','外机单机':'Outdoor unit','外机＋控制器':'Outdoor unit + controller','内外机组合':'Indoor + outdoor','外机变体':'Outdoor variant','工程套装':'Project package','全部报价类型':'All quote types','商家零售报价':'Retail','厂家地区目录价':'Regional list price','原顺序':'Default order','价格升序':'Lowest price first','导出报价CSV':'Export prices (CSV)','查看全部报价':'Show all quotes','品牌 / 型号':'Brand / Model','报价型号':'Quoted model','金额':'Price','每kW价格¹':'Price per kW¹','税费':'Tax','供应范围':'Package','报价类型 / 市场':'Type / Market','采集日期':'As of','来源':'Source','报价原文 ↗':'View quote ↗','¹ 以表中标称容量计算；套装、税费、工况及配置需另行对齐。':'¹ Based on nominal capacity. Check package, tax, conditions and configuration before comparing.',
'西班牙':'Spain','奥地利':'Austria','意大利':'Italy','德国':'Germany','欧洲地区站':'Europe','葡萄牙':'Portugal','法国':'France','英国':'UK','荷兰':'Netherlands','波兰':'Poland','比利时':'Belgium','捷克':'Czechia','瑞典':'Sweden',
'搜索品牌、资料编号或版本…':'Search brand, source ID or edition','打开原文 ↗':'Open source ↗','未取得本地PDF':'No local PDF','网页已读取':'Web page checked','厂家官网':'Manufacturer','地区经销站':'Regional distributor','经销商镜像':'Distributor mirror','原始数据快照':'Original workbook','保留两张工作表全部数值、公式和批注；不再显示旧图片公式。':'Original values, formulas and comments. Legacy image formulas are hidden.','行':'Row','批注':'Comment','查看本次复核变更':'View changes','导出全部变更CSV':'Export changes (CSV)','查看 / 编辑产品':'View / Edit model'
};
function english(s){
 if(!/[一-龥]/.test(s))return s;
 const k=s.trim(),base=Object.hasOwn(strings,k)?k:k.replace(/( [↑↓]| · 已修订)$/,'');
 if(Object.hasOwn(strings,base))return s.replace(base,()=>strings[base]).replace('已修订','Revised');
 if(k.includes(' · ')&&/商家零售报价|厂家地区目录价|未注明（|含税（|未税（|已取得匹配报价/.test(k))return s.split(' · ').map(english).join(' · ');
 return s.replace('范围（内部估算）',' range (estimate)').replace(/已选 (\d+) 个型号 · .+/, '$1 selected · Rankings exclude missing values and mismatched conditions')
 .replace(/已选 (\d+) 款/,'$1 selected').replace(/原高端 (\d+)行/g,'High-end · Row $1').replace(/原中端 (\d+)行/g,'Mid-range · Row $1')
 .replace(/第 (\d+) \/ (\d+) 页 · SCOP：平均气候 \/ 35℃、55℃/,'Page $1 of $2 · SCOP: Average climate, 35°C / 55°C')
 .replace(/(\d+)条 \/ 页/,'$1 per page').replace(/(\d+) 款产品 · (\d+) 条报价/,'$1 models · $2 quotes')
 .replace(/(\w+) 原文/,'$1 source').replace(/下载能效依据PDF · 第([\d、]+)页/,'Rating PDF · p. $1').replace(/累计资料修订 · (\d+)项/,'Revisions · $1')
 .replace(/ · 已修订$/,' · Revised').replace(/(\d+) 份资料 · PDF与截图可下载/,'$1 sources · PDFs and screenshots').replace(/PDF已下载并验证 · (\d+)页/,'PDF verified · $1 pages')
 .replace(/(\d+)行 × (\d+)列 · 双击单元格编辑原始数据/,'$1 rows × $2 columns · Double-click a cell to edit')
 .replace(/未注明（需向商家确认）/g,'Tax unspecified (check with seller)').replace('未注明（目录未确认税费）','Tax unspecified in catalog')
 .replace('未税（不含VAT、RAEE及服务；第3页）','Excl. VAT, RAEE & services (p. 3)').replace('未税（另加19% VAT）','Excl. 19% VAT').replace('未税（VAT及运费另计；同页明示）','Excl. VAT and shipping')
 .replace('外机＋控制器','Outdoor unit + controller ').replace('内外机组合','Indoor + outdoor ').replace('外机变体：','Outdoor variant: ').replace('预订/待补货，请确认交期','Backorder · Check lead time')
 .replace('（单相/三相）',' (1-phase / 3-phase)').replace('；室外机','; outdoor unit').replace('家用整体式 + 水力箱','Residential monobloc + hydrobox')
 .replace(/舒适模式([\d.]+)（效率模式([\d.]+)）/,'Comfort $1 (Eco $2)').replace(' · 其他等级',' · Other ratings')
 .replace(/待确认 (\d+) 行/,'Pending ($1)').replace(/修订记录 (\d+) 项/,'Revisions ($1)').replace(/本轮 (\d+) 项/,'Changes ($1)').replace('全量复核','Full review')
 .replace(/(\d+)款有公开报价 · (\d+)条报价 · 其余型号保留需询价/,'$1 models · $2 public quotes · Other prices on request').replace(/(High end|Mid end) (\d+)行/,'$1 · Row $2')
 .replace('已取得匹配报价','Matching quote found').replace(' 参数截图',' · Spec sheet').replace(' 产品图',' · Product photo')
 .replace(/外机单机（安装另计或未列）/,'Outdoor unit (installation extra or unspecified)').replace('缺货页面参考价，不代表可下单','Out of stock · reference only')
 .replace(/含税（页面另列未税([^）]+)）/,'Tax included ($1 excl. tax)').replace(/含税（([\d.% ]+VAT)）/,'Tax included ($1)').replace('含税（含运费，部分地区除外）','Incl. tax and shipping (regional exceptions)').replace(/含税（(型号价格表明确|页面标注|商家原始页面明示)）/,'Tax included');
}
const btn=document.getElementById('langBtn'),key='igarden-ui-language',original=new WeakMap();
let en=false;
function localize(node,attr){
 const src=attr?node.getAttribute(attr):node.data;
 if(!src)return;
 const cache=original.get(node)||{},prev=cache[attr];
 const raw=prev&&prev.output===src?prev.raw:src;
 const output=en?english(raw):raw;
 if(src===output)return;
 cache[attr]={raw,output};original.set(node,cache);
 if(attr)node.setAttribute(attr,output);
 else {
  const parent=node.parentElement;
  if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=parent.value;
  node.data=output;
 }
}
function translate(root){
 if(root.nodeType===3){if(root.parentElement&&!root.parentElement.closest('script,style,textarea,#langBtn'))localize(root);return}
 if(root.nodeType!==1||root.matches('script,style,textarea,#langBtn'))return;
 if(root.matches('.comparetable p.small.muted,.detailsTop p.small.muted,.energy-panel>p')&&root.textContent.trim()){
  if(en&&!root.closest('details')&&/[一-龥]/.test(english(root.textContent))){
   const box=document.createElement('details'),heading=document.createElement('summary');
   box.className='source-note';heading.textContent='Source notes (Chinese)';
   root.before(box);box.append(heading,root);
  }else if(!en&&root.parentElement.matches('.source-note'))root.parentElement.replaceWith(root);
 }
 for(const attr of ['placeholder','title','aria-label'])if(root.hasAttribute(attr))localize(root,attr);
 for(const child of [...root.childNodes])translate(child);
}
function apply(active){
 en=active;document.documentElement.lang=en?'en':'zh-CN';
 document.title=en?'iGarden Heat Pump Benchmark':'iGarden竞品参数对比工作台';
 btn.lang=en?'zh-CN':'en';btn.textContent=en?'中文':'English';
 translate(document.body);
}
window.cloneWorkbench=()=>{
 const active=en;
 try{if(active)apply(false);return document.documentElement.cloneNode(true)}
 finally{if(active)apply(true)}
};
btn.onclick=()=>{apply(!en);try{localStorage.setItem(key,en?'en':'zh')}catch{}};
let saved;try{saved=localStorage.getItem(key)}catch{}
apply(saved==='en');
new MutationObserver(records=>{
 if(!en)return;
 for(const rec of records){
  if(rec.type==='characterData')translate(rec.target);
  else for(const child of rec.addedNodes)translate(child);
 }
}).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
