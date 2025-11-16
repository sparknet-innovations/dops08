import { createSelector } from '@reduxjs/toolkit';

// Base selectors
const selectAllProducts = (state) => state.products.items;
const selectCategoryFilter = (state) => state.products.categoryFilter;
const selectSortOrder = (state) => state.products.sortOrder;
const selectSearchQuery = (state) => state.products.searchQuery;

// Memoized selector for filtering and sorting products
export const selectFilteredAndSortedProducts = createSelector(
  [
    selectAllProducts,
    selectCategoryFilter,
    selectSortOrder,
    selectSearchQuery,
  ],
  (products, category, sort, query) => {
    let filteredProducts = [...products];

    // 1. Filter by Category
    if (category !== 'All Products') {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === category
      );
    }

    // 2. Filter by Search Query
    if (query) {
      const lowerCaseQuery = query.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(lowerCaseQuery) ||
          product.description.toLowerCase().includes(lowerCaseQuery)
      );
    }

    // 3. Sort
    switch (sort) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'default':
      default:
        // No sort or sort by ID/default
        break;
    }

    return filteredProducts;
  }
);