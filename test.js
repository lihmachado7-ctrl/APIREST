const dns = require('dns');

dns.resolveSrv(
  '_mongodb._tcp.cluster0.itcugyk.mongodb.net',
  (err, records) => {
    console.log('Error:', err);
    console.log('Records:', records);
  }
);