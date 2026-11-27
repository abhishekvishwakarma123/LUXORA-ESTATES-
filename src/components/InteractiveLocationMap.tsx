import React, { useState } from 'react';
import { Compass, MapPin, Minus, Plus } from 'lucide-react';

interface InteractiveLocationMapProps {
  title: string;
  locationLabel: string;
  coordinatesLabel: string;
  pinX?: number;
  pinY?: number;
  landmarks?: { name: string; distance: string }[];
}

export const InteractiveLocationMap: React.FC<InteractiveLocationMapProps> = ({
  title,
  locationLabel,
  coordinatesLabel,
  pinX = 50,
  pinY = 48,
  landmarks = [],
}) => {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="bg-[#101C2C] text-white border border-[#101C2C]/15 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#C6A66B]">
            Interactive Location Map (Demo)
          </p>
          <p className="text-sm font-medium text-white mt-0.5">{locationLabel}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out map"
            className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-[#C6A66B] transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in map"
            className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-[#C6A66B] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Architectural Grid Map Canvas */}
      <div className="relative h-72 sm:h-80 overflow-hidden bg-[#0C1624]">
        <svg
          viewBox="0 0 800 400"
          className="w-full h-full transition-transform duration-300"
          style={{ transform: `scale(${zoom})` }}
          aria-label={`Architectural map of ${locationLabel}`}
        >
          <defs>
            <pattern id="lux-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(198,166,107,0.09)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="800" height="400" fill="url(#lux-grid)" />

          {/* Stylized Coastal / Arterial Contours */}
          <path
            d="M 0 320 Q 190 270 380 310 T 800 265 L 800 400 L 0 400 Z"
            fill="rgba(198,166,107,0.06)"
          />
          <path
            d="M 60 110 C 210 130, 320 90, 490 150 S 700 180, 790 140"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
          />
          <path
            d="M 220 20 L 290 380"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.75"
          />
          <path
            d="M 520 30 L 450 370"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.75"
          />
          <circle
            cx={(pinX / 100) * 800}
            cy={(pinY / 100) * 400}
            r="68"
            fill="rgba(198,166,107,0.08)"
            stroke="rgba(198,166,107,0.3)"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Primary Pin Marker */}
        <div
          className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
          style={{ left: `${pinX}%`, top: `${pinY}%` }}
        >
          <div className="bg-white text-[#101C2C] px-3 py-1.5 shadow-lg border border-[#C6A66B] mb-1.5 whitespace-nowrap">
            <p className="text-xs font-semibold">{title}</p>
          </div>
          <div className="w-8 h-8 bg-[#C6A66B] text-[#101C2C] flex items-center justify-center shadow-md">
            <MapPin className="w-4 h-4 fill-[#101C2C]/15" />
          </div>
        </div>

        {/* Coordinates & Compass Footer */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-white/70 tabular-nums pointer-events-none">
          <span className="bg-[#101C2C]/90 px-2.5 py-1 border border-white/10">
            {coordinatesLabel}
          </span>
          <span className="bg-[#101C2C]/90 px-2.5 py-1 border border-white/10 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span>N · Architectural Vicinity View</span>
          </span>
        </div>
      </div>

      {landmarks.length > 0 && (
        <div className="px-5 py-3.5 bg-[#0E1827] border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {landmarks.slice(0, 4).map((lm) => (
            <div key={lm.name} className="text-xs">
              <p className="text-white/90 font-medium truncate">{lm.name}</p>
              <p className="text-[#C6A66B] tabular-nums mt-0.5">{lm.distance}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
