import React from 'react';

export interface CountryData {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

export interface CountryCodeProps {
  countries: CountryData[];
  selectedCountry?: CountryData;
  onSelect: (country: CountryData) => void;
  className?: string;
  placeholder?: string;
  showFlag?: boolean;
  showDialCode?: boolean;
}

export const CountryCode: React.FC<CountryCodeProps> = ({
  countries,
  selectedCountry,
  onSelect,
  className = '',
  placeholder = 'Select country',
  showFlag = true,
  showDialCode = true,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSelect = (country: CountryData) => {
    onSelect(country);
    setIsOpen(false);
  };

  return (
    <div className={`country-code-picker ${className}`}>
      <div 
        className="country-code-selected"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedCountry ? (
          <>
            {showFlag && <span className="country-flag">{selectedCountry.flag}</span>}
            {showDialCode && <span className="dial-code">+{selectedCountry.dialCode}</span>}
          </>
        ) : (
          <span className="placeholder">{placeholder}</span>
        )}
      </div>
      
      {isOpen && (
        <div className="country-code-dropdown">
          {countries.map((country) => (
            <div
              key={country.code}
              className="country-code-option"
              onClick={() => handleSelect(country)}
            >
              <span className="country-flag">{country.flag}</span>
              <span className="country-name">{country.name}</span>
              <span className="dial-code">+{country.dialCode}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountryCode;