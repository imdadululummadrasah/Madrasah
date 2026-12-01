// কোনো ডাটা ক্যাশ করা হয় না (নিরাপত্তার জন্য); শুধু ইনস্টলযোগ্য করার জন্য।
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method==="GET")e.respondWith(fetch(e.request));});
