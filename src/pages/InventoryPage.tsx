import { useMemo, useState } from 'react';
import { MessageCircle, RotateCcw, Search } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import VehicleCard from '../components/VehicleCard';
import { inventory } from '../utils/productFeed';
import { business, getWhatsAppUrl } from '../utils/links';
import { getRouteSeoMeta } from '../utils/seo';

type SortOption = 'year-desc' | 'price-asc' | 'price-desc' | 'km-asc';

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');
  const [bodyType, setBodyType] = useState('all');
  const [fuelType, setFuelType] = useState('all');
  const [transmission, setTransmission] = useState('all');
  const [yearRange, setYearRange] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('year-desc');

  const brands = useMemo(
    () => Array.from(new Set(inventory.vehicles.map((v) => v.brand))).sort(),
    []
  );
  const bodyTypes = useMemo(
    () => Array.from(new Set(inventory.vehicles.map((v) => v.bodyType))).sort(),
    []
  );
  const fuelTypes = useMemo(
    () => Array.from(new Set(inventory.vehicles.map((v) => v.fuelType))).sort(),
    []
  );
  const transmissions = useMemo(
    () => Array.from(new Set(inventory.vehicles.map((v) => v.transmission))).sort(),
    []
  );

  const filteredVehicles = useMemo(() => {
    const q = search.trim().toLowerCase();

    return inventory.vehicles
      .filter((v) => {
        if (q) {
          const hay = `${v.brand} ${v.model} ${v.variant} ${v.year} ${v.bodyType} ${v.fuelType}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (brand !== 'all' && v.brand !== brand) return false;
        if (bodyType !== 'all' && v.bodyType !== bodyType) return false;
        if (fuelType !== 'all' && v.fuelType !== fuelType) return false;
        if (transmission !== 'all' && v.transmission !== transmission) return false;

        if (yearRange === '2022+' && v.year < 2022) return false;
        if (yearRange === '2020-2021' && (v.year < 2020 || v.year > 2021)) return false;
        if (yearRange === '2019-' && v.year > 2019) return false;

        if (priceRange === 'under-7' && v.priceINR >= 700000) return false;
        if (priceRange === '7-15' && (v.priceINR < 700000 || v.priceINR > 1500000)) return false;
        if (priceRange === '15-30' && (v.priceINR <= 1500000 || v.priceINR > 3000000)) return false;
        if (priceRange === 'above-30' && v.priceINR <= 3000000) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceINR - b.priceINR;
        if (sortBy === 'price-desc') return b.priceINR - a.priceINR;
        if (sortBy === 'km-asc') return a.kilometres - b.kilometres;
        return b.year - a.year;
      });
  }, [search, brand, bodyType, fuelType, transmission, yearRange, priceRange, sortBy]);

  const hasActiveFilters =
    search !== '' ||
    brand !== 'all' ||
    bodyType !== 'all' ||
    fuelType !== 'all' ||
    transmission !== 'all' ||
    yearRange !== 'all' ||
    priceRange !== 'all';

  const resetFilters = () => {
    setSearch('');
    setBrand('all');
    setBodyType('all');
    setFuelType('all');
    setTransmission('all');
    setYearRange('all');
    setPriceRange('all');
    setSortBy('year-desc');
  };

  const seo = getRouteSeoMeta('/inventory');

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath="/inventory"
        ogImage={seo.ogImage}
        structuredData={seo.structuredData}
      />

      {/* Page Header */}
      <section className="bg-zinc-950 text-white py-12 sm:py-16 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#38BDF8]">
              Live Showroom Stock · MD Motors Nashik
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Second Hand Cars for Sale in Nashik
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Browse inspected used diesel and petrol hatchbacks, sedans, and SUVs at our Nandur Naka showroom. Compare prices, verified kilometers, and 1st-owner service history, or book a test drive.
            </p>
          </div>
          <a
            href={getWhatsAppUrl('Hello MD Motors Nashik, please send your latest available used cars list.')}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask for Live Stock on WhatsApp</span>
          </a>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-[#F8FAFC] min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {inventory.vehicles.some((v) => v.isDemoSample) && (
            <div
              role="note"
              className="bg-white border border-zinc-200 rounded-lg px-4 sm:px-5 py-3.5 text-xs sm:text-sm text-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p>
                <strong className="font-semibold text-zinc-950">Inventory Note:</strong>{' '}
                Vehicles marked <span className="font-semibold text-emerald-700">Available</span> are live showroom stock; entries tagged{' '}
                <span className="font-semibold text-[#126AA2]">Sample Listing (Demo)</span> are demonstration examples only.
              </p>
              <span className="text-xs font-mono text-zinc-500 whitespace-nowrap shrink-0">
                {business.contact.phoneDisplay}
              </span>
            </div>
          )}

          {/* Interactive Filters Panel */}
          <div className="bg-white border border-zinc-200 rounded-lg p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
              {/* Search */}
              <div className="md:col-span-5 relative">
                <label htmlFor="inv-search" className="sr-only">
                  Search cars by brand, model, or variant
                </label>
                <Search
                  className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="inv-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search brand, model, or variant (e.g. Swift, Creta)..."
                  className="w-full min-h-[42px] pl-10 pr-3.5 py-2 text-sm text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md focus:bg-white focus:outline-none focus:border-[#1B86C9] focus:ring-2 focus:ring-[#1B86C9]/20"
                />
              </div>

              {/* Sort */}
              <div className="md:col-span-3">
                <label htmlFor="inv-sort" className="sr-only">
                  Sort vehicles
                </label>
                <select
                  id="inv-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md focus:bg-white focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="year-desc">Sort: Newest Year First</option>
                  <option value="price-asc">Sort: Price Low to High</option>
                  <option value="price-desc">Sort: Price High to Low</option>
                  <option value="km-asc">Sort: Lowest Kilometres</option>
                </select>
              </div>

              {/* Results count & Reset */}
              <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-4">
                <p className="text-sm text-zinc-600 tabular-nums">
                  Showing <strong className="text-zinc-950">{filteredVehicles.length}</strong> of{' '}
                  {inventory.vehicles.length} vehicles
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#126AA2] bg-[#EFF8FF] hover:bg-[#DFF0FE] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* 6 Filter Dropdowns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-zinc-100">
              <div>
                <label htmlFor="filter-brand" className="block text-xs font-medium text-zinc-500 mb-1">
                  Brand
                </label>
                <select
                  id="filter-brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="all">All Brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-price" className="block text-xs font-medium text-zinc-500 mb-1">
                  Price Budget
                </label>
                <select
                  id="filter-price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="all">All Budgets</option>
                  <option value="under-7">Under ₹7 Lakh</option>
                  <option value="7-15">₹7 Lakh – ₹15 Lakh</option>
                  <option value="15-30">₹15 Lakh – ₹30 Lakh</option>
                  <option value="above-30">Above ₹30 Lakh</option>
                </select>
              </div>

              <div>
                <label htmlFor="filter-year" className="block text-xs font-medium text-zinc-500 mb-1">
                  Year
                </label>
                <select
                  id="filter-year"
                  value={yearRange}
                  onChange={(e) => setYearRange(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="all">All Years</option>
                  <option value="2022+">2022 & Newer</option>
                  <option value="2020-2021">2020 – 2021</option>
                  <option value="2019-">2019 & Older</option>
                </select>
              </div>

              <div>
                <label htmlFor="filter-fuel" className="block text-xs font-medium text-zinc-500 mb-1">
                  Fuel Type
                </label>
                <select
                  id="filter-fuel"
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="all">All Fuels</option>
                  {fuelTypes.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-transmission" className="block text-xs font-medium text-zinc-500 mb-1">
                  Transmission
                </label>
                <select
                  id="filter-transmission"
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="all">All Gearboxes</option>
                  {transmissions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-body" className="block text-xs font-medium text-zinc-500 mb-1">
                  Body Type
                </label>
                <select
                  id="filter-body"
                  value={bodyType}
                  onChange={(e) => setBodyType(e.target.value)}
                  className="w-full min-h-[40px] px-2.5 py-1.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#1B86C9]"
                >
                  <option value="all">All Body Types</option>
                  {bodyTypes.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Inventory Grid or Empty State */}
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-zinc-200 rounded-lg p-12 text-center space-y-4">
              <h2 className="text-xl font-bold text-zinc-950">
                No Sample Vehicles Match Those Filters
              </h2>
              <p className="text-sm text-zinc-600 max-w-md mx-auto">
                Try clearing one or more filters, or message our Nashik showroom team on WhatsApp to check upcoming vehicles matching your requirement.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
                >
                  Reset All Filters
                </button>
                <a
                  href={getWhatsAppUrl('Hello MD Motors, I am looking for a specific pre-owned car in Nashik.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
