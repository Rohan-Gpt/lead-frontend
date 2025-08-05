"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function FilterDropdowns() {
  return (
    <div className="flex gap-6 mb-8">
      <div>
        <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wide">
          When
        </label>
        <Select defaultValue="all-time">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-time">All-time</SelectItem>
            <SelectItem value="this-week">This Week</SelectItem>
            <SelectItem value="this-month">This Month</SelectItem>
            <SelectItem value="this-year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wide">
          Category
        </label>
        <Select defaultValue="all-categories">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-categories">All Categories</SelectItem>
            <SelectItem value="web-development">Web Development</SelectItem>
            <SelectItem value="mobile-apps">Mobile Apps</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="ai-ml">AI/ML</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
