const prefix='sky-'+self.registration.scope+'::',version=prefix+'001def159d8b44',assets={"app.js": "9c131a0d5ba8274f32bf8683f53bea2220a62b326ed5fc5755a1d792ab29e2eb", "index.html": "2061507a20cb26a057cfeac3f016fc9d132f54a21ca8bffe8da2121e1189ecb7", "ui.css": "88547d00421e17291b2d0f45c96ecac0debfba83c5651ea0fd85d49e8036e889", "sky.webmanifest": "c49f48116681a229ef018a63f437c0fffc241cc6cd4abf4fdbd395156a130e07", "icon.png": "23e8017e8a63e4955bf664c04ae29b3ddc6fc1ab0e7fa95bb7969b3db4e0e635", "index.bin": "34949c512bcfc0f1a9d2ce965599b930bc9a3c47e39ee1855431fcb80b279f95", "book0.bin": "5d2aefc9e96fadfd6b28599c2ad6fe607a039d3b1ea90f3a2daf609b556dc867", "book1.bin": "3b25880504421320b44eca5e0801c06dac0027ec00bea898b60d7adb867777c8", "book2.bin": "fcde8804ac0c5895c742289d8c56b595070c150ad55f7a537e48e50d95bfeb5d", "book3.bin": "9d4e3692d3b39223152e339fa7e78fc39472082055d075815bf3f096fa2a1d3a"}
const hash=async r=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(version),keys=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version)
 const old=keys.length?await caches.open(keys.at(-1)):null
 for(const [path,digest] of Object.entries(assets)){
 let r=old&&await old.match(path)
 if(!r||await hash(r)!==digest)r=await fetch(path,{cache:'reload'})
 if(!r.ok||await hash(r)!==digest)throw Error('资源校验未通过 '+path)
 await cache.put(path,r.clone())
 if(path==='index.html')await cache.put('./',r.clone())
 }
})())
self.onmessage=e=>{if(e.data==='version')e.ports[0]?.postMessage('V0.6.3');if(e.data==='activate')self.skipWaiting()}
self.onactivate=e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(version).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))}
