import {NavigationContainer,DarkTheme} from '@react-navigation/native';
import {StackRoutes} from './StackRoutes';
import {colors} from '../theme/colors';
const theme={...DarkTheme,colors:{...DarkTheme.colors,primary:colors.primary,background:colors.background,card:colors.surface,text:colors.text,border:colors.border}};
export function Routes(){return <NavigationContainer theme={theme}><StackRoutes/></NavigationContainer>}
