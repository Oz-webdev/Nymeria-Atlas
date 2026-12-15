// Noncanonical sample data. Never add confidential or DM-only coordinates here.
"use strict";
const DEMO_MAP = {
  "image": "assets/maps/demo-terrain.svg",
  "width": 1600,
  "height": 900,
  "locations": [
    {
      "id": "demo-1",
      "name": "Harbour marker",
      "type": "Settlement",
      "x": 0.31,
      "y": 0.67,
      "description": "Example settlement popup. Final locations will be placed using approved campaign geography."
    },
    {
      "id": "demo-2",
      "name": "Highland marker",
      "type": "Landmark",
      "x": 0.46,
      "y": 0.35,
      "description": "Example terrain landmark. This location is not campaign canon."
    },
    {
      "id": "demo-3",
      "name": "Lakeside marker",
      "type": "Settlement",
      "x": 0.57,
      "y": 0.52,
      "description": "Example of a marker beside an inland lake. Player wiki links will be added after approval."
    },
    {
      "id": "demo-4",
      "name": "Eastern marker",
      "type": "Point of interest",
      "x": 0.73,
      "y": 0.43,
      "description": "Example point of interest. All coordinates are provisional."
    }
  ]
};
