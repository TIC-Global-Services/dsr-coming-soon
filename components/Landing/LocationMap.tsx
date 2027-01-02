"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { projectSite } from "@/data/Content/ProjectLocation";
import type { LocationRoute } from "@/lib/location";

export default function LocationMap({ route, name }: { route: LocationRoute | null; name: string }) {
  const element = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<LeafletMap | null>(null);

  useEffect(() => {
    const container = element.current;
    if (!container) return;
    let disposed = false;
    let instance: LeafletMap | undefined;
    let observer: ResizeObserver | undefined;

    void import("leaflet").then((leaflet) => {
      if (disposed) return;
      instance = leaflet.map(container, {
        scrollWheelZoom: false,
        zoomAnimation: false,
        attributionControl: false,
      });
      instance.setView(projectSite, 13);
      leaflet.control.attribution({ prefix: false }).addTo(instance);
      leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      }).addTo(instance);
      leaflet.circleMarker(projectSite, { radius: 6, color: "#fff", weight: 2, fillColor: "#f04455", fillOpacity: 1 })
        .bindTooltip("DSR Infinity site centre")
        .addTo(instance);
      observer = new ResizeObserver(() => instance?.invalidateSize({ pan: false }));
      observer.observe(container);
      setMap(instance);
    });

    return () => {
      disposed = true;
      observer?.disconnect();
      instance?.remove();
    };
  }, []);

  useEffect(() => {
    if (!map || !route) return;
    let disposed = false;
    let layer: import("leaflet").LayerGroup | undefined;

    void import("leaflet").then((leaflet) => {
      if (disposed) return;
      const tooltip = document.createElement("span");
      tooltip.textContent = route.match;
      layer = leaflet.layerGroup([
        leaflet.polyline(route.points, {
          color: "#ff6574", weight: 3, className: "motion-safe:animate-route-flow motion-safe:[stroke-dasharray:10_4]", interactive: false,
        }),
        leaflet.circleMarker(route.destination, {
          radius: 6, color: "#f04455", weight: 2, fillColor: "#fff", fillOpacity: 1,
        }).bindTooltip(tooltip),
      ]).addTo(map);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.fitBounds(leaflet.latLngBounds(route.points), {
        padding: [45, 36], maxZoom: 15, animate: !reduced,
      });
    });

    return () => {
      disposed = true;
      layer?.remove();
    };
  }, [map, route]);

  return <div ref={element} role="region" aria-label={`OpenStreetMap driving route to ${name}`} className="absolute inset-0 z-0 bg-[#101112]! [&_.leaflet-control-attribution]:bg-[#111e]! [&_.leaflet-control-attribution]:text-white! [&_.leaflet-control-attribution_a]:text-white! [&_.leaflet-control-attribution_a]:underline! [&_.leaflet-tile-pane]:[filter:grayscale(1)_invert(1)_brightness(0.77)_contrast(1.18)]" />;
}
