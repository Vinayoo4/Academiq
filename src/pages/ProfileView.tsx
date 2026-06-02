import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { api, PageData } from '../services/api';
import { DefaultTemplate } from '../templates/DefaultTemplate';
import { DarkTemplate } from '../templates/DarkTemplate';
import { MinimalLightTemplate } from '../templates/MinimalLightTemplate';
import { BoldCreatorTemplate } from '../templates/BoldCreatorTemplate';
import { ProfessionalServicesTemplate } from '../templates/ProfessionalServicesTemplate';

export const ProfileView: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const history = useHistory();
    const [pageData, setPageData] = useState<PageData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (slug) {
            const data = api.getPageBySlug(slug);
            if (data) {
                // Offline view count queue
                if (navigator.onLine) {
                    api.incrementViews(slug);

                    // Flush offline queue if any
                    const offlineQueueStr = localStorage.getItem('blink_offline_views');
                    if (offlineQueueStr) {
                        try {
                            const queue: string[] = JSON.parse(offlineQueueStr);
                            queue.forEach(qSlug => api.incrementViews(qSlug));
                            localStorage.removeItem('blink_offline_views');
                        } catch(e){}
                    }
                } else {
                    // Queue for offline
                    const queueStr = localStorage.getItem('blink_offline_views');
                    const queue = queueStr ? JSON.parse(queueStr) : [];
                    queue.push(slug);
                    localStorage.setItem('blink_offline_views', JSON.stringify(queue));
                }

                // Set page data and update meta tags
                setPageData(data);
                document.title = `${data.content.name} - Blink Page`;

                let ogTitle = document.querySelector('meta[property="og:title"]');
                if (!ogTitle) {
                    ogTitle = document.createElement('meta');
                    ogTitle.setAttribute('property', 'og:title');
                    document.head.appendChild(ogTitle);
                }
                ogTitle.setAttribute('content', data.content.name);

                let ogDesc = document.querySelector('meta[property="og:description"]');
                if (!ogDesc) {
                    ogDesc = document.createElement('meta');
                    ogDesc.setAttribute('property', 'og:description');
                    document.head.appendChild(ogDesc);
                }
                ogDesc.setAttribute('content', data.content.bio.substring(0, 150));

                let ogImage = document.querySelector('meta[property="og:image"]');
                if (!ogImage) {
                    ogImage = document.createElement('meta');
                    ogImage.setAttribute('property', 'og:image');
                    document.head.appendChild(ogImage);
                }
                // Placeholder image for now since no image upload exists
                ogImage.setAttribute('content', `${window.location.origin}/icons/icon-512x512.png`);
            }
            setLoading(false);
        }
    }, [slug]);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!pageData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center space-y-4 bg-gray-50">
                <h1 className="text-6xl font-bold text-gray-800">404</h1>
                <p className="text-lg text-gray-600">Profile not found for <span className="font-mono text-gray-800">/{slug}</span></p>
                <button
                    onClick={() => history.push('/')}
                    className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                    Create Your Blink Page
                </button>
            </div>
        );
    }

    const { content } = pageData;

    switch (content.layout) {
        case 'dark':
            return <DarkTemplate content={content} />;
        case 'minimal':
            return <MinimalLightTemplate content={content} />;
        case 'bold':
            return <BoldCreatorTemplate content={content} />;
        case 'professional':
            return <ProfessionalServicesTemplate content={content} />;
        default:
            return <DefaultTemplate content={content} />;
    }
};

export default ProfileView;
