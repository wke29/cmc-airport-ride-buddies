// All timestamps use the app’s Pacific wall-clock representation.
export const ACTIVE_EVENT={id:'winter-2026',name:'Winter break 2026–27',returnDefaultDate:'2027-01-01'};
export function defaultDirection(now){return now>=Date.parse(ACTIVE_EVENT.returnDefaultDate+'T00:00Z')?'inbound':'outbound';}
export function eventRides(rides){return rides.filter(r=>r.event_id===ACTIVE_EVENT.id);}
export function hasEventSetup(profile,rides){return !!profile?.setup_complete&&eventRides(rides).length>0;}
