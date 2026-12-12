export const statuses=['Saved','Applied','Assessment','Interview','Offer','Rejected','Withdrawn'];
export const norm=v=>String(v??'').trim().toLowerCase().replace(/\s+/g,' ');
export function key(a){return norm(a.company)+'|'+(norm(a.jobId)||norm(a.role)+'|'+norm(a.location))}
export function duplicate(items, item){return items.some(x=>x.id!==item.id&&norm(x.company)===norm(item.company)&&((norm(x.jobId)&&norm(item.jobId))?norm(x.jobId)===norm(item.jobId):norm(x.role)===norm(item.role)&&norm(x.location)===norm(item.location)))}
export function filterItems(items,search,status){const q=norm(search);return items.filter(x=>(!status||x.status===status)&&norm([x.company,x.role,x.location,x.jobId,x.notes].join(' ')).includes(q))}
export function counts(items){return [items.length,items.filter(x=>x.status!=='Saved').length,items.filter(x=>['Assessment','Interview'].includes(x.status)).length,items.filter(x=>x.status==='Offer').length]}
export function csv(items){const cols=['company','role','location','jobId','url','status','date','confirmation','notes'];const escape=v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};return [cols.join(','),...items.map(x=>cols.map(c=>escape(x[c])).join(','))].join('\r\n')}
