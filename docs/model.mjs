/** Pure domain functions for the fictional CRM. Monetary values are integer cents. */
export const STATUSES = ['Paid', 'Processing', 'Pending', 'Cancelled'];
const customers = [
  ['Morgan Ellis','Northstar Studio','morgan@northstar.example.com','Active'],['Samira Chen','Aster & Co.','samira@aster.example.com','Active'],
  ['Leo Rivera','Fieldwork Labs','leo@fieldwork.example.com','Active'],['Avery Brooks','Sundial Supply','avery@sundial.example.com','Active'],
  ['Nina Park','Oriel Design','nina@oriel.example.com','Lead'],['Jonah Reed','Marrow Goods','jonah@marrow.example.com','Active'],
  ['Mina Patel','Juniper Works','mina@juniper.example.com','Active'],['Alex Hart','Verde House','alex@verde.example.com','Lead']
].map(([name,company,email,status],i)=>({id:'CUS-'+String(i+1).padStart(3,'0'),name,company,email,status}));
const orders = [
  [1,'Service onboarding',320000,'Paid','2026-07-12'],[2,'Platform setup',185000,'Paid','2026-07-20'],
  [3,'Monthly subscription',240000,'Paid','2026-08-03'],[4,'Workflow integration',460000,'Paid','2026-08-18'],
  [5,'Design consultation',98000,'Paid','2026-09-11'],[6,'Custom dashboard',780000,'Paid','2026-09-22'],
  [7,'Automation package',620000,'Paid','2026-10-04'],[1,'Support retainer',350000,'Paid','2026-10-17'],
  [2,'CRM migration',850000,'Paid','2026-11-02'],[3,'API integration',430000,'Paid','2026-11-25'],
  [4,'Annual workspace',1200000,'Paid','2026-12-03'],[6,'Admin dashboard',480000,'Paid','2026-12-11'],
  [7,'Automation package',245000,'Processing','2026-12-17'],[8,'Product consultation',195000,'Pending','2026-12-20'],
  [1,'Customer portal',380000,'Paid','2026-12-21'],[2,'Team onboarding',220000,'Processing','2026-12-23'],
  [3,'Reporting module',320000,'Pending','2026-12-24'],[5,'Pilot subscription',90000,'Cancelled','2026-12-27'],
  [6,'Analytics workshop',180000,'Paid','2026-12-28']
].map(([n,description,amount,status,date],i)=>({id:'ORD-'+String(i+1).padStart(3,'0'),customerId:'CUS-'+String(n).padStart(3,'0'),description,amount,status,date}));
export function seedData(){return structuredClone({customers,orders})}
export function normalizeCustomer(value){
  const name=String(value.name??'').trim(),company=String(value.company??'').trim(),email=String(value.email??'').trim(),status=value.status??'Lead';
  if(!name||!company||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!['Active','Lead'].includes(status))throw Error('Enter a name, company and valid email.');
  return {name,company,email,status};
}
export function normalizeOrder(value,customers){
  const customerId=String(value.customerId??''),description=String(value.description??'').trim(),amount=Number(value.amount),date=String(value.date??''),status=value.status;
  if(!customers.some(c=>c.id===customerId)||!description||!Number.isSafeInteger(amount)||amount<0||amount>1000000000||!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||!STATUSES.includes(status))throw Error('Enter a valid customer, description, amount, date and status.');
  return {customerId,description,amount,date,status};
}
export function metrics(orders){
  const sum=status=>orders.filter(o=>status.includes(o.status)).reduce((a,o)=>a+o.amount,0);
  return {revenue:sum(['Paid']),outstanding:sum(['Pending','Processing']),orders:orders.length,paid:orders.filter(o=>o.status==='Paid').length};
}
export function searchRows(rows,query,keys){const q=String(query??'').trim().toLowerCase();return rows.filter(r=>keys.some(k=>String(r[k]??'').toLowerCase().includes(q)))}
export function patchOrder(orders,id,patch,customers){return orders.map(o=>o.id===id?{id,...normalizeOrder({...o,...patch},customers)}:o)}
export function monthlyRevenue(orders){
  const months=new Map();for(const o of orders){const month=o.date.slice(0,7);if(!months.has(month))months.set(month,{month,revenue:0,pipeline:0});const m=months.get(month);if(o.status==='Paid')m.revenue+=o.amount;else if(o.status!=='Cancelled')m.pipeline+=o.amount}
  return [...months.values()].sort((a,b)=>a.month.localeCompare(b.month));
}
export function csv(rows){return rows.map(row=>row.map(v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n')}
export function nextId(rows,prefix){const n=Math.max(0,...rows.map(r=>Number(r.id.split('-').at(-1))||0))+1;return prefix+'-'+String(n).padStart(3,'0')}
