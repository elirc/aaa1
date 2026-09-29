export function previewImport(rows,existingEmails=[]) {
  const seen=new Set(existingEmails.map(e=>e.trim().toLowerCase()));
  const ready=[],rejected=[];
  rows.forEach((record,index)=>{
    const row=index+1;
    const firstName=typeof record.firstName==='string'?record.firstName.trim():'';
    const email=typeof record.email==='string'?record.email.trim().toLowerCase():'';
    let reason=null;
    if (!firstName) reason='name_required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) reason='email_invalid';
    else if (seen.has(email)) reason='duplicate';
    if (reason) rejected.push({row,reason});
    else {seen.add(email);ready.push({row,firstName,email});}
  });
  return {ready,rejected,counts:{total:rows.length,ready:ready.length,rejected:rejected.length}};
}
