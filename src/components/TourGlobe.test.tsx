import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TourGlobe } from "./TourGlobe";

const mock = vi.hoisted(() => ({
  handlers: {} as Record<string, () => void>,
  style: { layers: [] } as { layers: unknown[] } | undefined,
  flyTo: vi.fn(),
  setSky: vi.fn(),
  setPaintProperty: vi.fn(),
  setLayoutProperty: vi.fn(),
  setLayerZoomRange: vi.fn(),
  language: "de",
}));

vi.mock("@/lib/i18n", () => ({ useLanguage: () => ({ language: mock.language }) }));
vi.mock("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url", () => ({ default: "worker.js" }));
vi.mock("maplibre-gl", () => ({
  setWorkerUrl: vi.fn(),
  Map: class {
    on(event: string, handler: () => void) { mock.handlers[event] = handler; }
    getStyle() { return mock.style; }
    getSource() { return undefined; }
    getLayer(id: string) { return id !== "tour-earth" ? { id } : undefined; }
    setPaintProperty = mock.setPaintProperty;
    setLayoutProperty = mock.setLayoutProperty;
    setLayerZoomRange = mock.setLayerZoomRange;
    setProjection() {}
    setSky = mock.setSky;
    addControl() {}
    loaded() { return true; }
    flyTo = mock.flyTo;
    remove() {}
    dragRotate = { disable() {} };
    touchZoomRotate = { enable() {} };
  },
  NavigationControl: class {},
  Marker: class {
    constructor({ element }: { element: HTMLElement }) { document.body.appendChild(element); }
    setLngLat() { return this; }
    addTo() { return this; }
  },
}));

beforeEach(() => {
  mock.handlers = {};
  mock.style = { layers: [] };
  mock.language = "de";
  vi.clearAllMocks();
});
afterEach(cleanup);

describe("TourGlobe", () => {
  it("keeps the globe visible after a recoverable tile error", () => {
    render(<TourGlobe selectedId="bgc-premium-condo" onSelect={vi.fn()} />);
    act(() => mock.handlers.error());
    expect(screen.queryByText(/Der Globus konnte nicht geladen werden/)).not.toBeInTheDocument();
    act(() => mock.handlers.load());
    expect(screen.getByTestId("tour-globe")).toHaveAttribute("data-loaded", "true");
  });

  it("shows the fallback when no style is available", () => {
    render(<TourGlobe selectedId="bgc-premium-condo" onSelect={vi.fn()} />);
    mock.style = undefined;
    act(() => mock.handlers.error());
    expect(screen.getByText(/Der Globus konnte nicht geladen werden/)).toBeInTheDocument();
  });

  it("reveals the orbit background and zooms to an already selected marker", () => {
    const onSelect = vi.fn();
    render(<TourGlobe selectedId="bgc-premium-condo" onSelect={onSelect} />);
    act(() => mock.handlers["style.load"]());
    expect(mock.setSky).toHaveBeenCalledWith(expect.objectContaining({ "sky-color": "rgba(0, 0, 0, 0)" }));
    mock.flyTo.mockClear();
    screen.getByRole("button", { name: "BGC Premium Condo, Bonifacio Global City, Philippinen" }).click();
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "bgc-premium-condo" }));
    expect(mock.flyTo).toHaveBeenCalledWith(expect.objectContaining({ center: [121.045, 14.55], zoom: 4.4 }));
  });

  it("shows blue water and progressively reveals city, town and village names", () => {
    render(<TourGlobe selectedId="bgc-premium-condo" onSelect={vi.fn()} />);
    screen.getByLabelText("Interaktiver Globus mit Tour-Standorten").style.setProperty("--tour-ocean", "203 65% 36%");
    act(() => mock.handlers["style.load"]());
    expect(mock.setPaintProperty).toHaveBeenCalledWith("water", "fill-color", "hsl(203, 65%, 36%)");
    expect(mock.setPaintProperty).toHaveBeenCalledWith("waterway", "line-color", "hsl(203, 65%, 36%)");
    for (const [id, zoom] of [["label_city", 3], ["label_city_capital", 3], ["label_town", 6], ["label_village", 9]]) {
      expect(mock.setLayerZoomRange).toHaveBeenCalledWith(id, zoom, 24);
      expect(mock.setLayoutProperty).toHaveBeenCalledWith(id, "icon-optional", true);
    }
  });
});