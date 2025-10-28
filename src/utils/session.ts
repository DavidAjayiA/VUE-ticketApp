export function setSession(obj:{token:string,email:string}){
  localStorage.setItem('ticketapp_session', JSON.stringify(obj))
}
export function getSession(){
  const s = localStorage.getItem('ticketapp_session')
  return s ? JSON.parse(s) : null
}
export function clearSession(){ localStorage.removeItem('ticketapp_session') }
