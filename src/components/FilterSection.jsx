import React from "react";
import { getData } from "../context/DataContext";

const FilterSection = ({ search, setSearch, brand, setBrand, priceRange, setPriceRange, category, setCategory, handleCategoryChange, handleBrandChange }) => {
  const { categoryOnlyData, brandOnlyData } = getData();

  const handleResetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 5000]);
  };

  return (
    <div className="bg-gray-100 mt-6 md:mt-10 p-3 md:p-4 rounded-md h-max sticky top-20 md:top-24">

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        className="bg-white p-2 md:p-3 rounded-md border-gray-400 border-2 w-full text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-red-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORY */}
      <h1 className="mt-4 md:mt-5 font-semibold text-base md:text-lg">Category</h1>
      <div className="flex flex-col gap-2 mt-2 md:mt-3">
        {categoryOnlyData?.map((item, index) => (
          <div key={index} className="flex gap-2 items-center">
            <input 
              type="checkbox" 
              checked={category === item}
              onChange={handleCategoryChange}
              value={item}
              className="w-4 h-4 cursor-pointer accent-red-500"
            />
            <button className="cursor-pointer uppercase text-xs md:text-sm font-medium hover:text-red-500 transition" onClick={handleCategoryChange} value={item}>
              {item}
            </button>
          </div>
        ))}
      </div>

      {/* BRAND */}
      <h1 className="mt-4 md:mt-5 font-semibold text-base md:text-lg mb-2 md:mb-3">Brand</h1>
      <select 
        className="bg-white w-full p-2 md:p-3 border-gray-200 border-2 rounded-md text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-red-500"
        value={brand}
        onChange={handleBrandChange}
      >
        <option value="All">Select Brand</option>
        {brandOnlyData?.map((item, index) => (
          <option key={index} value={item}>
            {item.toUpperCase()}
          </option>
        ))}
      </select>

      {/* PRICE RANGE */}
      <h1 className="mt-4 md:mt-5 font-semibold text-base md:text-lg mb-2 md:mb-3">Price Range</h1>
      <div className="flex flex-col gap-2">
        <label className="text-sm md:text-base font-medium">Price: ${priceRange[0]} - ${priceRange[1]}</label>
        <input 
          type="range" 
          min="0" 
          max="5000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
          className="w-full accent-red-500 cursor-pointer"
        />
      </div>

      {/* RESET BUTTON */}
      <button 
        className="bg-red-500 text-white rounded-md px-3 md:px-4 py-2 md:py-2 mt-4 md:mt-5 cursor-pointer hover:bg-red-600 transition w-full text-sm md:text-base font-medium"
        onClick={handleResetFilters}
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterSection;
