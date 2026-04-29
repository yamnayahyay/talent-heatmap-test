import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN;

export default function Map({ data }) {
  const mapContainer = useRef(null);

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/light-v10",
      center: [0, 20],
      zoom: 2
    });

    data.forEach((item) => {
      new mapboxgl.Marker()
        .setLngLat([item.lng, item.lat])
        .setPopup(
          new mapboxgl.Popup().setHTML(`
            <h3>${item.city}</h3>
            <p>Role: ${item.role}</p>
            <p>Seniority: ${item.seniority}</p>
            <p>Score: ${item.score}</p>
          `)
        )
        .addTo(map);
    });

    return () => map.remove();
  }, [data]);

  return <div ref={mapContainer} className="map" />;
}
