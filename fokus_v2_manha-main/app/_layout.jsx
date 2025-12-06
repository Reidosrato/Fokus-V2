import { Drawer } from 'expo-router/drawer';
import { TaskProvider } from '../context/taskContext';

export default function Layout() {
  return (
    <TaskProvider>
      <Drawer
        screenOptions={{
          headerStyle: {
            backgroundColor: "#021123",
          },
          headerTintColor: '#FFF',
          drawerStyle: {
            backgroundColor: "#021123",
          },
          drawerLabelStyle: {
            color: "#FFF",
          }
        }}
      >
        <Drawer.Screen
          name='index'
          options={{
            headerShown: false,
            drawerItemStyle: {
              display: "none",
            }
          }}
        />
        <Drawer.Screen
          name='pomodoro'
          options={{
            drawerLabel: "Timer",
            title: ''
          }}
        />
        <Drawer.Screen
          name='viacep'
          options={{
            drawerLabel: "Meu CEP",
            title: ''
          }}
        />
        <Drawer.Screen
          name='task/index'
          options={{
            drawerLabel: "Lista de Tarefas",
            title: 'Lista de Tarefas',
            headerStyle: {
              backgroundColor: '#FFFFFF'
            },
            headerTintColor: '#000000',
          }}
        />
        <Drawer.Screen
          name='add-task/index'
          options={{
            headerShown: false,
            drawerItemStyle: {
              display: 'none'
            }}
          }}
        />
      </Drawer>
    </TaskProvider>
  );
}
