"use client";

import { useEffect, useRef } from "react";
import type { Map } from "leaflet";
import "leaflet/dist/leaflet.css";

export type Point = [number, number];

const semnan: Point = [35.5769, 53.392];

export function LocationMap({
  value,
  onChange,
}: {
  value: Point | null;
  onChange?: (p: Point) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: Map | undefined;
    let cancelled = false;

    import("leaflet").then(({ default: L }) => {
      if (cancelled || !ref.current) return;
      map = L.map(ref.current).setView(value ?? semnan, value ? 15 : 13);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map);

      const marker = L.circleMarker(value ?? semnan, {
        radius: 10,
        color: "#f28c0f",
        fillOpacity: 0.8,
      });
      if (value) marker.addTo(map);

      if (onChange) {
        map.on("click", (e) => {
          marker.setLatLng(e.latlng).addTo(map!);
          onChange([e.latlng.lat, e.latlng.lng]);
        });
      }
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
    // نقشه فقط یک بار ساخته می‌شه
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      dir="ltr"
      className="isolate z-0 h-64 w-full rounded-xl border"
    />
  );
}
