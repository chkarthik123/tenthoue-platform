'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { InventoryItem, ItemCondition } from '@/types';
import {
  Plus,
  Search,
  Filter,
  Layers,
  Edit2,
  Trash2,
  Clock,
  ShieldAlert,
  Camera,
  Check,
  X,
  Zap,
} from 'lucide-react';

export const InventoryManager: React.FC = () => {
  const { currentVendor, inventory, addInventoryItem, updateInventoryStock, t } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Item State
  const [name, setName] = useState('');
  const [categoryName, setCategoryName] = useState('Tents & Shamianas');
  const [dailyRate, setDailyRate] = useState(1500);
  const [totalStock, setTotalStock] = useState(50);
  const [setupTimeMinutes, setSetupTimeMinutes] = useState(30);
  const [condition, setCondition] = useState<ItemCondition>('MINT');
  const [dimensions, setDimensions] = useState('10x10 ft');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&auto=format&fit=crop&q=60'
  );

  if (!currentVendor) return null;

  const vendorInventory = inventory.filter((item) => item.vendorId === currentVendor.id);

  const filteredItems = vendorInventory.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'ALL' ||
      item.categoryName.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    addInventoryItem({
      vendorId: currentVendor.id,
      categoryId: 'cat-1',
      categoryName,
      name,
      dailyRate: Number(dailyRate),
      totalStock: Number(totalStock),
      availableStock: Number(totalStock),
      setupTimeMinutes: Number(setupTimeMinutes),
      condition,
      dimensions,
      images: [imageUrl],
      isAvailable: true,
    });

    setName('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00E5FF]">
            <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
            <span>Warehouse Stock Control</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
            Rental Equipment & Shamiana Inventory
          </h2>
          <p className="text-xs text-[#9E9E9E]">
            Manage gear quantities, daily rental rates, setup durations, and item conditions.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs flex items-center gap-2 shadow-indigo-sm transition transform hover:-translate-y-0.5 shrink-0"
        >
          <Plus className="w-4 h-4 text-[#00E5FF]" />
          <span>{t('dash_btn_add_item')}</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-3.5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#00E5FF] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search items by name, model, size..."
            className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#757575] focus:outline-none focus:border-[#00E5FF]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['ALL', 'Tents', 'Chairs', 'Lighting', 'Stage', 'Audio'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#6200EA] text-white border border-[#7C4DFF]/40 shadow-indigo-sm'
                  : 'bg-[#121212] text-[#9E9E9E] hover:text-white border border-[#2E2E2E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table / Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/50 p-4 shadow-lg transition flex flex-col justify-between group"
          >
            <div className="space-y-3">
              {/* Image & Badges */}
              <div className="relative h-40 rounded-xl overflow-hidden bg-[#121212]">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-bold text-[#00E5FF] backdrop-blur-md">
                  {item.categoryName}
                </div>
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-emerald-950/90 text-[10px] font-bold text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                  {item.condition}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-white text-sm">{item.name}</h4>
                {item.dimensions && (
                  <div className="text-[11px] text-[#9E9E9E] mt-0.5">Size: {item.dimensions}</div>
                )}
              </div>

              {/* Stats Box */}
              <div className="p-3 rounded-xl bg-[#121212] border border-[#2E2E2E] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#9E9E9E]">Daily Rental Rate:</span>
                  <span className="font-mono font-black text-[#00E5FF] text-sm">
                    ₹{item.dailyRate.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#9E9E9E]">Setup Duration:</span>
                  <span className="font-semibold text-white flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#7C4DFF]" />
                    <span>{item.setupTimeMinutes} mins</span>
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#2E2E2E]">
                  <span className="text-[10px] text-[#9E9E9E]">Stock Available:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateInventoryStock(item.id, Math.max(0, item.availableStock - 10))
                      }
                      className="w-5 h-5 rounded bg-[#1E1E1E] hover:bg-[#252525] text-white flex items-center justify-center font-bold text-xs"
                      title="-10 units"
                    >
                      -
                    </button>
                    <span className="font-bold text-white">
                      {item.availableStock} / {item.totalStock}
                    </span>
                    <button
                      onClick={() =>
                        updateInventoryStock(
                          item.id,
                          Math.min(item.totalStock, item.availableStock + 10)
                        )
                      }
                      className="w-5 h-5 rounded bg-[#6200EA] hover:bg-[#7C4DFF] text-white flex items-center justify-center font-bold text-xs shadow-indigo-sm"
                      title="+10 units"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-2">
              <button
                onClick={() => {
                  const newRate = prompt('Enter new daily rate (₹):', item.dailyRate.toString());
                  if (newRate) {
                    item.dailyRate = Number(newRate);
                  }
                }}
                className="w-full py-1.5 rounded-lg bg-[#121212] hover:bg-[#252525] text-[#00E5FF] text-xs font-bold border border-[#2E2E2E] transition flex items-center justify-center gap-1.5"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit Rate</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ADD ITEM MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#9E9E9E] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6200EA] flex items-center justify-center text-white shadow-indigo-sm">
                <Plus className="w-5 h-5 text-[#00E5FF]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Add New Rental Equipment</h3>
                <p className="text-xs text-[#9E9E9E]">Add item to your public service catalog</p>
              </div>
            </div>

            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Item Title / Model</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Heavy Duty German Hanger Pagoda"
                  className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Category</label>
                  <select
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  >
                    <option value="Tents & Shamianas">Tents & Shamianas</option>
                    <option value="Flower & Mandap Decor">Flower & Mandap Decor</option>
                    <option value="Stage & Truss Lighting">Stage & Truss Lighting</option>
                    <option value="Seating & Dining">Seating & Dining</option>
                    <option value="Sound & DJ Systems">Sound & DJ Systems</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Daily Rental (₹)</label>
                  <input
                    type="number"
                    required
                    value={dailyRate}
                    onChange={(e) => setDailyRate(Number(e.target.value))}
                    className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Total Stock</label>
                  <input
                    type="number"
                    required
                    value={totalStock}
                    onChange={(e) => setTotalStock(Number(e.target.value))}
                    className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Setup (Mins)</label>
                  <input
                    type="number"
                    required
                    value={setupTimeMinutes}
                    onChange={(e) => setSetupTimeMinutes(Number(e.target.value))}
                    className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Condition</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as ItemCondition)}
                    className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  >
                    <option value="MINT">Mint</option>
                    <option value="GOOD">Good</option>
                    <option value="FAIR">Fair</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Image URL</label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#2E2E2E]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#121212] text-white text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] text-white font-black text-xs shadow-indigo-sm flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4 text-[#00E5FF]" />
                  <span>Save to Inventory</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
