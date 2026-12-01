// Monthly page report: every post and video of the last INSIGHTS_DAYS days (encrypted output, like insights-half).
process.env.DEMO_INSIGHTS = '1';
process.env.INSIGHTS_DAYS = process.env.INSIGHTS_DAYS || '32';
require('../autopost.js');
