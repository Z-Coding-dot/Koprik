import { Platform } from 'react-native';

import { componentSize } from '../../theme/tokens';
export const tabBarHeight = componentSize.tabBar;
export const tabBarBottom = (inset: number) => (Platform.OS === 'android' ? 6 : Math.max(inset, 8));
