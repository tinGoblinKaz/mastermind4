import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {MaterialIcons} from '@expo/vector-icons';
import Home from '../screens/Home';
import Tasks from '../screens/Tasks';
import Record from '../screens/Record';
import Profile from '../screens/Profile';
import {colors} from '../theme/colors';
const Bottom=createBottomTabNavigator();
const tabs=[['home','Home','home',Home],['tasks','Tarefas','check-box',Tasks],['record','Registro','bar-chart',Record],['profile','Perfil','person-outline',Profile]];
export function BottomRoutes(){return <Bottom.Navigator initialRouteName="home" screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.textMuted,tabBarLabelStyle:{fontSize:11,fontWeight:'600'},tabBarStyle:{backgroundColor:colors.background,borderTopColor:colors.border,paddingTop:5},sceneStyle:{backgroundColor:colors.background}}}>{tabs.map(([name,label,icon,Component])=><Bottom.Screen key={name} name={name} component={Component} options={{tabBarLabel:label,tabBarIcon:({color,size})=><MaterialIcons name={icon} color={color} size={size}/>}}/>)}</Bottom.Navigator>}
