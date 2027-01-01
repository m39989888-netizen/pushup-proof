const webpush = require('web-push');
const c = JSON.parse(process.env.PUSH_CONFIG);
webpush.setVapidDetails(process.env.SITE_URL, c.publicKey, c.privateKey);
webpush.sendNotification(c.subscription, '').then(
  () => console.log('Sent'),
  e => { console.error(e.statusCode, e.body); process.exit(1); }
);
