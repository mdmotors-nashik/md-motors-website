import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, MessageCircle } from 'lucide-react';
import { Vehicle } from '../types/vehicle';
import {
  formatKilometres,
  getVehiclePublicPath,
  getVehicleWhatsAppUrl,
} from '../utils/links';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const [imgError, setImgError] = useState(false);
  const primaryImage = vehicle.images[0];
  const detailPath = getVehiclePublicPath(vehicle.slug);

  return (
    <article className="group bg-white border border-zinc-200 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-zinc-300">
      {/* 4:3 Vehicle Photo with Zero-Broken-Image CSS Fallback */}
      <Link
        to={detailPath}
        className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden block focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
      >
        {!imgError && primaryImage ? (
          <img
            src={primaryImage.src}
            alt={primaryImage.alt || `${vehicle.year} ${vehicle.brand} ${vehicle.model} ${primaryImage.caption} for sale at MD Motors Nashik`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 text-zinc-500 p-6 text-center">
            <Car className="w-10 h-10 mb-2 text-[#1B86C9]" aria-hidden="true" />
            <span className="text-sm font-semibold text-zinc-800">{vehicle.title}</span>
          </div>
        )}
      </Link>

      {/* Card Content — Unboxed Clean Metadata */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Top Metadata Line: Brand · Body Type · Status */}
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 mb-1.5">
          <span className="font-medium text-zinc-600 truncate">
            {vehicle.brand} <span aria-hidden="true">·</span> {vehicle.bodyType}
          </span>
          <span
            className={`font-semibold whitespace-nowrap shrink-0 ${
              vehicle.isDemoSample ? 'text-[#126AA2]' : 'text-emerald-700'
            }`}
          >
            {vehicle.availabilityStatus}
          </span>
        </div>

        {/* Brand, Model & Variant */}
        <Link
          to={detailPath}
          className="block focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
        >
          <h3 className="text-lg font-bold text-zinc-950 tracking-tight group-hover:text-[#126AA2] transition-colors">
            {vehicle.brand} {vehicle.model}
          </h3>
          <p className="text-sm text-zinc-600 truncate">{vehicle.variant}</p>
        </Link>

        {/* Key Specs Row with Tabular Numbers */}
        <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-zinc-600 tabular-nums">
          <div>
            <span className="text-zinc-400 block">Year</span>
            <span className="font-semibold text-zinc-900">{vehicle.year}</span>
          </div>
          <div>
            <span className="text-zinc-400 block">Kilometres</span>
            <span className="font-semibold text-zinc-900">
              {formatKilometres(vehicle.kilometres)}
            </span>
          </div>
          <div>
            <span className="text-zinc-400 block">Fuel & Gearbox</span>
            <span className="font-semibold text-zinc-900">
              {vehicle.fuelType} <span aria-hidden="true">·</span> {vehicle.transmission}
            </span>
          </div>
          <div>
            <span className="text-zinc-400 block">Ownership</span>
            <span className="font-semibold text-zinc-900">{vehicle.ownership}</span>
          </div>
        </div>

        {/* Asking Price + Actions */}
        <div className="mt-5 pt-4 border-t border-zinc-200 flex items-baseline justify-between gap-3">
          <div>
            <span className="text-xs text-zinc-500 block">
              {vehicle.isDemoSample ? 'Sample Asking Price' : 'Asking Price'}
            </span>
            <span className="text-xl font-bold text-zinc-950 font-display tabular-nums">
              {vehicle.priceDisplay}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to={detailPath}
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={getVehicleWhatsAppUrl(vehicle.title, vehicle.year, vehicle.isDemoSample)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
