import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import type {
  PropertyFilters as Filters,
  PropertyType,
  SortOption,
} from '@/hooks/useProperties';

interface PropertyFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onReset: () => void;
}

export function PropertyFilters({
  filters,
  onFiltersChange,
  onReset,
}: PropertyFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, search: e.target.value });
  };

  const handleTypeChange = (value: string) => {
    onFiltersChange({ ...filters, type: value as PropertyType | 'all' });
  };

  const handleBedroomsChange = (value: string) => {
    onFiltersChange({
      ...filters,
      bedrooms: value === 'any' ? 'any' : parseInt(value),
    });
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ? parseInt(e.target.value) : undefined;
    onFiltersChange({ ...filters, minPrice: value });
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ? parseInt(e.target.value) : undefined;
    onFiltersChange({ ...filters, maxPrice: value });
  };

  const handleSortChange = (value: string) => {
    onFiltersChange({ ...filters, sort: value as SortOption });
  };

  return (
    <div className="bg-white border-b border-[#1A1A1A]/10 pb-12 space-y-10">
      {/* Search Bar - Sophisticated Underline Style */}
      <div className="relative group">
        <Search
          className="absolute left-0 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30 group-focus-within:text-[#B8860B] transition-colors"
          size={20}
          strokeWidth={1.5}
        />
        <Input
          type="text"
          placeholder="Search by title, city, or address..."
          value={filters.search || ''}
          onChange={handleSearchChange}
          className="pl-10 pr-0 py-8 bg-transparent border-0 border-b border-[#1A1A1A]/10 rounded-none focus-visible:ring-0 focus-visible:border-[#B8860B] text-lg font-serif placeholder:font-sans placeholder:text-xs placeholder:uppercase placeholder:tracking-[0.2em] transition-all"
        />
      </div>

      {/* Filters Grid - Minimalist Inputs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-10">
        {/* Type Filter */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 font-bold">
            Category
          </label>
          <Select
            value={filters.type || 'all'}
            onValueChange={handleTypeChange}
          >
            <SelectTrigger className="bg-transparent border-0 border-b border-[#1A1A1A]/10 rounded-none px-0 focus:ring-0 h-auto pb-2">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#1A1A1A]/5 rounded-none shadow-2xl z-50">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="sale">For Sale</SelectItem>
              <SelectItem value="rent">For Rent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bedrooms Filter */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 font-bold">
            Bedrooms
          </label>
          <Select
            value={filters.bedrooms?.toString() || 'any'}
            onValueChange={handleBedroomsChange}
          >
            <SelectTrigger className="bg-transparent border-0 border-b border-[#1A1A1A]/10 rounded-none px-0 focus:ring-0 h-auto pb-2">
              <SelectValue placeholder="Bedrooms" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#1A1A1A]/5 rounded-none shadow-2xl z-50">
              <SelectItem value="any">Any Beds</SelectItem>
              <SelectItem value="1">1 Bedroom</SelectItem>
              <SelectItem value="2">2 Bedrooms</SelectItem>
              <SelectItem value="3">3 Bedrooms</SelectItem>
              <SelectItem value="4">4 Bedrooms</SelectItem>
              <SelectItem value="5">5+ Bedrooms</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Min Price */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 font-bold">
            Min Budget
          </label>
          <Input
            type="number"
            placeholder="XAF"
            value={filters.minPrice || ''}
            onChange={handleMinPriceChange}
            className="bg-transparent border-0 border-b border-[#1A1A1A]/10 rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#B8860B] h-auto pb-2 placeholder:text-xs"
          />
        </div>

        {/* Max Price */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 font-bold">
            Max Budget
          </label>
          <Input
            type="number"
            placeholder="XAF"
            value={filters.maxPrice || ''}
            onChange={handleMaxPriceChange}
            className="bg-transparent border-0 border-b border-[#1A1A1A]/10 rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#B8860B] h-auto pb-2 placeholder:text-xs"
          />
        </div>

        {/* Sort */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 font-bold">
            Sort By
          </label>
          <Select
            value={filters.sort || 'newest'}
            onValueChange={handleSortChange}
          >
            <SelectTrigger className="bg-transparent border-0 border-b border-[#1A1A1A]/10 rounded-none px-0 focus:ring-0 h-auto pb-2">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#1A1A1A]/5 rounded-none shadow-2xl z-50">
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price_asc">Price: Low to High</SelectItem>
              <SelectItem value="price_desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Reset Link - Styled as a Minimalist Action */}
      <div className="flex justify-end pt-4">
        <Button
          variant="link"
          size="sm"
          onClick={onReset}
          className="text-[#1A1A1A]/40 hover:text-[#B8860B] text-[10px] uppercase tracking-[0.2em] transition-all p-0 h-auto decoration-[#B8860B]/20"
        >
          <SlidersHorizontal size={12} className="mr-3" />
          Reset Filters
        </Button>
      </div>
    </div>
  );
}
