"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { projectSite } from "@/data/Content/ProjectLocation";
import styles from "./ProjectLocation.module.css";

type Destination = { name: string; coordinates: [number, number] };

export default function LocationMap({ destination }: { destination: Destination }) {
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
    if (!map) return;
    let disposed = false;
    let layer: import("leaflet").LayerGroup | undefined;

    void import("leaflet").then((leaflet) => {
      if (disposed) return;
      layer = leaflet.layerGroup([
        leaflet.polyline([projectSite, destination.coordinates], {
          color: "#ff6574", weight: 2, dashArray: "5 7", interactive: false,
        }),
        leaflet.circleMarker(destination.coordinates, {
          radius: 6, color: "#f04455", weight: 2, fillColor: "#fff", fillOpacity: 1,
        }).bindTooltip(destination.name),
      ]).addTo(map);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.fitBounds(leaflet.latLngBounds(projectSite, destination.coordinates), {
        padding: [45, 36], maxZoom: 15, animate: !reduced,
      });
    });

    return () => {
      disposed = true;
      layer?.remove();
    };
  }, [map, destination]);

  return <div ref={element} role="region" aria-label="Interactive OpenStreetMap of Kondapur and the selected nearby place" className={styles.map} />;
}
