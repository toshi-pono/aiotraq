// domutils 4 no longer re-exports isTag, which older selector engines use.
module.exports = { ...require('domutils'), isTag: require('domhandler').isTag };
