
import React from 'react';

export interface CountryFlagProps {
  country: {
    code: string;
    name: string;
    flag: string;
  };
  size?: 'small' | 'medium' | 'large';
  showName?: boolean;
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  country,
  size = 'medium',
  showName = true,
  className = '',
}) => {
  const sizeClasses = {
    small: 'flag-small',
    medium: 'flag-medium',
    large: 'flag-large'
  };

  return (
    <div className={`country-flag-container ${className}`}>
      <span className={`country-flag ${sizeClasses[size]}`}>
        {country.flag}
      </span>
      {showName && (
        <span className="country-name">
          {country.name}
        </span>
      )}
    </div>
  );
};

export default CountryFlag;