import catalog from '../catalog/catalog.json' with { type: 'json' };
export const systemSounds=catalog.items;
export function searchSounds(query=''){const q=query.trim().toLowerCase();return systemSounds.filter(x=>!q||(x.name+' '+x.category+' '+x.id).toLowerCase().includes(q));}
