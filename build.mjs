import {projects,settings} from './projects.mjs'
import {mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {fileURLToPath} from 'node:url';process.chdir(fileURLToPath(new URL('./creative-lab/',import.meta.url)))
const origin=process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'')
const host=origin?new URL(origin).origin:''
await import("./pages.mjs")
const home=readFileSync('../index.html','utf8')
writeFileSync('../index.html',home.replace(/((?:og:image|twitter:image)" content=")[^"]+/g,(_,prefix)=>prefix+host+'/portfolio.webp'))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const head=(title,desc)=>`<link rel="icon" href="/icon.svg"><title>${esc(title)} · Ganesh Bahadur Khatri</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${host}/lab.png"><link rel="stylesheet" href="/creative-lab/lab.css">`
const start='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
const script='<script type="module" src="/creative-lab/run.mjs"></script>'
writeFileSync('index.html',start+head('Creative Lab','Interactive studies in light, motion and code.')+'<link rel="stylesheet" href="/common.css"><body class="gallery"><header class="modebar"><a href="/lab/#art">← Lab rooms</a></header><h1>Motion studies<i>.</i></h1><script type="module" src="/common.mjs"></script><section></section>'+script)
for(const p of projects){
 if(!/^[a-z0-9-]+$/.test(p.slug))throw Error('Invalid slug')
 mkdirSync(p.slug,{recursive:true})
 const path=p.slug+'/index.html'
 if(p.visible===false){rmSync(path,{force:true});continue}
 const meta=head(p.title,p.description)
 const controls=`<nav><a href="/creative-lab/">← Gallery</a><button id="pause">Pause</button><button id="sound">Sound off</button><button id="share">Share</button><button id="full">Full screen</button></nav>`
 const html=p.slug==='eternal-bouquet'?readFileSync('bouquet.template','utf8').split('<script')[0].replace(/<title>.*<\/title>/,meta)+''+controls:start+meta+`<body class="stage"><canvas tabindex="0" aria-label="${esc(p.description)}"></canvas>${controls}<aside><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p>${p.slug==='eternal-fireworks'?'<input aria-label="Dedication" maxlength="36">':''}<button id="replay">↻ Replay</button></aside>`
 writeFileSync(path,html+script)
}
await import('./archive.mjs')
