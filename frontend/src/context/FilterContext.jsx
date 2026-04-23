import React, { createContext, useState, useContext } from 'react';

export const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [domainFilter, setDomainFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  return (
    <FilterContext.Provider 
      value={{ 
        searchTerm, setSearchTerm, 
        domainFilter, setDomainFilter, 
        difficultyFilter, setDifficultyFilter, 
        categoryFilter, setCategoryFilter 
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => useContext(FilterContext);
