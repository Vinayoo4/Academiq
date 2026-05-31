import React, { useEffect, useState } from 'react';
import { Button } from '@heroui/react';

export const InstallPrompt: React.FC = () => {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [showInstall, setShowInstall] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowInstall(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setShowInstall(false);
        }
        setDeferredPrompt(null);
    };

    if (!showInstall) return null;

    return (
        <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border z-50 flex flex-col space-y-3 max-w-sm">
            <div>
                <h4 className="font-semibold text-gray-800">Install Blink Page</h4>
                <p className="text-sm text-gray-600">Install our app to your home screen for quick and easy access when you're on the go.</p>
            </div>
            <div className="flex space-x-2">
                <Button color="primary" size="sm" onPress={handleInstallClick}>Install</Button>
                <Button variant="flat" size="sm" onPress={() => setShowInstall(false)}>Not now</Button>
            </div>
        </div>
    );
};
