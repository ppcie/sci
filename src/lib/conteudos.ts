import { getCollection, type CollectionEntry } from 'astro:content';
import { areas } from '../data/areas';
import { modulos } from '../data/modulos';
export type Conteudo = CollectionEntry<'conteudos'>;
export const moduleUrl = (area: string, module: string) => `/areas/${area}/${module}/`;
export const contentUrl = (entry: Conteudo) => `${moduleUrl(entry.data.area, entry.data.module)}${entry.data.slug}/`;
export async function publicados() {
 const entries = await getCollection('conteudos', ({data}) => !data.draft);
 const active = entries.filter(e=>areas.some(a=>a.slug===e.data.area&&a.available));
 const urls = new Set<string>();
 for(const e of active){if(!modulos.some(m=>m.area===e.data.area&&m.slug===e.data.module))throw new Error(`Módulo não cadastrado: ${e.id}`);const url=contentUrl(e);if(urls.has(url))throw new Error(`Rota duplicada: ${url}`);urls.add(url);}
 const rank=(e:Conteudo)=>modulos.find(m=>m.area===e.data.area&&m.slug===e.data.module)?.n??0;
 return active.sort((a,b)=>rank(a)-rank(b)||a.data.order-b.data.order||a.data.title.localeCompare(b.data.title,'pt-BR'));
}
