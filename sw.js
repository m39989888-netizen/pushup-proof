self.addEventListener('push', e => e.waitUntil(
  self.registration.showNotification('Pushup time', { body: 'Open the app and record your set.', icon: 'icon.png' })
));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
