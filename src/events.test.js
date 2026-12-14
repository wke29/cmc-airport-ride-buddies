import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ACTIVE_EVENT,defaultDirection,eventRides,hasEventSetup} from './events.js';
test('winter requires a new trip while keeping saved contact eligibility',()=>{
 const profile={setup_complete:true};
 const archived={event_id:'thanksgiving-2026'};
 const current={event_id:ACTIVE_EVENT.id,status:'canceled'};
 assert.equal(hasEventSetup(profile,[archived]),false);
 assert.equal(hasEventSetup(profile,[archived,current]),true);
 assert.equal(hasEventSetup(null,[current]),false);
 assert.deepEqual(eventRides([archived,current]),[current]);
});
test('direction changes at configured Pacific wall-clock boundary',()=>{
 assert.equal(defaultDirection(Date.parse('2026-12-31T23:59Z')),'outbound');
 assert.equal(defaultDirection(Date.parse('2027-01-01T00:00Z')),'inbound');
});
