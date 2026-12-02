// سوق دارفور - Service Worker للتنبيهات
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){var d={};try{d=e.data.json()}catch(_){d={title:'سوق دارفور',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'سوق دارفور',{body:d.body||'',dir:'rtl',lang:'ar',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}return self.clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}))});
