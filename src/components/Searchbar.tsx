import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (searchTerm: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = "Search a pokemon name..." }) => {
  const [query, setQuery] = useState<string>('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setQuery(value);
    onSearch(value); 
  };

  return (
    <div className='relative w-full sm:w-80 rounded-[18px] p-1.5 bg-white/10 border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_16px_rgba(0,0,0,0.2)]'>
      <div className='pointer-events-none absolute inset-0 rounded-[18px] bg-linear-to-br from-white/10 to-transparent' />
      <input
        type='text'
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className='relative w-full rounded-xl border border-white/15 bg-[#1c1c1c] px-4 py-2.5 text-sm text-white placeholder:text-white/65  focus:outline-none focus:ring-2 focus:ring-[#E63946]/35 sm:text-base'
        style={{ background: 'linear-gradient(135deg, rgba(230,57,70,0.32) 0%, rgba(241,250,238,0.12) 100%), #1c1c1c' }}
        aria-label='search input'
      />
    </div>
  );
};

export default SearchBar;
