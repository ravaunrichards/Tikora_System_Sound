const KEY='tikora.system-sound.preferences.v1';
const defaults={enabled:true,masterVolume:0.7,selectedByAction:{},favorites:[]};
export function readPreferences(storage=globalThis.localStorage){try{return {...defaults,...JSON.parse(storage?.getItem(KEY)??'null')}}catch{return {...defaults}}}
export function savePreferences(value,storage=globalThis.localStorage){const clean={...defaults,...value,masterVolume:Math.max(0,Math.min(1,Number(value.masterVolume??defaults.masterVolume)))};storage?.setItem(KEY,JSON.stringify(clean));return clean}
export function resetPreferences(storage=globalThis.localStorage){storage?.removeItem(KEY);return {...defaults}}
