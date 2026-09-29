export function planImport(rows,limit) {
  if(!Number.isInteger(limit)||limit<1||limit>100)throw new RangeError('Invalid limit');
  const sorted=[...rows].sort((a,b)=>a.row-b.row),counts={pending:0,succeeded:0,failed:0};
  for(const r of sorted)counts[r.status.toLowerCase()]++;
  let checkpoint=0;
  for(const r of sorted){if(r.row!==checkpoint+1||r.status==='PENDING')break;checkpoint=r.row;}
  return {next:sorted.filter(r=>r.status==='PENDING').slice(0,limit).map(r=>r.row),checkpoint,counts,completed:counts.pending===0};
}
