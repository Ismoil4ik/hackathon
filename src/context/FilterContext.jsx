import React, { createContext, useState, useContext } from 'react';

const FilterContext = createContext();

export const useFilterContext = () => useContext(FilterContext);

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    location: '',
    salaryMin: '',
    salaryMax: '',
    workExp: '',
    jobType: '',
    postedDate: '',
    timeCommitment: ''
  });

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      {children}
    </FilterContext.Provider>
  );
};