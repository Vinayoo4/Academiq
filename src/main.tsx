import React from 'react'
import ReactDOM from 'react-dom/client'
import { HeroUIProvider } from '@heroui/react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import App from './App.tsx'
import './index.css'
import { InstallPrompt } from './components/pwa/InstallPrompt'
import { UpdateBanner } from './components/pwa/UpdateBanner'

function PWAApp() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ' + r);
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
  });

  const closeBanner = () => setNeedRefresh(false);

  return (
    <HeroUIProvider>
      <App />
      <InstallPrompt />
      <UpdateBanner needRefresh={needRefresh} updateServiceWorker={updateServiceWorker} close={closeBanner} />
    </HeroUIProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PWAApp />
  </React.StrictMode>,
)
