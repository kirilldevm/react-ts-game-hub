import type { IconType } from 'react-icons';
import {
  FaAndroid,
  FaApple,
  FaDesktop,
  FaGamepad,
  FaGlobe,
  FaLinux,
  FaXbox,
} from 'react-icons/fa';
import { SiNintendoswitch, SiPlaystation } from 'react-icons/si';

export const PLATFORMS_ICONS: Record<string, IconType> = {
  pc: FaDesktop,
  browser: FaGlobe,
  xbox: FaXbox,
  playstation: SiPlaystation,
  nintendo: SiNintendoswitch,
  android: FaAndroid,
  ios: FaApple,
  linux: FaLinux,
  mac: FaApple,
  ps3: SiPlaystation,
  ps4: SiPlaystation,
  psvita: FaGamepad,
  xboxone: FaXbox,
  wii: FaGamepad,
  wiiu: FaGamepad,
  xboxseriesx: FaXbox,
  xboxseriesxs: FaXbox,
  xboxseriess: FaXbox,
};
