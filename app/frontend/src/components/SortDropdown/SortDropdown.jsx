import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { setSortOrder } from '../../features/products/productSlice';

const SortDropdown = () => {
  const dispatch = useDispatch();
  const sortOrder = useSelector((state) => state.products.sortOrder);

  const handleChange = (event) => {
    dispatch(setSortOrder(event.target.value));
  };

  return (
    <FormControl sx={{ minWidth: 200, mb: 2 }}>
      <InputLabel id="sort-by-label">Sort By</InputLabel>
      <Select
        labelId="sort-by-label"
        id="sort-by-select"
        value={sortOrder}
        label="Sort By"
        onChange={handleChange}
      >
        <MenuItem value="default">Default</MenuItem>
        <MenuItem value="price-asc">Price: Low to High</MenuItem>
        <MenuItem value="price-desc">Price: High to Low</MenuItem>
        <MenuItem value="rating-desc">Rating: High to Low</MenuItem>
      </Select>
    </FormControl>
  );
};

export default SortDropdown;