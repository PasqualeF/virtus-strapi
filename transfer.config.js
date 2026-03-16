// transfer.config.js
module.exports = {
  strategy: 'relaxed',
  from: {
    url: 'http://localhost:1337',
    auth: {
      token: '095cedc7fecb203b88d772f2d1ee375673a594fb2e2575023b234c7dce2d86ec8efd412216139a33a2b7c665e9463be62f442abd91fa508601e7d90abb2f6fe0473e0fe57f46d75cf6b64bba88983e5708f50b4d16fd762fcafcfa054b1469fae5f66d9dd6f1269a222657a3a6ed2f9a4aa250947d9e6c09ad71b2d759596ee8',
    },
  },
  to: {
    url: 'http://195.201.238.79:1337',
    auth: {
      token: '00dadb53d9ad1b4355658bd06dd6ba95996c4453a4d260629489e6f9e67b76e88bfd066569c7b1cd63f51b435fd27d63094988cb1c3c6ed37779e7203fad02d718d4a9ddced3992ef43b83b13e345e0c9a3cae3b4eea271223cadbf42cfd1ae5b307334b644233309fc3f0577555c9485b2ffba38d4d8f46f6a45a25fbd87820',
    },
  },
};


curl http://195.201.238.79:1337/admin/transfer/init
