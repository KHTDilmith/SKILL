import React from 'react';
import { Loc01NethmiLivingRoom } from './loc_01_nethmi_living_room';
import { Loc02NethmiStudyBedroom } from './loc_02_nethmi_study_bedroom';
import { Loc04NethmiHomeGardenGate } from './loc_04_nethmi_home_garden_gate';
import { Loc17OfficeWorkplace } from './loc_17_office_workplace';
import { Loc19HospitalClinic } from './loc_19_hospital_clinic';
import { Loc22CoastalRoad } from './loc_22_coastal_road';

export type TimeOfDay =
  | 'misty_dawn'
  | 'bright_morning'
  | 'hot_midday'
  | 'golden_afternoon'
  | 'twilight_dusk'
  | 'quiet_night';

export type WeatherMood =
  | 'clear'
  | 'breezy'
  | 'overcast'
  | 'monsoon_rain'
  | 'after_rain_sunbreak';

export interface SceneBackdropProps {
  /** Fixed location ID from references/locations-sri-lanka.md (e.g., "loc_07_school_classroom") */
  locationId: string;
  timeOfDay?: TimeOfDay;
  weather?: WeatherMood;
  aspect?: '9:16' | '16:9';
  frame?: number;
}

/**
 * Reusable Remotion Location Backdrop Registry.
 * SAVE-BACK CONSISTENCY LAW:
 * Whenever a new episode builds a Remotion SVG backdrop for any `loc_XX` location,
 * save its component inside `locations/<loc_id>.tsx` and register it in LOCATION_COMPONENTS below
 * so every future episode reuses the exact same background with 100% visual consistency.
 */
export const LOCATION_COMPONENTS: Record<
  string,
  React.FC<Omit<SceneBackdropProps, 'locationId'>>
> = {
  loc_01_nethmi_living_room: Loc01NethmiLivingRoom,
  loc_02_nethmi_study_bedroom: Loc02NethmiStudyBedroom,
  loc_04_nethmi_home_garden_gate: Loc04NethmiHomeGardenGate,
  loc_17_office_workplace: Loc17OfficeWorkplace,
  loc_19_hospital_clinic: Loc19HospitalClinic,
  loc_22_coastal_road: Loc22CoastalRoad,
};

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({
  locationId,
  timeOfDay = 'bright_morning',
  weather = 'clear',
  aspect = '9:16',
  frame = 0,
}) => {
  const Component = LOCATION_COMPONENTS[locationId];
  if (!Component) {
    throw new Error(
      `Location component "${locationId}" is not built yet. Build locations/${locationId}.tsx from references/locations-sri-lanka.md and register it in locations/SceneBackdrop.tsx.`
    );
  }
  return <Component timeOfDay={timeOfDay} weather={weather} aspect={aspect} frame={frame} />;
};

export default SceneBackdrop;
