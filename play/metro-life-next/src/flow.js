// Where the traveller may go in the airport, read by the doors and barriers of the terminal (blocks with open()).
// game.js sets it each frame from the trip and the player's position: screened opens the flap gates after the
// security arches, boarded opens the jet bridge door at Gate A1, airside opens the one-way arrivals exit back to
// the platform (it lets people out of the airside, never in).
export const flow={screened:false,boarded:false,airside:false,arriving:false};   // arriving: back from a flight, until the bag is collected
// The plan of the terminal (station 2, local coordinates): the glass wall between the platform and the airside,
// the security line across the hall, the arrivals exit in the platform wall, the jet bridge to the aircraft.
export const PLAN={wall:9.62,line:18.6,arrivals:[-25.2,-16.4],bridge:{z:-22.076,from:32.25,to:47.2,half:1.08},
  connector:{x0:27.03,x1:31.95,z0:-23.7,z1:-14.82}};
export function airsideAt(x,z){return x>PLAN.wall+.05&&z<PLAN.line}
