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
  const onSelectRef = useRef(onSelect);
  const selectedIdRef = useRef(selectedId);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { language } = useLanguage();
  onSelectRef.current = onSelect;
  selectedIdRef.current = selectedId;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: "https://tiles.openfreemap.org/styles/positron",
        center: [121, 20],
        zoom: 1.25,
        minZoom: 0.8,
        maxZoom: 18,
        attributionControl: { compact: true },
      });
    } catch {
      setFailed(true);
      return;
    }

    mapRef.current = map;
    map.on("style.load", () => {
      map.setProjection({ type: "globe" });
      map.setSky({
        "sky-color": "rgba(0, 0, 0, 0)",
        "horizon-color": "rgba(0, 0, 0, 0)",
        "sky-horizon-blend": 0,
        "atmosphere-blend": 0,
      });
      // The existing style supplies this satellite source but does not render it.
      // Show it at globe scale, retaining detailed vector mapping when zoomed in.
      if (map.getSource("ne2_shaded") && !map.getLayer("tour-earth")) {
        const firstDetailLayer = map.getStyle().layers.find((layer) => layer.type !== "background")?.id;
        map.addLayer({
          id: "tour-earth",
          type: "raster",
          source: "ne2_shaded",
          maxzoom: 6,
          paint: { "raster-opacity": ["interpolate", ["linear"], ["zoom"], 2, 1, 6, 0] },
        }, firstDetailLayer);
      }
      if (map.getLayer("water")) {
        const ocean = getComputedStyle(containerRef.current!).getPropertyValue("--tour-ocean").trim();
        const oceanColor = `hsl(${ocean.split(/\s+/).join(", ")})`;
        map.setPaintProperty("water", "fill-color", oceanColor);
        if (map.getLayer("waterway")) map.setPaintProperty("waterway", "line-color", oceanColor);
      }
      // Keep real place labels progressively visible, even if a dot sprite fails.
      const placeLabels = [
        { id: "label_city", minZoom: 3, size: 13 },
        { id: "label_city_capital", minZoom: 3, size: 14 },
        { id: "label_town", minZoom: 6, size: 12 },
        { id: "label_village", minZoom: 9, size: 11 },
      ];
      placeLabels.forEach(({ id, minZoom, size }) => {
        if (!map.getLayer(id)) return;
        map.setLayerZoomRange(id, minZoom, 24);
        map.setLayoutProperty(id, "visibility", "visible");
        map.setLayoutProperty(id, "icon-optional", true);
        map.setLayoutProperty(id, "text-size", ["interpolate", ["linear"], ["zoom"], minZoom, size, 14, size + 5]);
        map.setPaintProperty(id, "text-color", "hsl(204, 31%, 12%)");
        map.setPaintProperty(id, "text-halo-color", "rgba(255, 255, 255, 0.95)");
        map.setPaintProperty(id, "text-halo-width", 1.5);
      });
    });
    map.on("load", () => {
      setLoaded(true);
      setFailed(false);
    });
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
      element.addEventListener("click", () => {
        onSelectRef.current(tour);
        if (selectedIdRef.current === tour.id) {
          map.flyTo({ center: tour.coordinates, zoom: 4.4, duration: 1400, essential: false });
        }
      });
      markersRef.current[tour.id] = element;
      new maplibregl.Marker({ element }).setLngLat(tour.coordinates).addTo(map);
    });

    map.on("error", () => {
      // A failed tile is recoverable; only an unavailable style blocks the map.
      if (!map.getStyle()) setFailed(true);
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

  useEffect(() => {
    virtualTours.forEach((tour) => {
      markersRef.current[tour.id]?.setAttribute("aria-label", `${tour.title}, ${tour.location[language]}`);
    });
  }, [language]);

  return (
    <div className="tour-orbit relative h-[520px] overflow-hidden lg:h-[680px]" data-testid="tour-globe" data-loaded={loaded}>
      <div ref={containerRef} className="absolute inset-0" aria-label={language === "de" ? "Interaktiver Globus mit Tour-Standorten" : "Interactive globe with tour locations"} />
      {!loaded && !failed && (
        <div role="status" className="pointer-events-none absolute left-5 top-5 bg-hero/90 px-4 py-3 text-xs text-hero-muted">
          {language === "de" ? "Globus wird geladen …" : "Loading globe …"}
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 grid place-items-center bg-hero p-8 text-center">
          <p className="max-w-md text-sm leading-relaxed text-hero-muted">
            {language === "de" ? "Der Globus konnte nicht geladen werden. Sie können Ihre Tour weiterhin in der Liste auswählen und direkt öffnen." : "The globe could not be loaded. You can still select a tour from the list and open it directly."}
          </p>
        </div>
      )}
      <div className="pointer-events-none absolute bottom-12 left-5 border border-hero-foreground/15 bg-hero/90 px-4 py-3 text-xs text-hero-muted backdrop-blur sm:bottom-5">
        {language === "de" ? "Ziehen zum Drehen · Zoomen für Standorte" : "Drag to rotate · Zoom to explore locations"}
      </div>
    </div>
  );
}
