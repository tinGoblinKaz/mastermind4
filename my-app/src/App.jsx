import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AuthProvider} from './contexts/AuthContext';
import {TasksProvider} from './contexts/TasksContext';
import {Routes} from './routes';
export default function App(){return <SafeAreaProvider><AuthProvider><TasksProvider><StatusBar style="light"/><Routes/></TasksProvider></AuthProvider></SafeAreaProvider>}
