const subs='₀₁₂₃₄₅₆₇₈₉',sups='⁰¹²³⁴⁵⁶⁷⁸⁹';
export function normalize(s){return s.replace(/[₀-₉]/g,x=>String(subs.indexOf(x))).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([⁺⁻])/g,(_,n,sign)=>'^'+[...n].map(x=>sups.indexOf(x)).join('')+(sign==='⁺'?'+':'-')).replace(/⁺/g,'+').replace(/⁻/g,'-').replace(/[＝=]/g,'→').replace(/<=>|<->|⇄|↔|⇋/g,'⇌').replace(/->|⇒/g,'→').replace(/[（]/g,'(').replace(/[）]/g,')').replace(/\((aq|s|l|g)\)|[↑↓]/gi,'').replace(/\s+/g,'').toLowerCase();}
export function termSets(s){s=normalize(s);const sides=s.split(/[→⇌]/);if(sides.length!==2)return null;return sides.map(side=>side.split(/\+(?=[0-9a-z])/g).map(t=>t.replace(/^\d+/,'')).sort().join('|'));}
export function findReactions(catalog,query,book=''){
 const pool=catalog.filter(r=>!book||r.book===book),q=normalize(query.trim());if(!q)return pool;
 const exact=pool.filter(r=>normalize(r.equation)===q);if(exact.length)return exact;
 const set=termSets(q);if(set){const matched=pool.filter(r=>{const rs=termSets(r.equation);return rs[0]===set[0]&&rs[1]===set[1]||r.reactions[0].reversible&&rs[0]===set[1]&&rs[1]===set[0];});if(matched.length)return matched;}
 return pool.filter(r=>[r.title,r.topic,r.point,r.equation,r.book].some(x=>normalize(x).includes(q))||r.species.some(s=>normalize(s.id)===q));
}
