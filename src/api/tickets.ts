export type Ticket = { id:string, title:string, status:'open'|'in_progress'|'closed', description?:string, createdAt:string }
const STORAGE = 'ticketapp_tickets_v1'
const sleep = (ms=200)=> new Promise(r=>setTimeout(r,ms))
function validate(payload:any){
  if(!payload.title || !payload.status) throw new Error('Validation: title and status required')
  if(!['open','in_progress','closed'].includes(payload.status)) throw new Error('Validation: invalid status')
  if(payload.description && payload.description.length>1000) throw new Error('Validation: description too long')
}
export const api = {
    getTickets: () => [
    { id: 1, title: 'Test Ticket' },
    { id: 2, title: 'Another Ticket' }
  ],
  async list(){ await sleep(); return JSON.parse(localStorage.getItem(STORAGE)||'[]') as Ticket[] },
  async create(p:any){ await sleep(); validate(p); const list = JSON.parse(localStorage.getItem(STORAGE)||'[]'); const t={...p,id:Date.now().toString(),createdAt:new Date().toISOString()}; list.unshift(t); localStorage.setItem(STORAGE,JSON.stringify(list)); return t },
  async update(id:string, patch:any){ await sleep(); const list=JSON.parse(localStorage.getItem(STORAGE)||'[]'); const idx=list.findIndex((x:any)=>x.id===id); if(idx===-1) throw new Error('Ticket not found'); const merged={...list[idx],...patch}; validate(merged); list[idx]=merged; localStorage.setItem(STORAGE,JSON.stringify(list)); return merged },
  async remove(id:string){ await sleep(); let list=JSON.parse(localStorage.getItem(STORAGE)||'[]'); list=list.filter((x:any)=>x.id!==id); localStorage.setItem(STORAGE,JSON.stringify(list)); return true }
};
