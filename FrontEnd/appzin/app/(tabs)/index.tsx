import { registerRootComponent } from 'expo';
import React from 'react';
import App from './App';
import Api from './api'

// registerRootComponent faz o app funcionar tanto no Expo Go quanto no build nativo
registerRootComponent(App);
