import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { PropertyFilters as Filters, PropertyType, SortOption } from "@/hooks/useProperties";

interface PropertyFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onReset: () => void;
}

export function PropertyFilters({ filters, onFiltersChange, onReset }: PropertyFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, search: e.target.value });
  };

  const handleTypeChange = (value: string) => {
    onFiltersChange({ ...filters, type: value as PropertyType | "all" });
  };

  const handleBedroomsChange = (value: string) => {
    onFiltersChange({ 
      ...filters, 
      bedrooms: value === "any" ? "any" : parseInt(value) 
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
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <Input
          type="text"
          placeholder="Search by title, city, or address..."
          value={filters.search || ""}
          onChange={handleSearchChange}
          className="pl-10 bg-background border-border"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {/* Type Filter */}
        <Select value={filters.type || "all"} onValueChange={handleTypeChange}>
          <SelectTrigger className="bg-background border-border">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border z-50">
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="rent">For Rent</SelectItem>
          </SelectContent>
        </Select>

        {/* Bedrooms Filter */}
        <Select 
          value={filters.bedrooms?.toString() || "any"} 
          onValueChange={handleBedroomsChange}
        >
          <SelectTrigger className="bg-background border-border">
            <SelectValue placeholder="Bedrooms" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border z-50">
            <SelectItem value="any">Any Beds</SelectItem>
            <SelectItem value="1">1 Bedroom</SelectItem>
            <SelectItem value="2">2 Bedrooms</SelectItem>
            <SelectItem value="3">3 Bedrooms</SelectItem>
            <SelectItem value="4">4 Bedrooms</SelectItem>
            <SelectItem value="5">5+ Bedrooms</SelectItem>
          </SelectContent>
        </Select>

        {/* Min Price */}
        <Input
          type="number"
          placeholder="Min Price (XAF)"
          value={filters.minPrice || ""}
          onChange={handleMinPriceChange}
          className="bg-background border-border"
        />

        {/* Max Price */}
        <Input
          type="number"
          placeholder="Max Price (XAF)"
          value={filters.maxPrice || ""}
          onChange={handleMaxPriceChange}
          className="bg-background border-border"
        />

        {/* Sort */}
        <Select value={filters.sort || "newest"} onValueChange={handleSortChange}>
          <SelectTrigger className="bg-background border-border">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border z-50">
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="price_asc">Price: Low to High</SelectItem>
            <SelectItem value="price_desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reset Button */}
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="text-cream-muted hover:text-foreground"
        >
          <SlidersHorizontal size={16} className="mr-2" />
          Reset Filters
        </Button>
      </div>
    </div>
  );
}
