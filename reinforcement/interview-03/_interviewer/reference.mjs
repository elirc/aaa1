export function dedupeLeads(rows) {
  const first=new Map(),accepted=[],duplicates=[];
  for(const row of rows) {
    const email=row.email.trim().toLowerCase();
    if(email&&first.has(email))duplicates.push({row:row.row,duplicateOf:first.get(email)});
    else {accepted.push(row);if(email)first.set(email,row.row);}
  }
  return {accepted,duplicates};
}
