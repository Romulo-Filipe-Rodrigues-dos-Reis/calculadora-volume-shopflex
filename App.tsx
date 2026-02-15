import React, { useState, useMemo } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { LengthUnit, VolumeUnit, Shape } from './types';
import { LENGTH_UNITS, VOLUME_UNITS, SHAPES } from './constants';
import InputWithUnit from './components/InputWithUnit';
import { ChevronDownIcon } from './components/Icons';

interface Dimension {
  value: string;
  unit: LengthUnit;
}

const App: React.FC = () => {
  const [shape, setShape] = useState<Shape>(Shape.RectangularPrism);
  const [dimensions, setDimensions] = useState<Record<string, Dimension>>({});
  const [volumeUnit, setVolumeUnit] = useState<VolumeUnit>(VolumeUnit.CubicCentimeters);

  const convertToCm = (value: string, unit: LengthUnit): number => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return NaN;
    return unit === LengthUnit.Meters ? numValue * 100 : numValue;
  };

  const handleShapeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDimensions({});
    setShape(e.target.value as Shape);
  };
  
  const handleDimensionValueChange = (name: string, value: string) => {
    setDimensions(prev => ({
        ...prev,
        [name]: { ...prev[name], value, unit: prev[name]?.unit || LengthUnit.Centimeters },
    }));
  };

  const handleDimensionUnitChange = (name: string, unit: LengthUnit) => {
      setDimensions(prev => ({
          ...prev,
          [name]: { ...prev[name], value: prev[name]?.value || '', unit },
      }));
  };

  const volumeInCm = useMemo(() => {
    const getDimInCm = (name: string): number => {
      const dim = dimensions[name];
      if (!dim || !dim.value) return NaN;
      return convertToCm(dim.value, dim.unit);
    };

    let newVolume: number | null = null;

    switch (shape) {
      case Shape.RectangularPrism: {
        const w = getDimInCm('width');
        const l = getDimInCm('length');
        const h = getDimInCm('height');
        if (!isNaN(w) && !isNaN(l) && !isNaN(h) && w > 0 && l > 0 && h > 0) {
          newVolume = w * l * h;
        }
        break;
      }
      case Shape.Cube: {
        const s = getDimInCm('side');
        if (!isNaN(s) && s > 0) {
          newVolume = Math.pow(s, 3);
        }
        break;
      }
      case Shape.Sphere: {
        const r = getDimInCm('radius');
        if (!isNaN(r) && r > 0) {
          newVolume = (4 / 3) * Math.PI * Math.pow(r, 3);
        }
        break;
      }
      case Shape.TriangularPrism: {
        const h = getDimInCm('triPrismHeight');
        const a = getDimInCm('sideA');
        const b = getDimInCm('sideB');
        const c = getDimInCm('sideC');
        if (!isNaN(h) && !isNaN(a) && !isNaN(b) && !isNaN(c) && h > 0 && a > 0 && b > 0 && c > 0) {
           const s = (a + b + c) / 2;
           if(s > a && s > b && s > c) { 
            const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
            newVolume = area * h;
           }
        }
        break;
      }
      case Shape.Ellipsoid: {
        const a = getDimInCm('semiAxisA');
        const b = getDimInCm('semiAxisB');
        const c = getDimInCm('semiAxisC');
        if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a > 0 && b > 0 && c > 0) {
          newVolume = (4/3) * Math.PI * a * b * c;
        }
        break;
      }
      case Shape.Cone: {
        const r = getDimInCm('coneRadius');
        const h = getDimInCm('coneHeight');
        if (!isNaN(r) && !isNaN(h) && r > 0 && h > 0) {
          newVolume = (1/3) * Math.PI * Math.pow(r, 2) * h;
        }
        break;
      }
    }
    return newVolume;
  }, [shape, dimensions]);

  const displayedVolume = useMemo(() => {
    if (volumeInCm === null) return '';
    
    const convertedVolume = volumeUnit === VolumeUnit.CubicMeters 
      ? volumeInCm / 1_000_000 
      : volumeInCm;

    if (convertedVolume > 0 && convertedVolume < 0.001) {
        return convertedVolume.toExponential(4);
    }
    
    return Number(convertedVolume.toFixed(4)).toLocaleString('pt-BR');
  }, [volumeInCm, volumeUnit]);

  const renderInputsForShape = (shape: Shape) => {
    const commonProps = (name: string) => ({
      value: dimensions[name]?.value || '',
      unit: dimensions[name]?.unit || LengthUnit.Centimeters,
      onValueChange: (val: string) => handleDimensionValueChange(name, val),
      onUnitChange: (unit: string) => handleDimensionUnitChange(name, unit as LengthUnit),
      units: LENGTH_UNITS,
    });

    switch (shape) {
      case Shape.RectangularPrism:
        return (
          <>
            <div className="flex flex-col items-center py-4">
                <svg width="180" height="100" viewBox="0 0 180 100" className="text-gray-400">
                  <path d="M10 30 L70 10 L170 10 L110 30 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <path d="M10 30 L10 80 L110 80 L110 30" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <path d="M110 80 L170 60 L170 10" fill="none" stroke="currentColor" strokeWidth="1"/>
                  <path d="M10 80 L70 60 L170 60" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" fill="none"/>
                  <path d="M70 10 L70 60" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" fill="none"/>
                  <text x="85" y="95" textAnchor="middle" className="text-xs fill-gray-500">l</text>
                  <text x="145" y="75" textAnchor="middle" className="text-xs fill-gray-500">w</text>
                  <text x="175" y="40" textAnchor="middle" className="text-xs fill-gray-500">h</text>
                </svg>
            </div>
            <div className="space-y-4">
              <InputWithUnit label="Largura (w)" {...commonProps('width')} />
              <InputWithUnit label="Comprimento (l)" {...commonProps('length')} />
              <InputWithUnit label="Altura (h)" {...commonProps('height')} />
            </div>
          </>
        );
      case Shape.Cube:
        return (
          <>
            <div className="flex flex-col items-center py-4">
                <svg width="120" height="120" viewBox="0 0 120 120" className="text-gray-400">
                    <path d="M30 30 L90 30 L90 90 L30 90 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <path d="M30 30 L60 10 L120 10 L90 30" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <path d="M90 90 L120 70 L120 10" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <path d="M30 90 L60 70 L120 70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <path d="M60 10 L60 70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <text x="105" y="55" textAnchor="middle" className="text-lg fill-gray-500 italic">a</text>
                </svg>
            </div>
            <div className="space-y-4">
              <InputWithUnit label="Lado (a)" {...commonProps('side')} />
            </div>
          </>
        )
      case Shape.Sphere:
        return (
          <>
            <div className="flex flex-col items-center py-4">
                <svg width="120" height="120" viewBox="0 0 120 120" className="text-gray-400">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <ellipse cx="60" cy="60" rx="50" ry="15" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <path d="M60 60 L100 45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <text x="85" y="50" textAnchor="middle" className="text-lg fill-gray-500 italic">r</text>
                </svg>
            </div>
            <div className="space-y-4">
              <InputWithUnit label="Raio (r)" {...commonProps('radius')} />
            </div>
          </>
        )
    case Shape.TriangularPrism:
        return (
          <>
            <div className="flex flex-col items-center py-4">
                <svg width="150" height="120" viewBox="0 0 150 120" className="text-gray-400">
                    <path d="M10 90 L80 20 L130 90 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <path d="M10 90 L10 110 L130 110 L130 90" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <line x1="80" y1="20" x2="80" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <text x="85" y="65" textAnchor="middle" className="text-md fill-gray-500 italic">h</text>
                    <text x="35" y="60" textAnchor="middle" className="text-md fill-gray-500 italic">c</text>
                    <text x="115" y="60" textAnchor="middle" className="text-md fill-gray-500 italic">a</text>
                    <text x="70" y="100" textAnchor="middle" className="text-md fill-gray-500 italic">b</text>
                </svg>
            </div>
            <div className="space-y-4">
              <InputWithUnit label="Altura (h)" {...commonProps('triPrismHeight')} />
              <InputWithUnit label="Lado (a)" {...commonProps('sideA')} />
              <InputWithUnit label="Lado (b)" {...commonProps('sideB')} />
              <InputWithUnit label="Lado (c)" {...commonProps('sideC')} />
            </div>
          </>
        )
    case Shape.Ellipsoid:
        return (
          <>
            <div className="flex flex-col items-center py-4">
                <svg width="120" height="140" viewBox="0 0 120 140" className="text-gray-400">
                    <ellipse cx="60" cy="70" rx="50" ry="60" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <ellipse cx="60" cy="70" rx="50" ry="15" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <ellipse cx="60" cy="70" rx="10" ry="60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <line x1="60" y1="10" x2="60" y2="70" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <line x1="60" y1="70" x2="110" y2="70" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <line x1="60" y1="70" x2="50" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <text x="65" y="45" textAnchor="start" className="text-md fill-gray-500 italic">b</text>
                    <text x="85" y="65" textAnchor="middle" className="text-md fill-gray-500 italic">a</text>
                    <text x="45" y="55" textAnchor="end" className="text-md fill-gray-500 italic">c</text>
                </svg>
            </div>
            <div className="space-y-4">
                <InputWithUnit label="Semi-eixo (a)" {...commonProps('semiAxisA')} />
                <InputWithUnit label="Semi-eixo (b)" {...commonProps('semiAxisB')} />
                <InputWithUnit label="Semi-eixo (c)" {...commonProps('semiAxisC')} />
            </div>
          </>
        )
      case Shape.Cone:
        return (
          <>
            <div className="flex flex-col items-center py-4">
                <svg width="120" height="120" viewBox="0 0 120 120" className="text-gray-400">
                    <ellipse cx="60" cy="100" rx="50" ry="15" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <path d="M10 100 L60 10 L110 100" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <line x1="60" y1="10" x2="60" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <line x1="60" y1="100" x2="110" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2"/>
                    <text x="65" y="60" textAnchor="start" className="text-md fill-gray-500 italic">h</text>
                    <text x="85" y="110" textAnchor="middle" className="text-md fill-gray-500 italic">r</text>
                </svg>
            </div>
            <div className="space-y-4">
                <InputWithUnit label="Raio da base (r)" {...commonProps('coneRadius')} />
                <InputWithUnit label="Altura (h)" {...commonProps('coneHeight')} />
            </div>
          </>
        )
      default:
        return null;
    }
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[calc(100vh*9/16)] h-[calc(100vh-2rem)] max-h-[800px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <header className="flex justify-center items-center bg-orange-500 p-4 shadow-md">
          <img 
            src="https://dcdn-us.mitiendanube.com/stores/006/854/060/themes/common/logo-1096935201-1767566945-179aa030a49e8e453b0a48fe207524961767566945-640-0.webp" 
            alt="Logo" 
            className="h-12"
          />
        </header>

        <div className="p-6 flex flex-col h-full overflow-y-auto">
            <div className="relative border border-gray-200 rounded-lg">
                <select
                    value={shape}
                    onChange={handleShapeChange}
                    className="w-full appearance-none bg-transparent p-3 font-medium text-gray-800 focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                    {SHAPES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                    ))}
                </select>
                <ChevronDownIcon className="w-5 h-5 text-orange-500 absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none"/>
            </div>

            <div className="flex-grow flex flex-col justify-center">
              {renderInputsForShape(shape)}
            </div>

            <div className="mt-auto pt-4">
                <div className="flex justify-between items-center mb-1">
                    <label className="text-gray-700 font-medium text-sm">Volume</label>
                </div>
                <div className="flex items-center bg-amber-400/20 border border-transparent rounded-lg">
                    <input
                        type="text"
                        readOnly
                        value={displayedVolume}
                        className="w-full bg-transparent p-3 text-gray-800 font-semibold placeholder-gray-400 focus:outline-none"
                        placeholder="0"
                    />
                    <div className="relative pr-2">
                        <select
                            value={volumeUnit}
                            onChange={(e) => setVolumeUnit(e.target.value as VolumeUnit)}
                            className="appearance-none bg-transparent text-orange-600 font-semibold p-2 pr-8 focus:outline-none cursor-pointer"
                        >
                            {VOLUME_UNITS.map((unit) => (
                            <option key={unit} value={unit}>
                                {unit}
                            </option>
                            ))}
                        </select>
                        <ChevronDownIcon className="w-5 h-5 text-orange-500 absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none"/>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <SpeedInsights />
    </div>
  );
};

export default App;
