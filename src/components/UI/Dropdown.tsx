import React, { useState } from 'react';
import { LuChevronDown, LuSearch } from "react-icons/lu";

interface DropdownProps {
  label: string;
  placeholder: string;
  options: any[];
  value: string;
  onChange: (value: string) => void;
  renderOption: (option: any) => React.ReactNode;
  renderSelected: (value: string) => React.ReactNode;
  searchable?: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({ 
  label, 
  placeholder, 
  options, 
  value, 
  onChange, 
  renderOption, 
  renderSelected, 
  searchable = false 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = searchable
    ? options.filter(opt => 
        JSON.stringify(opt).toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  return (
    <div className="relative">
      <label className="block text-base font-medium text-nova-green mb-2">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 bg-white border border-[#E0E0E0] rounded-[30px] text-left flex items-center justify-between focus:outline-none"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="text-nova-green">
          {value ? renderSelected(value) : placeholder}
        </span>
        <LuChevronDown className={`w-5 h-5 text-nova-green transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute p-3 z-20 w-full mt-2 bg-white rounded-[20px] border border-[#E0E0E0] max-h-80 overflow-hidden">
            {searchable && (
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <LuSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    aria-label="Search options"
                  />
                </div>
              </div>
            )}
            <div className="overflow-y-auto max-h-64" role="listbox">
              {filteredOptions.map((option, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    onChange(typeof option === 'string' ? option : option.code || option.name);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className="w-full text-sm font-medium text-nova-green rounded-xl px-4 py-2 text-left hover:bg-[#F5F5F5] transition-colors focus:outline-none focus:bg-gray-100"
                  role="option"
                  aria-selected={value === (typeof option === 'string' ? option : option.code || option.name)}
                >
                  {renderOption(option)}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dropdown;