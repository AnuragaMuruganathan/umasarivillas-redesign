"use client";

import { useState } from "react";
import ResponsivePicture from "./ResponsivePicture";
import { bookingUrl, rooms } from "@/lib/content";

export default function RoomExplorer() {
  const [active, setActive] = useState(0);
  const room = rooms[active];

  return (
    <div className="room-explorer">
      <div className="room-tabs" role="tablist" aria-label="Choose a room type">
        {rooms.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            id={`room-tab-${index}`}
            aria-selected={active === index}
            aria-controls="room-panel"
            tabIndex={active === index ? 0 : -1}
            className={active === index ? "is-active" : ""}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              const direction = event.key === "ArrowRight" ? 1 : -1;
              const next = (active + direction + rooms.length) % rooms.length;
              setActive(next);
              document.getElementById(`room-tab-${next}`)?.focus();
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="room-stage">
        <ResponsivePicture key={room.image} name={room.image} alt={`${room.name} at Umasari Rice Terrace Villa`} sizes="(max-width: 800px) 100vw, 62vw" />
        <div className="room-details" role="tabpanel" id="room-panel" aria-labelledby={`room-tab-${active}`}>
          <div>
            <h3>{room.name}</h3>
            <p>{room.description}</p>
          </div>
          <dl className="room-facts">
            <div><dt>Room size</dt><dd>{room.size}</dd></div>
            <div><dt>Outlook</dt><dd>{room.view}</dd></div>
          </dl>
          <ul>{room.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
        </div>
      </div>
    </div>
  );
}
