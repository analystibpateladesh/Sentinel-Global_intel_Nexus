import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { TacticalPin } from "@/routes/strategy-room";

function makeIcon(color: string) {
  return L.divIcon({
    className: "",
    html: `<div style="width:18px;height:18px;border-radius:50%;background:${color};border:2px solid #0a0a0a;box-shadow:0 0 12px ${color}"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function ClickHandler({ onAdd }: { onAdd: (lat: number, lng: number) => void }) {
  useMapEvents({ click(e) { onAdd(e.latlng.lat, e.latlng.lng); } });
  return null;
}

interface Props {
  pins: TacticalPin[];
  onAdd: (lat: number, lng: number) => void;
  onRemove: (id: string) => void;
  types: ReadonlyArray<{ id: string; color: string; label: string }>;
}

export function StrategyMap({ pins, onAdd, onRemove, types }: Props) {
  return (
    <MapContainer center={[20, 20]} zoom={2} minZoom={2} className="h-full w-full" worldCopyJump>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap &copy; CARTO'
      />
      <ClickHandler onAdd={onAdd} />
      {pins.map((p) => {
        const color = types.find((t) => t.id === p.type)?.color ?? "#fff";
        return (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={makeIcon(color)}>
            <Popup>
              <div className="font-mono text-xs">
                <div className="text-amber">{p.type.toUpperCase()}</div>
                <div className="font-bold">{p.label}</div>
                <div className="opacity-60 text-[10px]">{p.lat.toFixed(3)}, {p.lng.toFixed(3)}</div>
                <button onClick={() => onRemove(p.id)} className="mt-2 text-red-400 hover:underline">Remove pin</button>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
