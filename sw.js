'use strict';
const CACHE='figs-menu-ivory-v3';
const HOME=new URL('./',self.location.href).href;
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.add(HOME)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('figs-menu-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{if(event.request.mode!=='navigate'||event.request.method!=='GET'||!event.request.url.startsWith(HOME))return;event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(HOME,copy)).catch(()=>{}));}return response;}).catch(()=>caches.open(CACHE).then(cache=>cache.match(HOME)).then(response=>response||Response.error())));});
