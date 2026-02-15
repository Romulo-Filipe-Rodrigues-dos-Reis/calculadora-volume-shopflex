import React from 'react';
import { LengthUnit } from '../types';
import { ChevronDownIcon } from './Icons';

interface InputWithUnitProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  unit: LengthUnit;
  onUnitChange: (unit: string) => void;
  units: LengthUnit[];
}

const InputWithUnit: React.FC<InputWithUnitProps> = ({
  label,
  value,
  onValueChange,
  unit,
  onUnitChange,
  units,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/[^0-9.,]/g, '').replace(',', '.');
    onValueChange(numericValue);
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-gray-700 font-medium text-sm">{label}</label>
      </div>
      <div className="flex items-center bg-slate-50 border border-gray-200 rounded-lg transition-colors duration-200 focus-within:border-orange-500">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={handleInputChange}
          className="w-full bg-transparent p-3 text-gray-800 placeholder-gray-400 focus:outline-none"
        />
        <div className="relative pr-2">
            <select
                value={unit}
                onChange={(e) => onUnitChange(e.target.value)}
                className="appearance-none bg-transparent text-orange-600 font-semibold p-2 pr-8 focus:outline-none cursor-pointer"
            >
                {units.map((u) => (
                <option key={u} value={u}>
                    {u}
                </option>
                ))}
            </select>
            <ChevronDownIcon className="w-5 h-5 text-orange-500 absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none"/>
        </div>
      </div>
    </div>
  );
};

export default InputWithUnit;