import React from 'react';
import { Button } from '@heroui/react';

interface UpdateBannerProps {
    needRefresh: boolean;
    updateServiceWorker: (reloadPage?: boolean) => Promise<void>;
    close: () => void;
}

export const UpdateBanner: React.FC<UpdateBannerProps> = ({ needRefresh, updateServiceWorker, close }) => {
    if (!needRefresh) return null;

    return (
        <div className="fixed top-4 right-4 bg-blue-50 border border-blue-200 p-4 rounded-lg shadow-lg z-50 max-w-sm">
            <h4 className="font-semibold text-blue-800 mb-1">New update available</h4>
            <p className="text-sm text-blue-600 mb-3">Click reload to update to the latest version.</p>
            <div className="flex space-x-2">
                <Button color="primary" size="sm" onPress={() => updateServiceWorker(true)}>Reload</Button>
                <Button variant="flat" size="sm" onPress={close}>Close</Button>
            </div>
        </div>
    );
};
