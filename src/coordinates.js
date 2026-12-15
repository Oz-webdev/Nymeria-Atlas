// Normalized image coordinates: x from left, y from top. Leaflet CRS.Simple uses upward y.
"use strict";
function imagePoint(x,y,width,height){if(![x,y,width,height].every(Number.isFinite)||x<0||x>1||y<0||y>1||width<=0||height<=0)throw new RangeError("Invalid normalized map coordinate");return [(1-y)*height,x*width]}
if(typeof module!=="undefined")module.exports={imagePoint};
