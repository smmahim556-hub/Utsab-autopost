// Preview run of tools/cover-run.js (renders covers into preview/cover/, posts nothing).
process.env.DRY = '1'; process.env.COVER_MAX = process.env.COVER_MAX || '40'; process.env.COVER_HOURS = process.env.COVER_HOURS || '36';
require('./cover-run');
