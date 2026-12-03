import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAuth} from '../contexts/AuthContext';
import {BottomRoutes} from './BottomRoutes';
import Login from '../screens/Login';
import Register from '../screens/Register';
import TaskForm from '../screens/TaskForm';
import TaskDetail from '../screens/TaskDetail';
import {colors} from '../theme/colors';
const Stack=createNativeStackNavigator();
export function StackRoutes(){const {session}=useAuth();return <Stack.Navigator screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.background}}}>{session?<Stack.Group navigationKey="user"><Stack.Screen name="tabs" component={BottomRoutes}/><Stack.Screen name="taskForm" component={TaskForm}/><Stack.Screen name="taskDetail" component={TaskDetail}/></Stack.Group>:<Stack.Group navigationKey="guest"><Stack.Screen name="login" component={Login}/><Stack.Screen name="register" component={Register}/></Stack.Group>}</Stack.Navigator>}
