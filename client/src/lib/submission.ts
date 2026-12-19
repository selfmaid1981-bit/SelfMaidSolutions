export async function withRequestId(kind:string, fields:Record<string,unknown>) {
  const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(fields)));
  const key="selfmaid:"+kind+":"+Array.from(new Uint8Array(hash)).join("-");
  const requestId=sessionStorage.getItem(key) || crypto.randomUUID();
  sessionStorage.setItem(key,requestId);
  return {...fields,requestId};
}
