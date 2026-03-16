export default () => ({
    'strapi-csv-import-export': {
    config: {
      authorizedExports: [
        'api::machine.machine',
        'api::squad.squad',
        'api::player.player',
        'api::squad',
        'squad',
        'api::player.player'
      ],
      authorizedImports: [
        'api::squad.squad',
        'api::player.player',
        'api::squad',
        'api::player.player',
        'squad'
      ]
    }
  }
});

module.exports = {
  'strapi-csv-import-export': {
    config: {
      authorizedExports: [
        'api::machine.machine',
        'api::squad.squad',
        'api::player.player',
        'api::squad',
        'squad',
        'api::player.player'
      ],
      authorizedImports: [
        'api::squad.squad',
        'api::player.player',
        'api::squad',
        'api::player.player',
        'squad'
      ]
    }
  }
}
module.exports = ({ env }) => ({
  upload: {
    config: {
      breakpoints: null, // disattiva le versioni multiple
    },
  },
});