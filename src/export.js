// Export presentation: typed numeric fields, brand bands and safe descriptive merges.
function excelValue(v,c){
 if(v==null)return null;
 if(typeof v!=='string')return v;
 const t=v.trim();if(/^[—–−-]$/.test(t)||t==='')return null;
 if(['G','I','J','M','N','O','P','Q','R','S','T','U','V','W','Y'].includes(c)){
  const n=t.replace(/[\u00a0\u202f]/g,' ').replace(['I','J'].includes(c)?/\s*kg\s*$/i:/$^/,'').trim();
  if(/^[+-]?\d+(?:[.,]\d+)?$/.test(n))return Number(n.replace(',','.'));
 }
 if(['I','J'].includes(c))return t.replace(/\s*kg\b/ig,'').replace(/\s*[/／]\s*/g,' / ').trim();
 return v;
}
function exportPrice(r){
 const original=value(r,'Y');if(original==null||original==='')return {value:null,currency:''};
 const txt=String(original).trim();if(/^[—–−/\-]$/.test(txt))return {value:null,currency:''};
 const explicit=txt+' '+(r.extra?.['价格币种']||'')+' '+(r.extra?.['价格口径']||'');
 const header=String(rawSheet(r.sheet)?.cells.Y2?.v||'');
 const literalCurrency=txt.match(/EUR|USD|GBP|RON|BGN|PLN|CZK|SEK|NOK|DKK|CHF|JPY|CNY|AUD|CAD/i)?.[0].toUpperCase();
 const currency=literalCurrency||(/USD|US\$|美元/i.test(explicit)?'USD':/GBP|£|英镑/i.test(explicit)?'GBP':/EUR|€|欧元/i.test(explicit)?'EUR':/EUR|€/.test(header)?'EUR':'');
 if(typeof original==='number')return {value:original,currency};
 const match=txt.match(/[-+]?\d[\d.,\s\u00a0\u202f]*/);if(!match)return {value:original,currency:''};
 let amount=match[0].replace(/[\s\u00a0\u202f]/g,'');
 if(amount.includes(',')&&amount.includes('.'))amount=amount.lastIndexOf(',')>amount.lastIndexOf('.')?amount.replace(/\./g,'').replace(',','.'):amount.replace(/,/g,'');
 else if(amount.includes(','))amount=/,\d{1,2}$/.test(amount)?amount.replace(',','.'):amount.replace(/,/g,'');
 else if(/^[+-]?\d{1,3}(?:\.\d{3})+$/.test(amount))amount=amount.replace(/\./g,'');
 return Number.isFinite(Number(amount))?{value:Number(amount),currency}:{value:original,currency:''};
}
const exportPriceFormats=[['EUR',166,'€'],['USD',167,'US$'],['GBP',168,'£'],['UNKNOWN',169,'币种待核']];
const exportXfs=[{font:0,fill:0,border:0,align:'left',num:0},{font:1,fill:2,border:1,align:'center',num:0}],exportStyleIds={};
for(let band=0;band<2;band++)for(let start=0;start<2;start++)for(const type of ['text','brand','weight','capacity','metric','price','EUR','USD','GBP','UNKNOWN','link','param']){
 exportStyleIds[[band,start,type]]=exportXfs.length;exportXfs.push({vertical:type==='param'?'bottom':'center',font:type==='brand'?2:['link','param'].includes(type)?3:0,fill:band+3,border:start?2:1,align:type==='link'?'left':['price','EUR','USD','GBP','UNKNOWN'].includes(type)?'right':'center',num:type==='weight'||type==='capacity'?164:type==='metric'?165:type==='price'?3:exportPriceFormats.find(f=>f[0]===type)?.[1]||0});
}
function exportCellStyle(sheet,ri,ci,v){
 if(ri===0)return 1;if(!sheet?.main)return 0;

 const type=ci===24&&typeof v==='number'?(sheet.currencies[ri-1]||'UNKNOWN'):ci===0?'brand':ci===23||ci===25?'link':typeof v==='number'||v?.formula?ci===8||ci===9?'weight':ci===6||ci===12||ci===13||ci===14?'capacity':ci===24?'price':'metric':'text';
 return exportStyleIds[[sheet.bands[ri-1],sheet.starts.has(ri)?1:0,type]];
}
const roundStyleIds={};for(const [i,f] of [...exportXfs].entries()){roundStyleIds[i]=exportXfs.length;exportXfs.push({...f,fill:5});}
function exportStyles(){return `<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="6"><numFmt numFmtId="164" formatCode="0.0#"/><numFmt numFmtId="165" formatCode="0.00#"/>${exportPriceFormats.map(([code,id,symbol])=>`<numFmt numFmtId="${id}" formatCode="${xml(`&quot;${symbol}&quot;* #,##0.00`.replaceAll('&quot;','"'))}"/>`).join('')}</numFmts><fonts count="4"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font><font><sz val="10"/><color rgb="FF235C79"/><name val="Arial"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${['216444','DAE3F4','FBE5D5','FFFF00'].map(c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`).join('')}</fills><borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border>${[false,true].map(top=>`<border><left style="thin"><color rgb="FFB9C5D3"/></left><right style="thin"><color rgb="FFB9C5D3"/></right><top style="${top?'medium':'thin'}"><color rgb="FF${top?'6B8795':'B9C5D3'}"/></top><bottom style="thin"><color rgb="FFB9C5D3"/></bottom><diagonal/></border>`).join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${exportXfs.length}">${exportXfs.map(f=>`<xf numFmtId="${f.num}" fontId="${f.font}" fillId="${f.fill}" borderId="${f.border}" xfId="0" applyAlignment="1" applyNumberFormat="1"><alignment horizontal="${f.align}" vertical="${f.vertical||'center'}" wrapText="1"/></xf>`).join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`}
function rowsXml(rows,links,sheet){return rows.map((row,ri)=>`<row r="${ri+1}" ht="${sheet?.rowHeights?.[ri]||(ri===0?42:sheet?.height||24)}" customHeight="1">${row.map((v,ci)=>{const ref=letters(ci+1)+(ri+1),baseSty=exportCellStyle(sheet,ri,ci,v),sty=sheet?.changed?.has(ref)?roundStyleIds[baseSty]:baseSty;if(v&&typeof v==='object'&&v.formula)return `<c r="${ref}" s="${sty}"><f>${xml(v.formula.replace(/^=/,''))}</f>${typeof v.cached==='number'?`<v>${v.cached}</v>`:''}</c>`;if(v==null)return `<c r="${ref}" s="${sty}"/>`;if(typeof v==='number'&&isFinite(v))return `<c r="${ref}" s="${sty}"><v>${v}</v></c>`;if(typeof v==='string'&&/^(?:https?:\/\/|PDF\/|ComputerUse截图\/|资料\/|产品图片\/)/.test(v))links.push({ref,url:v});return `<c r="${ref}" s="${sty}" t="inlineStr"><is><t xml:space="preserve">${xml(String(v))}</t></is></c>`}).join('')}</row>`).join('')}
function exportMergeRun(rows,merges,ci,lo,hi){
 for(let i=lo;i<=hi;){let end=i;const val=rows[i][ci];while(end<hi&&val!=null&&val!==''&&rows[end+1][ci]===val)end++;
  if(end>i){merges.push(`${letters(ci+1)}${i+1}:${letters(ci+1)}${end+1}`);for(let j=i+1;j<=end;j++)rows[j][ci]=null}i=end+1;
 }
}
async function makeXlsx(){
 await ensureEmbeddedAssets(records().flatMap(r=>[S.overrides[r.id]?.photoAsset||r.photoAsset,r.asset]).filter(Boolean));
 const z=new JSZip(),sheets=[],images=new Map();const real=records();
 for(const group of (S.mode==='original'?['High end','Mid end']:['A+++/A+++','A+++/A++','其他及待确认'])){
  const name=group.replaceAll('/','&'),rs=real.filter(r=>S.mode==='original'?r.sheet===group:group==='其他及待确认'?!['A+++/A+++','A+++/A++'].includes(energyTier(r)):energyTier(r)===group),rows=[templateHeaders],pictures=[],merges=[],bands=[],currencies=[],starts=new Set();let band=-1;
  rs.forEach((r,i)=>{
   if(i===0||value(r,'A')!==value(rs[i-1],'A')){band++;starts.add(i+1)}bands.push(band%2);
   let out=cols.map(([c])=>c==='E'?null:c==='F'?String(value(r,c)??''):excelValue(value(r,c),c));
   const price=exportPrice(r);out[24]=price.currency==='EUR'?price.value:null;currencies.push(price.currency==='EUR'?'EUR':'');
   for(const c of ['N','O']){
    const originalFormula=rawSheet(r.sheet)?.cells[c+r.row]?.v;
    const calc=S.mode!=='original'&&['Midea_Arctic','Fairland_X7','Fairland_X5'].includes(r.family)||(typeof originalFormula==='string'&&originalFormula.startsWith('=')&&!originalFormula.includes('DISPIMG'));
    if(!D.officialReview&&calc&&!Object.hasOwn(S.overrides[r.id]||{},c)&&typeof value(r,c)==='number')out[cn(c)-1]={formula:`=(${c==='N'?'P':'Q'}${i+2}/2.5-0.03)*100`,cached:value(r,c)};
   }rows.push(out);
  });
  // Descriptive cells merge only within the same brand. Model-specific scalar parameters remain per row.
  for(let lo=0;lo<rs.length;){let hi=lo;while(hi+1<rs.length&&value(rs[hi+1],'A')===value(rs[lo],'A'))hi++;
   for(const ci of [0,1,2,3,7,10,11,23,25])exportMergeRun(rows,merges,ci,lo+1,hi+1);
   for(let a=lo;a<=hi;){let b=a;while(b<hi&&value(rs[b+1],'D')===value(rs[a],'D'))b++;
    if(b>a)merges.push(`E${a+2}:E${b+2}`);
    const keys=[...new Set(rs.slice(a,b+1).map(r=>S.overrides[r.id]?.photoAsset||r.photoAsset).filter(k=>asset(k)))];
    if(!keys.length)rows[a+1][4]='未取得精确型号图';
    keys.forEach((key,k)=>{
     pictures.push({row:a+1,col:4,key,span:b-a+1,slot:k,slots:keys.length,models:rs.slice(a,b+1).filter(r=>(S.overrides[r.id]?.photoAsset||r.photoAsset)===key).map(r=>value(r,'F')).join('、')});
     if(!images.has(key))images.set(key,{path:`image${images.size+1}.jpg`,data:asset(key).split(',')[1]});
    });a=b+1;
   }lo=hi+1;
  }
  const rowHeights=[62,...rs.map(r=>String(r.model).length>48?84:36)],extraLinks=[];
  sheets.push({name,rows,pictures,merges,bands,currencies,starts,rowHeights,extraLinks,main:true,recordIds:rs.map(r=>r.id),changed:new Set(rs.flatMap((r,i)=>roundChanges.filter(x=>x.id===r.id&&cols.some(([c])=>x.col===c)).map(x=>letters(cn(x.col))+(i+2)))),widths:[14,10,12,21,26,42,15,25,20,20,28,28,20,23,23,21,21,18,18,18,18,18,18,58,22,58],height:36});
 }
 sheets.push({name:'逐型号来源',rows:[['原工作表','原行号','品牌','型号','资料编号','版本','参数页','数据链接','PDF文件','图片来源','参数截图文件','状态及说明'],...real.map(r=>{let s=Object.values(sourceMap).find(s=>s.url===value(r,'X'))||sourceMap[r.primary];return[r.sheet,r.row,r.brand,value(r,'F'),r.primary,s?.version,r.pages?.join('、'),s?.url||value(r,'X'),r.pdfFile||s?.local,r.photo,r.cuaFile||'',issueText(r)]})],widths:[15,12,18,35,14,55,20,70,48,70,50,90],height:58});
 sheets.push({name:'资料目录',rows:[['编号','名称','级别','版本依据','获取状态','原文链接','本地PDF'],...D.research.sources.map(s=>[s.id,s.title,s.level,s.version,s.status,s.url,s.local])],widths:[12,44,26,55,35,90,60],height:48});
 sheets.push({name:'本轮核查',rows:[['型号','原表','原行','字段','上版值','当前值','原因','来源','核查日期'],...roundChanges.map(c=>[c.model,c.sheet,c.row,labels[c.col]||c.col,display(c.old),display(c.value),c.reason,sourceMap[c.source]?.url||c.source,c.time])],widths:[42,16,12,22,48,48,90,80,22],height:45});
 sheets.push({name:'逐型号核查状态',rows:[['型号','品牌','能效分组','核查日期','结论','本轮修改字段','资料说明'],...real.map(r=>[r.model,r.brand,energyTier(r),r.audit?.date,r.audit?.status,roundSummary(r),r.audit?.note])],widths:[50,18,20,18,35,65,100],height:48});
 sheets.push({name:'技术支持问题处理',rows:[['序号','问题描述','本轮处理'],...(D.officialReview?.issues||[]).map(i=>[i.id,i.text,i.resolution])],widths:[10,75,105],height:70});
 sheets.push({name:'修订记录',rows:[['型号','原表','原行','字段','旧值','新值','原因','来源','时间'],...[...builtChanges,...S.logs].filter(c=>!isHiddenPriceChange(c)).map(c=>[c.model,c.sheet,c.row,labels[c.col]||c.col,display(c.old),display(c.value),c.reason,sourceMap[c.source]?.url||c.source,c.time])],widths:[33,16,12,22,35,35,90,80,28],height:45});
 sheets.push({name:'工况与口径',rows:[['原工作表','原行号','型号','参数/口径','内容'],...real.flatMap(r=>Object.entries({...r.extra,'能效等级·35℃':energyInfo(r).grade35||'待确认','能效等级·55℃':energyInfo(r).grade55||'待确认','双A+++判定':energyLabel(r),'能效等级适用条件':`${energyInfo(r).climate||'平均气候'}；${energyInfo(r).scope||'热泵采暖'}`,'能效等级核对说明':energyInfo(r).note,'能效等级来源及页码':energySourceText(r)}).map(([k,v])=>[r.sheet,r.row,value(r,'F'),k,v]))],widths:[16,12,35,40,100],height:45});
 sheets.push({name:'原表批注',rows:[['原工作表','原单元格','批注内容'],...D.sheets.flatMap(s=>Object.entries(s.cells).filter(([ref,c])=>c.comment).map(([ref,c])=>[s.name,ref,c.comment]))],widths:[20,20,100],height:60});
 for(const orig of D.sheets){let rows=[];for(let ri=1;ri<=orig.rows;ri++){let row=[];for(let ci=1;ci<=orig.cols;ci++){let ref=letters(ci)+ri,v=Object.hasOwn(S.rawEdits,orig.name+'|'+ref)?S.rawEdits[orig.name+'|'+ref]:orig.cells[ref]?.v;if(isHiddenRawPrice(orig.name,ref))v=null;if(typeof v==='string'&&v.includes('DISPIMG'))v=null;else if(typeof v==='string'&&v.startsWith('='))v={formula:v,cached:rawValue(orig.name,ref)};row.push(v??null)}rows.push(row)}sheets.push({name:'原始'+orig.name,rows,widths:Array(orig.cols).fill(20),height:24,merges:orig.merges});}
 for(const sh of sheets.filter(s=>s.main)){sh.recordIds.forEach((id,i)=>{const r=real.find(x=>x.id===id);if(!r.row)for(let c=1;c<=26;c++)sh.changed.add(letters(c)+(i+2));if(D.priceReview?.changedIds?.includes(id)){sh.changed.add('Y'+(i+2));sh.changed.add('Z'+(i+2));}for(const c of D.refreshAudit?.parameterChanges||[])if(c.id===id)sh.changed.add(c.column+(i+2));});}
 const evidenceRows=[['品牌','型号',...energyHeaders,'参数截图','PDF','来源']],evidencePictures=[];
 real.forEach((r,i)=>{evidenceRows.push([r.brand,value(r,'F'),...energyColumns(r),'查看原始参数截图',r.pdfFile||'',r.sourceUrl||value(r,'X')]);if(asset(r.asset)){evidencePictures.push({row:i+1,col:2+energyHeaders.length,key:r.asset,span:1,slot:0,slots:1,kind:'parameter'});if(!images.has(r.asset))images.set(r.asset,{path:`image${images.size+1}.jpg`,data:asset(r.asset).split(',')[1]})}});
 sheets.push({name:'参数截图',rows:evidenceRows,pictures:evidencePictures,widths:[16,50,18,18,28,65,65,70,65,75],height:215});
 sheets.push({name:'价格明细',rows:[['品牌','型号','报价型号/配置','金额','币种','含税口径','供应范围','报价类型','市场','采集日期','来源链接','状态'],...real.filter(r=>!isPriceExcluded(r)).flatMap(r=>{const p=priceInfo(r);return p.quotes?.length?p.quotes.map(q=>[r.brand,value(r,'F'),q.model||value(r,'F'),q.amount,q.currency,q.tax,q.scope,q.kind,q.market,q.checkedAt||p.checkedAt,q.url,[p.status,q.stockNote].filter(Boolean).join('；')]):[[r.brand,value(r,'F'),'','','','','','','',p.checkedAt,p.searchUrl||'',p.status||'未取得匹配公开报价']]})],widths:[16,50,55,18,14,28,50,24,18,20,85,60],height:55});
 sheets.push({name:'全量复核',rows:[['型号','品牌','复核日期','参数来源状态','价格状态','说明'],...real.map(r=>[value(r,'F'),r.brand,'2026-12-14',D.refreshAudit?.records?.find(x=>x.id===r.id)?.sourceStatus||'保留历史核查',priceInfo(r).status,D.refreshAudit?.records?.find(x=>x.id===r.id)?.note||''])],widths:[55,18,18,40,45,100],height:50});
 sheets.push({name:'本次复核变更',rows:[['品牌','型号','字段','上版值','本次值','原因/适用条件','来源','日期'],...freshChangeRows()],widths:[16,55,22,50,50,90,85,18],height:50});

 const ct=[`<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>`,`<Default Extension="xml" ContentType="application/xml"/>`,`<Default Extension="jpg" ContentType="image/jpeg"/>`,`<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>`,`<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>`];
 z.file('_rels/.rels',`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
 z.file('xl/styles.xml',exportStyles());
 // Decode embedded photographs once; drawings are centered and keep their native aspect ratio.
 await Promise.all([...images.entries()].map(async([key,im])=>{const pic=new Image();pic.src=asset(key);await pic.decode();im.width=pic.naturalWidth;im.height=pic.naturalHeight;}));
 const wbRels=[`<Relationship Id="style" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`];
 sheets.forEach((s,idx)=>{
  const id=idx+1,links=[],sheetData=rowsXml(s.rows,links,s),rel=[],pics=s.pictures||[];links.push(...(s.extraLinks||[]));ct.push(`<Override PartName="/xl/worksheets/sheet${id}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`);wbRels.push(`<Relationship Id="s${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${id}.xml"/>`);
  let hyperlinkXml=links.length?`<hyperlinks>${links.map((l,i)=>{rel.push(`<Relationship Id="h${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${xml(l.url)}" TargetMode="External"/>`);return `<hyperlink ref="${l.ref}" r:id="h${i}"/>`}).join('')}</hyperlinks>`:'';
  if(pics.length){ct.push(`<Override PartName="/xl/drawings/drawing${id}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`);rel.push(`<Relationship Id="drawing" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${id}.xml"/>`);const used=[...new Set(pics.map(p=>p.key))];for(const p of pics){const im=images.get(p.key),parameter=p.kind==='parameter',rowPx=ri=>(s.rowHeights?.[ri]||s.height)*4/3,boxHeight=Array.from({length:p.span},(_,i)=>rowPx(p.row+i)).reduce((a,b)=>a+b,0),slotHeight=(boxHeight-16)/p.slots,boxWidth=parameter?495:187,reserve=parameter?28:0,scale=Math.min((parameter?470:165)/im.width,Math.min(parameter?520:190,slotHeight-reserve-8)/im.height);p.cx=Math.round(im.width*scale*9525);p.cy=Math.round(im.height*scale*9525);p.dx=Math.round((boxWidth-im.width*scale)/2*9525);let dy=8+p.slot*slotHeight+(slotHeight-reserve-im.height*scale)/2;p.anchorRow=p.row;while(dy>=rowPx(p.anchorRow)){dy-=rowPx(p.anchorRow);p.anchorRow++;}p.dy=Math.round(dy*9525);}z.file(`xl/drawings/_rels/drawing${id}.xml.rels`,`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${used.map((k,i)=>`<Relationship Id="im${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${images.get(k).path}"/>`).join('')}</Relationships>`);z.file(`xl/drawings/drawing${id}.xml`,`<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">${pics.map((p,i)=>`<xdr:oneCellAnchor><xdr:from><xdr:col>${p.col}</xdr:col><xdr:colOff>${p.dx}</xdr:colOff><xdr:row>${p.anchorRow}</xdr:row><xdr:rowOff>${p.dy}</xdr:rowOff></xdr:from><xdr:ext cx="${p.cx}" cy="${p.cy}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="${i+1}" name="${p.kind==='parameter'?'参数截图':'产品图'}${i+1}" descr="${xml(p.models)}"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="im${used.indexOf(p.key)}"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${p.cx}" cy="${p.cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor>`).join('')}</xdr:wsDr>`)}
  z.file(`xl/worksheets/sheet${id}.xml`,`<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane xSplit="6" ySplit="1" topLeftCell="G2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="${s.height||24}"/><cols>${(s.widths||[]).map((v,i)=>`<col min="${i+1}" max="${i+1}" width="${v}" customWidth="1"/>`).join('')}</cols><sheetData>${sheetData}</sheetData>${(!s.merges||s.main)?`<autoFilter ref="A1:${letters(s.rows[0].length)}${s.rows.length}"/>`:''}${s.merges?`<mergeCells count="${s.merges.length}">${s.merges.map(r=>`<mergeCell ref="${r}"/>`).join('')}</mergeCells>`:''}${hyperlinkXml}${pics.length?'<drawing r:id="drawing"/>':''}</worksheet>`);
  if(rel.length)z.file(`xl/worksheets/_rels/sheet${id}.xml.rels`,`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel.join('')}</Relationships>`);
 });
 for(const im of images.values())z.file('xl/media/'+im.path,im.data,{base64:true});
 z.file('[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">${ct.join('')}</Types>`);
 z.file('xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xml(s.name)}" sheetId="${i+1}" r:id="s${i+1}"/>`).join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`);
 z.file('xl/_rels/workbook.xml.rels',`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${wbRels.join('')}</Relationships>`);
 return z.generateAsync({type:'blob',compression:'DEFLATE'},meta=>{});
}
async function exportXlsx(){toast('正在生成Excel，包含全部数据、产品图、来源和修订记录…');const blob=await makeXlsx();download(blob,'R290-参数与价格-标准模板.xlsx');toast('Excel已导出：主表固定A–Z列，截图、能效与报价口径见附表。')}
function parseCSV(text){let rows=[],row=[],v='',quoted=false;for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){v+='"';i++}else quoted=!quoted}else if(c===','&&!quoted){row.push(v);v=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(v);rows.push(row);row=[];v=''}else v+=c}if(v||row.length){row.push(v);rows.push(row)}if(rows[0]?.[0])rows[0][0]=rows[0][0].replace(/^\uFEFF/,'');return rows}
function importModelKey(v){return String(v??'').trim().normalize('NFKC').toUpperCase()}
function applyImportedRows(rows,fileName){stageImportedRows(rows,fileName)}

async function importCSV(text){const rows=parseCSV(text),headers=rows.shift()||[],mi=headers.findIndex(h=>['型号','model'].includes(String(h).trim().toLowerCase()));if(mi<0)throw Error('CSV需要包含Model或型号列。');const si=headers.indexOf('原工作表');const mapping=cols.map(([c,label],i)=>[c,headers.findIndex(h=>String(h).trim()===label||String(h).trim()===templateHeaders[i])]);applyImportedRows(rows.filter(row=>String(row[mi]??'').trim()).map((row,i)=>({sheet:row[si]==='Mid end'?'Mid end':'High end',inputSheet:si>=0?row[si]:'CSV',inputRow:i+2,values:Object.fromEntries(mapping.filter(([c,j])=>c!=='E'&&j>=0).map(([c,j])=>[c,parseInput(String(row[j]??'').trim(),c)]))})),'CSV')}

async function importXlsx(file){
 const z=await JSZip.loadAsync(await file.arrayBuffer()),parse=s=>{const doc=new DOMParser().parseFromString(s,'application/xml');if(doc.querySelector('parsererror'))throw Error('Excel XML格式无法解析。');return doc},ss=z.file('xl/sharedStrings.xml')?parse(await z.file('xl/sharedStrings.xml').async('text')):null,strings=ss?[...ss.getElementsByTagNameNS('*','si')].map(e=>[...e.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join('')):[],wb=parse(await z.file('xl/workbook.xml').async('text')),rels=parse(await z.file('xl/_rels/workbook.xml.rels').async('text')),targets=Object.fromEntries([...rels.getElementsByTagNameNS('*','Relationship')].map(e=>[e.getAttribute('Id'),e.getAttribute('Target')]));const imported=[];
 for(const sh of [...wb.getElementsByTagNameNS('*','sheet')]){
  const name=sh.getAttribute('name');if(/^(原始|原表)/.test(name)||['逐型号来源','资料目录','修订记录','工况与口径','本轮核查','逐型号核查状态','技术支持问题处理','填写说明','本次复核变更','参数截图','价格明细','全量复核'].includes(name))continue;
  const target=targets[sh.getAttribute('r:id')];if(!target)continue;const path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,''),part=z.file(path);if(!part)continue;const doc=parse(await part.async('text')),grid={},formulaCells=new Set();
  for(const c of [...doc.getElementsByTagNameNS('*','c')]){const ref=c.getAttribute('r'),type=c.getAttribute('t'),raw=c.getElementsByTagNameNS('*','v')[0]?.textContent??'',text=[...c.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join(''),f=c.getElementsByTagNameNS('*','f')[0];if(f)formulaCells.add(ref);grid[ref]=f?(raw!==''&&Number.isFinite(+raw)?+raw:null):type==='s'?strings[+raw]:type==='inlineStr'?text:['str','e'].includes(type)?raw:raw!==''&&Number.isFinite(+raw)?+raw:raw;}
  for(const m of [...doc.getElementsByTagNameNS('*','mergeCell')]){const [start,end]=m.getAttribute('ref').split(':'),a=start.match(/^([A-Z]+)(\d+)$/),b=end?.match(/^([A-Z]+)(\d+)$/);if(a&&b&&a[1]===b[1]&&Object.hasOwn(grid,start))for(let row=+a[2]+1;row<=+b[2];row++)grid[a[1]+row]=grid[start];}
  const candidates=Object.entries(grid).filter(([ref,v])=>+ref.replace(/\D/g,'')<=20&&['型号','model'].includes(String(v).trim().toLowerCase()));let header=null;
  for(const [ref] of candidates){const ri=+ref.replace(/\D/g,''),cells=Object.entries(grid).filter(([r])=>+r.replace(/\D/g,'')===ri);if(ref==='E'+ri&&String(grid['A'+ri]||'').trim().toLowerCase()==='brand'&&String(grid['F'+ri]||'').trim().toLowerCase()==='data sheet'){throw Error('这是销售需求模板，请交负责人汇总并由AI核验；请使用转换后的审核结果导入工作台，产品数据尚未修改。')}const normalized=cells.some(([,v])=>v==='品牌')&&cells.some(([,v])=>v==='型号');const legacy=ref==='F'+ri&&String(grid['A'+ri]||'').trim().toLowerCase()==='brand';if(normalized||legacy){header={ri,normalized,cells};break}}
  if(!header)continue;
  const inputColumns=Object.fromEntries(cols.map(([c,label])=>[c,header.normalized?header.cells.find(([,v])=>v===label)?.[0].replace(/\d/g,''):c]));
  const modelCol=inputColumns.F,sheet=(name==='Mid end'||/^A\+\+\+[&·/]A\+\+$/.test(name))?'Mid end':'High end',rowNumbers=[...new Set(Object.keys(grid).filter(ref=>ref.replace(/\d/g,'')===modelCol&&+ref.replace(/\D/g,'')>header.ri).map(ref=>+ref.replace(/\D/g,'')))].sort((a,b)=>a-b);
  for(const row of rowNumbers){
   const model=grid[modelCol+row];if(model==null||!String(model).trim())continue;const v={};
   for(const[c]of cols){const col=inputColumns[c];if(c==='E'||!col)continue;const ref=col+row;if(formulaCells.has(ref)&&grid[ref]==null)continue;const raw=grid[ref]??null;v[c]=typeof raw==='string'?parseInput(raw.trim(),c):raw;}
   v.F=String(model).trim();
   const warning=!header.normalized&&typeof v.J==='string'&&/[×*]/.test(v.J)?'旧模板参数列错位，请使用修正版模板或点击补全已收录型号。':'';
   const gradeColumn=label=>header.cells.find(([,x])=>x===label)?.[0].replace(/\d/g,'');const c35=gradeColumn(energyHeaders[0]),c55=gradeColumn(energyHeaders[1]);let energy;if(c35&&c55){const grade=x=>/^A\+{0,3}$|^[B-G]$/.test(String(x||'').trim())?String(x).trim():null;energy={grade35:grade(grid[c35+row]),grade55:grade(grid[c55+row]),status:'manual',climate:'平均气候',scope:'用户导入配置',source:'',note:'用户通过Excel导入的等级，尚未独立核验厂家证据。'}}imported.push({sheet,inputSheet:name,inputRow:row,values:v,energy,warning});
  }
 }
 if(!imported.length)throw Error('未找到可识别参数表。请使用本工作台中文表头（至少包含品牌、型号），或标准英文Brand / Model模板。');
 applyImportedRows(imported,file.name);
}
