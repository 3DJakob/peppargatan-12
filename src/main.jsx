import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Viewer } from '@photo-sphere-viewer/core';
import '@photo-sphere-viewer/core/index.css';
import {
  Bath,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Utensils,
  Home,
  Maximize2,
  Sofa,
  Trees,
} from 'lucide-react';
import './styles.css';

import balconyHall from './panoramas/balcony-hall.jpg';
import balcony from './panoramas/balcony.jpg';
import bathroom from './panoramas/bathroom.jpg';
import bedroom from './panoramas/bedroom.jpg';
import hall from './panoramas/hall.jpg';
import office from './panoramas/office.jpg';
import kitchen from './panoramas/kitchen.jpg';
import livingroom from './panoramas/livingroom.jpg';

const rooms = [
  {
    id: 'hall',
    name: 'Hall',
    image: hall,
    icon: DoorOpen,
    description: 'Entry and circulation',
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    image: bathroom,
    icon: Bath,
    description: 'Bathroom view',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    image: kitchen,
    icon: Utensils,
    description: 'Dining and cooking',
  },
  {
    id: 'livingroom',
    name: 'Living Room',
    image: livingroom,
    icon: Sofa,
    description: 'Bright main space',
  },
  {
    id: 'office',
    name: 'Office',
    image: office,
    icon: BriefcaseBusiness,
    description: 'Work and storage',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    image: bedroom,
    icon: BedDouble,
    description: 'Quiet private room',
  },
  {
    id: 'balcony-hall',
    name: 'Balcony Hall',
    image: balconyHall,
    icon: Building2,
    description: 'Transition to outside',
  },
  {
    id: 'balcony',
    name: 'Balcony',
    image: balcony,
    icon: Trees,
    description: 'Outdoor view',
  },
];

function TourViewer({ room }) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    viewerRef.current = new Viewer({
      container: containerRef.current,
      panorama: room.image,
      defaultZoomLvl: 0,
      touchmoveTwoFingers: true,
      mousewheelCtrlKey: false,
      navbar: false,
    });

    return () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
  }, [room]);

  return <div ref={containerRef} className="h-full min-h-[520px] w-full overflow-hidden bg-black md:min-h-0" />;
}

function App() {
  const [activeId, setActiveId] = useState(rooms[0].id);
  const activeIndex = rooms.findIndex((room) => room.id === activeId);
  const activeRoom = rooms[activeIndex];

  const nextRoom = () => setActiveId(rooms[(activeIndex + 1) % rooms.length].id);
  const previousRoom = () => setActiveId(rooms[(activeIndex - 1 + rooms.length) % rooms.length].id);

  const roomCountLabel = useMemo(
    () => `${activeIndex + 1} of ${rooms.length}`,
    [activeIndex],
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen flex-col lg:grid lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="order-2 border-t border-border bg-white/86 px-4 py-4 backdrop-blur lg:order-none lg:border-r lg:border-t-0 lg:px-5 lg:py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-white shadow-sm">
                <Home className="h-4 w-4" aria-hidden="true" />
              </div>
              <h1 className="text-2xl font-semibold tracking-normal">Peppargatan 12</h1>
              <p className="mt-1 text-sm text-muted-foreground">360 apartment tour</p>
            </div>
          </div>

          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:mt-6 lg:grid lg:grid-cols-1 lg:overflow-visible lg:pb-0" aria-label="Rooms">
            {rooms.map((room) => {
              const Icon = room.icon;
              const isActive = room.id === activeId;

              return (
                <button
                  type="button"
                  key={room.id}
                  onClick={() => setActiveId(room.id)}
                  className={`group flex min-h-16 w-[210px] shrink-0 items-center gap-3 rounded-md border px-3 py-2 text-left transition lg:w-auto ${
                    isActive
                      ? 'border-slate-950 bg-slate-950 text-white shadow-soft'
                      : 'border-border bg-white text-foreground hover:border-slate-300 hover:bg-slate-50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
                      isActive ? 'border-white/20 bg-white/10' : 'border-border bg-muted'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{room.name}</span>
                    <span className={`block truncate text-xs ${isActive ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {room.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <section className="relative order-1 h-[100svh] min-h-[560px] overflow-hidden bg-black lg:order-none lg:min-h-screen">
          <TourViewer room={activeRoom} />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-3 p-4 sm:p-6">
            <div className="pointer-events-auto max-w-[min(360px,calc(100vw-2rem))] rounded-lg border border-white/15 bg-slate-950/70 px-4 py-3 text-white shadow-soft backdrop-blur-md">
              <p className="text-xs font-medium uppercase text-white/65">{roomCountLabel}</p>
              <h2 className="truncate text-xl font-semibold">{activeRoom.name}</h2>
            </div>

            <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-white/15 bg-slate-950/70 p-1.5 shadow-soft backdrop-blur-md">
              <button type="button" className="overlay-button" onClick={previousRoom} aria-label="Previous room" title="Previous room">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" className="overlay-button" onClick={nextRoom} aria-label="Next room" title="Next room">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="overlay-button"
                onClick={() => document.querySelector('.psv-container')?.requestFullscreen()}
                aria-label="Fullscreen"
                title="Fullscreen"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
