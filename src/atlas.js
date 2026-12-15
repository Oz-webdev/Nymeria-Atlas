"use strict";
(function(){
const status=document.getElementById("map-status"),reset=document.getElementById("reset"),toggle=document.getElementById("toggle"),list=document.getElementById("locations");
document.getElementById("expand").addEventListener("click",()=>window.open(window.location.href,"_blank","noopener,noreferrer"));
if(typeof L==="undefined"){status.textContent="Interactive map unavailable: check your internet connection and reload.";reset.disabled=true;toggle.disabled=true;return;}
const {width,height,image,locations}=DEMO_MAP;
const bounds=L.latLngBounds([0,0],[height,width]);
const map=L.map("map",{crs:L.CRS.Simple,minZoom:-5,maxZoom:3,zoomSnap:.25,zoomDelta:.5,maxBounds:bounds.pad(.35),maxBoundsViscosity:.85,attributionControl:true});
map.attributionControl.setPrefix('<a href="https://leafletjs.com/" target="_blank" rel="noopener noreferrer">Leaflet</a>');
const terrain=L.imageOverlay(image,bounds,{alt:"Noncanonical procedural demonstration terrain",interactive:false});
terrain.on("load",()=>{document.querySelector(".fallback-map")?.remove();status.textContent="Demo terrain · Not campaign geography";});
terrain.on("error",()=>{status.textContent="Map artwork failed to load.";});
terrain.addTo(map);
function fit(){map.fitBounds(bounds,{padding:[14,14],animate:false});}
fit();
const markers=L.layerGroup().addTo(map),items=new Map();
function highlight(id){items.forEach((item,key)=>item.button.classList.toggle("active",key===id));}
function makePopup(location){const root=document.createElement("div");const type=document.createElement("p"),title=document.createElement("h3"),description=document.createElement("p");type.className="popup-type";type.textContent=location.type+" · demo";title.textContent=location.name;description.textContent=location.description;root.append(type,title,description);return root;}
const icon=L.divIcon({className:"atlas-marker",html:"<span></span>",iconSize:[26,26],iconAnchor:[13,13],popupAnchor:[0,-14]});
for(const location of locations){
 const point=imagePoint(location.x,location.y,width,height);
 const marker=L.marker(point,{icon,title:location.name,alt:location.name,keyboard:true,riseOnHover:true}).bindPopup(makePopup(location),{maxWidth:250}).bindTooltip(location.name,{direction:"top",offset:[0,-12],className:"atlas-label"}).addTo(markers);
 const button=document.createElement("button");button.type="button";
 const dot=document.createElement("span");dot.className="dot";dot.setAttribute("aria-hidden","true");
 const copy=document.createElement("span"),name=document.createElement("b"),type=document.createElement("small");name.textContent=location.name;type.textContent=location.type;copy.append(name,type);button.append(dot,copy);list.append(button);items.set(location.id,{button,marker});
 button.addEventListener("click",()=>{if(!map.hasLayer(markers)){markers.addTo(map);toggle.setAttribute("aria-pressed","true");}map.setView(point,Math.max(map.getZoom(),-.5),{animate:false});marker.openPopup();});
 marker.on("popupopen",()=>highlight(location.id));marker.on("popupclose",()=>highlight(null));
}
reset.addEventListener("click",()=>{map.closePopup();fit();});
toggle.addEventListener("click",()=>{const visible=map.hasLayer(markers);if(visible){map.closePopup();map.removeLayer(markers);}else markers.addTo(map);toggle.setAttribute("aria-pressed",String(!visible));});
if(typeof ResizeObserver!=="undefined"){let timer;const observer=new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>map.invalidateSize({pan:false}),80);});observer.observe(document.getElementById("map"));}
})();