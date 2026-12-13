'use strict';
const sdk=require('../70d-v04/index.cjs');
const integration=require('./integration.cjs');
module.exports={...sdk,...integration,createIntegratedSession:({data,engines})=>integration.createSession({data,engines,sdk})};
