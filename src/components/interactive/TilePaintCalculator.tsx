"use client";

import React, { useState, useEffect } from "react";
import {
  OVERAGE_PRESETS,
  PAINT_SKU,
  TILE_SKU,
  calculatePaintOrder,
  calculateTileFromArea,
  calculateTileFromBoxes,
  formatUsd,
} from "@/lib/calculator";
import {
  INITIAL_WISHLIST_PROJECTS,
  WISHLIST_STORAGE_KEY,
  calculateProjectTotal,
  type WishlistProject,
} from "@/lib/wishlist-storage";

export function TilePaintCalculator() {
  const [activeMode, setActiveMode] = useState<"tile" | "paint">("tile");

  // Tile calculator state (default: 24 sq ft + 15% overage => 12 boxes, 27.6 sq ft, 120 tiles, $1,152.00)
  const [areaInput, setAreaInput] = useState<string>("24");
  const [boxesInput, setBoxesInput] = useState<string>("12");
  const [overagePercent, setOveragePercent] = useState<number>(TILE_SKU.defaultOveragePercent);
  const [tileEditedBy, setTileEditedBy] = useState<"area" | "boxes">("area");

  // Sample allowance state
  const [sampleCount, setSampleCount] = useState<number>(0);

  // Paint calculator state (default: 2 Gallons = 350 ft² · $148.00)
  const [paintQuantities, setPaintQuantities] = useState({
    quart: 0,
    gallon: 2,
    fiveGallon: 0,
  });

  // Cart / Feedback Banner
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  // B2B Wishlist Project Planner Modal
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [projects, setProjects] = useState<WishlistProject[]>(INITIAL_WISHLIST_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(INITIAL_WISHLIST_PROJECTS[0].id);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    INITIAL_WISHLIST_PROJECTS[0].rooms[0].id
  );
  const [newProjectName, setNewProjectName] = useState("");
  const [newRoomName, setNewRoomName] = useState("");
  const [showQuotePreview, setShowQuotePreview] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishlistProject[];
        if (parsed.length > 0) {
          setProjects(parsed);
          setSelectedProjectId(parsed[0].id);
          if (parsed[0].rooms[0]) setSelectedRoomId(parsed[0].rooms[0].id);
        }
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const persistProjects = (next: WishlistProject[]) => {
    setProjects(next);
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const parsedArea = Math.max(0, Number.parseFloat(areaInput) || 0);
  const parsedBoxes = Math.max(1, Number.parseInt(boxesInput, 10) || 1);

  const tileResult =
    tileEditedBy === "area"
      ? calculateTileFromArea(parsedArea, overagePercent)
      : calculateTileFromBoxes(parsedBoxes, overagePercent);

  const paintResult = calculatePaintOrder(paintQuantities);

  const handleAreaChange = (val: string) => {
    setAreaInput(val);
    setTileEditedBy("area");
    const num = Math.max(0, Number.parseFloat(val) || 0);
    const calc = calculateTileFromArea(num, overagePercent);
    setBoxesInput(String(calc.boxes));
  };

  const handleOverageChange = (pct: number) => {
    setOveragePercent(pct);
    setTileEditedBy("area");
    const calc = calculateTileFromArea(parsedArea, pct);
    setBoxesInput(String(calc.boxes));
  };

  const handleBoxesChange = (val: string) => {
    setBoxesInput(val);
    setTileEditedBy("boxes");
    const num = Math.max(1, Number.parseInt(val, 10) || 1);
    const calc = calculateTileFromBoxes(num, overagePercent);
    setAreaInput(String(calc.requestedAreaSqFt));
  };

  const updatePaintQty = (key: "quart" | "gallon" | "fiveGallon", delta: number) => {
    setPaintQuantities((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  const activeProject = projects.find((p) => p.id === selectedProjectId) ?? projects[0];
  const activeRoom =
    activeProject.rooms.find((r) => r.id === selectedRoomId) ?? activeProject.rooms[0];

  const handleSaveCurrentItemToProject = () => {
    const itemToAdd =
      activeMode === "tile"
        ? {
            sku: TILE_SKU.id,
            name: `${TILE_SKU.name} · ${TILE_SKU.dimensions}`,
            summary: `${tileResult.boxes} boxes · ${tileResult.coveredSqFt} sq ft (${tileResult.tilesCount} tiles)`,
            subtotalUsd: tileResult.totalUsd,
          }
        : {
            sku: PAINT_SKU.id,
            name: `${PAINT_SKU.name} · ${PAINT_SKU.colorName}`,
            summary: `${paintResult.totalCoverageSqFt} ft² (2 coats)`,
            subtotalUsd: paintResult.totalUsd,
          };

    const next = projects.map((proj) => {
      if (proj.id !== activeProject.id) return proj;
      return {
        ...proj,
        updatedAt: new Date().toISOString().slice(0, 10),
        rooms: proj.rooms.map((room) =>
          room.id === activeRoom.id
            ? { ...room, items: [...room.items, itemToAdd] }
            : room
        ),
      };
    });
    persistProjects(next);
    setAddedFeedback(
      `Saved ${itemToAdd.name} to "${activeProject.name} -> ${activeRoom.name}".`
    );
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const roomTitle = newRoomName.trim() || "Main Room";
    const created: WishlistProject = {
      id: `proj-${Date.now()}`,
      name: newProjectName.trim(),
      rooms: [
        {
          id: `room-${Date.now()}`,
          name: roomTitle,
          items: [],
        },
      ],
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const next = [created, ...projects];
    persistProjects(next);
    setSelectedProjectId(created.id);
    setSelectedRoomId(created.rooms[0].id);
    setNewProjectName("");
    setNewRoomName("");
  };

  return (
    <div className="rounded-3xl border border-[#D8E2F0] bg-white text-[#071B47] shadow-sm overflow-hidden">
      {/* Top Mode Bar */}
      <div className="bg-[#EDF3FC] px-5 md:px-8 py-4 border-b border-[#D8E2F0] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="ca-eyebrow text-[#0A3395]">Live Storefront Buy-Box Simulator</p>
          <h2 className="text-lg md:text-xl font-medium text-[#071B47]">
            Tile &amp; Paint Coverage Calculator + B2B Wishlist
          </h2>
        </div>

        <div className="flex items-center gap-2 bg-white p-1 rounded-full border border-[#D8E2F0]">
          <button
            type="button"
            onClick={() => setActiveMode("tile")}
            className={`min-h-[44px] px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              activeMode === "tile"
                ? "bg-[#071E54] text-white"
                : "text-[#2C426B] hover:text-[#071B47]"
            }`}
          >
            Tile Buy Box
          </button>
          <button
            type="button"
            onClick={() => setActiveMode("paint")}
            className={`min-h-[44px] px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              activeMode === "paint"
                ? "bg-[#071E54] text-white"
                : "text-[#2C426B] hover:text-[#071B47]"
            }`}
          >
            Paint Buy Box
          </button>
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left SKU Visual & Specs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl overflow-hidden border border-[#D8E2F0] bg-[#EDF3FC]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                activeMode === "tile"
                  ? "/images/mockups/zia-tile.webp"
                  : "/images/mockups/portola-paints.webp"
              }
              alt={
                activeMode === "tile"
                  ? "Pale Calcite Zellige Hex preview"
                  : "Portola Interior Eggshell Chalk preview"
              }
              className="w-full h-auto"
            />
          </div>

          <div className="p-4 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#405780]">Sample Allowance Tracker</span>
              <span className="font-mono-tech font-semibold text-[#071B47] tabular-nums">
                {sampleCount} sample{sampleCount === 1 ? "" : "s"} ·{" "}
                {formatUsd(
                  sampleCount *
                    (activeMode === "tile" ? TILE_SKU.samplePrice : PAINT_SKU.samplePrice)
                )}
              </span>
            </div>
            <p className="text-xs text-[#405780]">
              Trade &amp; D2C sample purchases apply cleanly toward full box/gallon orders via
              automated follow-up credits.
            </p>
          </div>
        </div>

        {/* Right Interactive Buy Box */}
        <div className="lg:col-span-7 space-y-6">
          {activeMode === "tile" ? (
            <div className="space-y-5">
              <div>
                <p className="font-mono-tech text-xs uppercase text-[#0A3395]">
                  {TILE_SKU.collection} · {TILE_SKU.dimensions} · In stock, ships in 2 business days
                </p>
                <h3 className="ca-heading-3 text-[#071B47] mt-1">{TILE_SKU.name}</h3>
                <p className="font-mono-tech text-base text-[#2C426B] mt-1 tabular-nums">
                  {formatUsd(TILE_SKU.pricePerBox)} / box · {formatUsd(TILE_SKU.pricePerSqFt)} / sq
                  ft
                </p>
              </div>

              {/* Sample Action */}
              <button
                type="button"
                onClick={() => {
                  setSampleCount((c) => c + 1);
                  setAddedFeedback(
                    `Added 1 sample of ${TILE_SKU.name} (${formatUsd(TILE_SKU.samplePrice)}) to sample kit.`
                  );
                }}
                className="w-full min-h-[44px] px-4 rounded-full border border-[#C5D4EB] font-medium text-sm hover:border-[#0A3395] hover:bg-[#EDF3FC] transition-colors cursor-pointer"
              >
                Order sample · {formatUsd(TILE_SKU.samplePrice)}
              </button>

              <div className="p-4 rounded-2xl bg-[#071E54] text-white flex items-center justify-between text-sm font-medium">
                <span>Full order · {formatUsd(TILE_SKU.pricePerSqFt)}/sq ft</span>
                <span className="font-mono-tech text-[#93C5FD]">Bidirectional Buy Box</span>
              </div>

              {/* Area + Boxes + Overage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="calc-area-sqft"
                    className="block text-xs font-mono-tech uppercase text-[#33486E] mb-1.5"
                  >
                    Area to cover (sq ft)
                  </label>
                  <input
                    id="calc-area-sqft"
                    type="number"
                    min="0"
                    step="0.1"
                    value={areaInput}
                    onChange={(e) => handleAreaChange(e.target.value)}
                    className="w-full min-h-[46px] px-4 rounded-xl border border-[#C5D4EB] font-mono-tech text-lg tabular-nums bg-white focus:border-[#0A3395] outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-boxes"
                    className="block text-xs font-mono-tech uppercase text-[#33486E] mb-1.5"
                  >
                    Boxes (editable reverse math)
                  </label>
                  <input
                    id="calc-boxes"
                    type="number"
                    min="1"
                    step="1"
                    value={boxesInput}
                    onChange={(e) => handleBoxesChange(e.target.value)}
                    className="w-full min-h-[46px] px-4 rounded-xl border border-[#C5D4EB] font-mono-tech text-lg tabular-nums bg-white focus:border-[#0A3395] outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-mono-tech uppercase text-[#33486E] mb-2">
                  Overage allowance (cuts &amp; breakage rule of thumb)
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {OVERAGE_PRESETS.map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => handleOverageChange(pct)}
                      className={`min-h-[44px] rounded-xl border font-mono-tech text-sm tabular-nums cursor-pointer transition-colors ${
                        overagePercent === pct
                          ? "bg-[#071E54] text-white border-[#071E54] font-semibold"
                          : "bg-[#EDF3FC] text-[#071B47] border-[#D8E2F0] hover:border-[#0A3395]"
                      }`}
                    >
                      {pct}%{pct === 15 ? " *" : ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Exact Verified Summary Output */}
              <div
                data-testid="tile-calculation-summary"
                className="p-4 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] space-y-1.5"
              >
                <p className="text-sm md:text-base font-medium text-[#071B47] tabular-nums">
                  {tileResult.boxes} boxes will cover {tileResult.coveredSqFt} sq ft (
                  {tileResult.tilesCount} tiles)
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-[#D8E2F0]/80">
                  <span className="text-sm text-[#33486E]">Estimated total</span>
                  <span className="font-mono-tech text-2xl font-bold text-[#071B47] tabular-nums">
                    {formatUsd(tileResult.totalUsd)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setAddedFeedback(
                      `Cart queued: ${tileResult.boxes} boxes (${tileResult.coveredSqFt} sq ft) · ${formatUsd(tileResult.totalUsd)}`
                    )
                  }
                  className="flex-1 min-h-[48px] px-6 rounded-full bg-[#0A3395] text-white font-semibold text-base hover:bg-[#071E54] transition-colors cursor-pointer"
                >
                  Add order to cart
                </button>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(true)}
                  className="min-h-[48px] px-6 rounded-full border border-[#C5D4EB] bg-white text-[#071B47] font-medium text-sm hover:border-[#0A3395] cursor-pointer"
                >
                  ♡ Add to Project
                </button>
              </div>
              <p className="text-xs font-mono-tech text-[#475E88]">
                Sold by the box · {TILE_SKU.sqFtPerBox} sq ft per box ({TILE_SKU.tilesPerBox} tiles)
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="font-mono-tech text-xs uppercase text-[#0A3395]">
                  {PAINT_SKU.finish} · {PAINT_SKU.colorName}
                </p>
                <h3 className="ca-heading-3 text-[#071B47] mt-1">{PAINT_SKU.name}</h3>
                <p className="text-sm text-[#33486E] mt-1">{PAINT_SKU.coverageNote}</p>
              </div>

              {/* Paint Quantity Steppers */}
              <div className="divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0]">
                {PAINT_SKU.containers.map((container) => {
                  const qty = paintQuantities[container.id];
                  const rowCoverage = qty * container.coverageSqFt;
                  const rowPrice = qty * container.price;
                  return (
                    <div
                      key={container.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-medium text-[#071B47]">{container.label}</p>
                        <p className="text-xs font-mono-tech text-[#475E88] tabular-nums">
                          {container.coverageSqFt} ft² / can · {formatUsd(container.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="inline-flex items-center border border-[#C5D4EB] rounded-full bg-[#EDF3FC]">
                          <button
                            type="button"
                            aria-label={`Decrease ${container.label} quantity`}
                            onClick={() => updatePaintQty(container.id, -1)}
                            className="w-11 h-11 flex items-center justify-center text-lg cursor-pointer hover:bg-[#EBF1FA] rounded-l-full"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-mono-tech text-sm font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${container.label} quantity`}
                            onClick={() => updatePaintQty(container.id, 1)}
                            className="w-11 h-11 flex items-center justify-center text-lg cursor-pointer hover:bg-[#EBF1FA] rounded-r-full"
                          >
                            +
                          </button>
                        </div>

                        <div className="w-24 text-right font-mono-tech text-sm tabular-nums">
                          <div className="font-semibold text-[#071B47]">{formatUsd(rowPrice)}</div>
                          <div className="text-xs text-[#475E88]">{rowCoverage} ft²</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#33486E]">Total Two-Coat Coverage</p>
                  <p className="font-mono-tech text-lg font-semibold text-[#071B47] tabular-nums">
                    {paintResult.totalCoverageSqFt} ft²
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#33486E]">Paint Subtotal</p>
                  <p className="font-mono-tech text-2xl font-bold text-[#071B47] tabular-nums">
                    {formatUsd(paintResult.totalUsd)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setAddedFeedback(
                      `Cart queued: ${paintResult.totalCoverageSqFt} ft² (${formatUsd(paintResult.totalUsd)})`
                    )
                  }
                  className="flex-1 min-h-[48px] px-6 rounded-full bg-[#071E54] text-white font-medium text-base hover:bg-[#0A3395] transition-colors cursor-pointer"
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSampleCount((c) => c + 1);
                    setAddedFeedback(
                      `Added sample pot of ${PAINT_SKU.colorName} (${formatUsd(PAINT_SKU.samplePrice)})`
                    );
                  }}
                  className="min-h-[48px] px-5 rounded-full border border-[#C5D4EB] text-sm font-medium hover:border-[#0A3395] cursor-pointer"
                >
                  Order sample · {formatUsd(PAINT_SKU.samplePrice)}
                </button>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(true)}
                  className="min-h-[48px] px-5 rounded-full border border-[#C5D4EB] text-sm font-medium hover:border-[#0A3395] cursor-pointer"
                >
                  ♡ Add to Project
                </button>
              </div>
            </div>
          )}

          {addedFeedback && (
            <div
              role="status"
              className="p-3.5 rounded-xl bg-[#071E54] text-[#7DE8C7] font-mono-tech text-xs flex items-center justify-between gap-4"
            >
              <span>✓ {addedFeedback}</span>
              <button
                type="button"
                onClick={() => setAddedFeedback(null)}
                className="text-white/70 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>

      {/* B2B Wishlist Project Planner Modal */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04143D]/70 backdrop-blur-xs"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="B2B Wishlist Project Planner"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-white text-[#071B47] border border-[#D8E2F0] shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#D8E2F0] flex items-center justify-between bg-[#EDF3FC]">
              <div>
                <p className="ca-eyebrow text-[#0A3395]">B2B Wishlist Project Planner</p>
                <h3 className="text-xl font-medium text-[#071B47] mt-0.5">
                  Save finishes by project &amp; room
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close Project Planner"
                onClick={() => setWishlistOpen(false)}
                className="w-11 h-11 rounded-full border border-[#D8E2F0] flex items-center justify-center cursor-pointer hover:bg-white"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* Choose Project & Room */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="wishlist-project-select"
                    className="block text-xs font-mono-tech uppercase text-[#405780] mb-1.5"
                  >
                    Select Project
                  </label>
                  <select
                    id="wishlist-project-select"
                    value={activeProject.id}
                    onChange={(e) => {
                      const nextProj = projects.find((p) => p.id === e.target.value);
                      if (nextProj) {
                        setSelectedProjectId(nextProj.id);
                        if (nextProj.rooms[0]) setSelectedRoomId(nextProj.rooms[0].id);
                      }
                    }}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#C5D4EB] bg-white text-sm"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wishlist-room-select"
                    className="block text-xs font-mono-tech uppercase text-[#405780] mb-1.5"
                  >
                    Target Room
                  </label>
                  <select
                    id="wishlist-room-select"
                    value={activeRoom.id}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#C5D4EB] bg-white text-sm"
                  >
                    {activeProject.rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveCurrentItemToProject}
                className="w-full min-h-[46px] px-5 rounded-full bg-[#0A3395] text-white font-semibold text-sm hover:bg-[#071E54] transition-colors cursor-pointer"
              >
                Save Current Selection to {activeProject.name} ({activeRoom.name})
              </button>

              {/* Create New Project */}
              <form
                onSubmit={handleCreateProject}
                className="p-4 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] space-y-3"
              >
                <p className="text-xs font-mono-tech uppercase text-[#405780]">
                  Create New Project
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="new-proj-name" className="block text-xs text-[#33486E] mb-1">
                      Project name
                    </label>
                    <input
                      id="new-proj-name"
                      type="text"
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      placeholder="Hillside Residence"
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#C5D4EB] bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-room-name" className="block text-xs text-[#33486E] mb-1">
                      Room name
                    </label>
                    <input
                      id="new-room-name"
                      type="text"
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                      placeholder="Kitchen"
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#C5D4EB] bg-white text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 rounded-full bg-[#071E54] text-white text-sm font-medium cursor-pointer"
                >
                  Create Project Board
                </button>
              </form>

              {/* Room Spec Preview & Simulated PDF Quote */}
              <div className="border-t border-[#D8E2F0] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-base">
                    {activeProject.name} — Spec Total:{" "}
                    <span className="font-mono-tech font-bold tabular-nums">
                      {formatUsd(calculateProjectTotal(activeProject))}
                    </span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowQuotePreview((v) => !v)}
                    className="min-h-[40px] px-4 rounded-full border border-[#C5D4EB] text-xs font-mono-tech uppercase cursor-pointer hover:border-[#0A3395]"
                  >
                    {showQuotePreview ? "Hide PDF Quote" : "Preview PDF Quote"}
                  </button>
                </div>

                {activeProject.rooms.map((room) => (
                  <div key={room.id} className="p-3.5 rounded-xl bg-[#EDF3FC] space-y-1.5">
                    <p className="ca-eyebrow text-[#0A3395]">{room.name}</p>
                    {room.items.length === 0 ? (
                      <p className="text-xs text-[#516891]">No items saved to this room yet.</p>
                    ) : (
                      room.items.map((it, idx) => (
                        <div
                          key={`${it.sku}-${idx}`}
                          className="flex items-center justify-between text-sm gap-4"
                        >
                          <span>
                            <strong>{it.name}</strong> ({it.summary})
                          </span>
                          <span className="font-mono-tech font-semibold tabular-nums shrink-0">
                            {formatUsd(it.subtotalUsd)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                ))}

                {showQuotePreview && (
                  <div className="p-5 rounded-2xl bg-[#071E54] text-white space-y-3 font-mono-tech text-xs">
                    <div className="flex items-center justify-between border-b border-white/15 pb-2">
                      <span className="text-[#93C5FD] uppercase">
                        Formal PDF Quote Preview · Draft Order Ready
                      </span>
                      <span>Net-30 Trade Eligible</span>
                    </div>
                    <p>Project: {activeProject.name}</p>
                    <p>Total Estimate: {formatUsd(calculateProjectTotal(activeProject))}</p>
                    <p className="text-white/70">
                      Ready to convert cleanly into Shopify Draft Order Invoices &amp; Quotes.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
