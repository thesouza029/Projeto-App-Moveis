import { Tabs } from 'expo-router'
import estilo from '../estilo';
import { View } from 'react-native-reanimated/lib/typescript/Animated';

export default function Layout(){
   return(
      
      <Tabs >
         <Tabs.Screen name="index" 
            options={{ title: 'Home' }}  />
         <Tabs.Screen name="config" 
            options={{ title: 'Config' }} />
         <Tabs.Screen name="produtos" 
            options={{ title: 'Produtos' }} />   
      </Tabs>
      
   )
}