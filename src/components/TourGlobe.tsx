import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import maplibreWorker from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { useLanguage } from "@/lib/i18n";
import { virtualTours, type VirtualTour } from "@/lib/tours";

maplibregl.setWorkerUrl(maplibreWorker);

type TourGlobeProps = {
  selectedId: string;
  onSelect: (tour: VirtualTour) => void;
};

export function TourGlobe({ selectedId, onSelect }: TourGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Record<string, HTMLButtonElement>>({});
  const [failed, setFailed] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: "https://tiles.openfreemap.org/styles/positron",
        center: [20, 28],
        zoom: 1.25,
        minZoom: 0.8,
        maxZoom: 12,
        attributionControl: { compact: true },
      });
    } catch {
      setFailed(true);
      return;
    }

    mapRef.current = map;
    map.on("style.load", () => map.setProjection({ type: "globe" }));
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    map.dragRotate.disable();
    map.touchZoomRotate.enable();

    virtualTours.forEach((tour) => {
      const element = document.createElement("button");
      element.type = "button";
      element.className = "tour-map-marker";
      element.setAttribute("aria-label", `${tour.title}, ${tour.location[language]}`);
      const dot = document.createElement("span");
      dot.className = "tour-map-marker-dot";
      element.appendChild(dot);
      element.addEventListener("click", () => onSelect(tour));
      markersRef.current[tour.id] = element;
      new maplibregl.Marker({ element }).setLngLat(tour.coordinates).addTo(map);
    });

    map.on("error", () => {
      if (!map.loaded()) setFailed(true);
    });

    return () => {
      Object.values(markersRef.current).forEach((marker) => marker.remove());
      markersRef.current = {};
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      marker.classList.toggle("tour-map-marker-active", id === selectedId);
      marker.setAttribute("aria-pressed", String(id === selectedId));
    });
    const selected = virtualTours.find((tour) => tour.id === selectedId);
    if (selected && mapRef.current?.loaded()) {
      mapRef.current.flyTo({ center: selected.coordinates, zoom: 4.4, duration: 1400, essential: false });
    }
  }, [selectedId]);

  return (
    <div className="relative h-[520px] overflow-hidden bg-secondary lg:h-[680px]">
      <div ref={containerRef} className="absolute inset-0" aria-label={language === "de" ? "Interaktiver Globus mit Tour-Standorten" : "Interactive globe with tour locations"} />
      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-secondary p-8 text-center">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {language === "de" ? "Der Globus konnte nicht geladen werden. Sie können Ihre Tour weiterhin in der Liste auswählen und direkt öffnen." : "The globe could not be loaded. You can still select a tour from the list and open it directly."}
          </p>
        </div>
      )}
      <div className="pointer-events-none absolute bottom-5 left-5 border border-hero-foreground/15 bg-hero/90 px-4 py-3 text-xs text-hero-muted backdrop-blur">
        {language === "de" ? "Ziehen zum Drehen · Zoomen für Standorte" : "Drag to rotate · Zoom to explore locations"}
      </div>
    </div>
  );
}
