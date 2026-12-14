import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { build } from 'esbuild'
import postcss from 'postcss'
import tailwind from 'tailwindcss'
import { brand } from '../src/app/config/brand.js'
const source = path => readFile(path, 'utf8')
const order = ['lib/dom','lib/persist','bpml','icons','core','entityRegistry','rules','seed','gov','help','ui','h_gov','h_ops','h_pp','h_q','h_fi','main']
const entityBundle = await build({entryPoints:['src/app/entities.ts'],bundle:true,minify:true,write:false,format:'iife',globalName:'erpModels'})
const registry = entityBundle.outputFiles[0].text + `
for (const entity of erpModels.entities) {
  T(...entity.registration)
  TABLES[entity.key].validation = entity.validation
  let initialized = false
  Object.defineProperty(DB, entity.key, {
    enumerable: true,
    get: () => initialized ? entity.rows : undefined,
    set: rows => { entity.rows = rows; initialized = true }
  })
}`
const modules = await Promise.all(order.map(name => name === 'entityRegistry' ? registry : source('src/' + name + '.js')))
const bundle = await build({entryPoints:['src/app/App.jsx'],bundle:true,minify:true,write:false,format:'iife',define:{'process.env.NODE_ENV':'"production"'}})
const css = await postcss([tailwind('./tailwind.config.cjs')]).process('@tailwind utilities;', {from:undefined})
const scripts = ['const ERP_BRAND=' + JSON.stringify(brand),...modules,bundle.outputFiles[0].text].join('\n;\n').replace(/<\/script/gi,'<\\/script')
const style = [await source('src/app/config/tokens.css'),await source('src/style.css'),css.css].join('\n')
const title = brand.title.replaceAll('&','&amp;').replaceAll('<','&lt;')
await mkdir('dist',{recursive:true})
await writeFile('dist/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+style+'</style></head><body><div id="root"></div><script>'+scripts+'</script></body></html>')



