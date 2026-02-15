import { LengthUnit, VolumeUnit, Shape } from './types';

export const LENGTH_UNITS: LengthUnit[] = [
  LengthUnit.Centimeters,
  LengthUnit.Meters,
];

export const VOLUME_UNITS: VolumeUnit[] = [
  VolumeUnit.CubicCentimeters,
  VolumeUnit.CubicMeters,
];

export const SHAPES: Shape[] = Object.values(Shape);
