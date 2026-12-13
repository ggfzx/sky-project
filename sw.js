const prefix='sky-'+self.registration.scope+'::',version=prefix+'31d208d11524f1',assets={"app.js": "a54e30c8d1a0d500e61620d3b65547508d49af3a8c55a0ad448c2cdba3d3f0c4", "index.html": "2061507a20cb26a057cfeac3f016fc9d132f54a21ca8bffe8da2121e1189ecb7", "ui.css": "5b1c8975a6c45f6525b14938255af57addb6a44dff7c93dd8581e5d9fc8fa91b", "sky.webmanifest": "c49f48116681a229ef018a63f437c0fffc241cc6cd4abf4fdbd395156a130e07", "icon.png": "23e8017e8a63e4955bf664c04ae29b3ddc6fc1ab0e7fa95bb7969b3db4e0e635", "index.bin": "3a5df3b0feea55c90f18097bf938cf2a47e58e531ebf3d5180b0655d07e9a579", "book0.bin": "4c506e7bd6698157add430afbcb7fd4f75e8f8cb04dccddf58cda482cb39ad50", "book1.bin": "c0e5577353d627db69433dc8252b6abbe29bb68cee5c0738502158cf4b882c71", "book2.bin": "8b32c4c96040ea1ce5ef2fdc81dea344a9cab4bb78fbbdfb16e182a6e9832d64", "book3.bin": "3653eb30cd7cbf43a5e2768d48aa5618922007c257f0363a068c8f243985bbbf"}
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
self.onmessage=e=>{if(e.data==='activate')self.skipWaiting()}
self.onactivate=e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(version).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))}
