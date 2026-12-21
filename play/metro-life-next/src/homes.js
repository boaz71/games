// Where the regulars live (in the new neighbourhoods; Ilse keeps her flat in Old
// Market). Positions are on the street of the station: door (x, z), the way the
// house faces (yaw: 0 = +z, PI = -z) and the house's front centre for the extras.
export const HOMES={
  brakk:{station:3,door:[33.5,-31.35],yaw:0,front:[32,-33],width:6,address:'21 Lantern Row',
    note:'Window boxes full of violets, and a bell that is far too loud.',feature:'flowers'},
  nyx:{station:4,door:[34.7,31.35],yaw:Math.PI,front:[34.7,33],width:7.2,address:'7 Kiln Hill',
    note:'Every tile on the step is numbered in pencil. There are 212.',feature:'numbers'},
  vesper:{station:7,door:[23.7,-31.35],yaw:0,front:[26.4,-33],width:8,address:'3 Observatory Hill',
    note:'A brass telescope on the balcony, and a notebook on the sill.',feature:'telescope'},
  teo:{station:6,door:[33.9,31.35],yaw:Math.PI,front:[35.5,33],width:6.4,address:'12 Harbour Gate',
    note:'An easel by the door with half a drawing of the quay.',feature:'easel'}
};
export const CAST={brakk:2,nyx:0,vesper:7,teo:3};
