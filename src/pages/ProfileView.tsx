import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, PageData } from '../services/api';
import { DefaultTemplate } from '../templates/DefaultTemplate';
import { DarkTemplate } from '../templates/DarkTemplate';

export const ProfileView: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [pageData, setPageData] = useState<PageData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (slug) {
            const data = api.getPageBySlug(slug);
            if (data) {
                // Increment view count on load
                api.incrementViews(slug);
                // Fetch the updated data to reflect new view count if needed, though for the viewer the content matters most
                setPageData(api.getPageBySlug(slug));
            }
            setLoading(false);
        }
    }, [slug]);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!pageData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
                <h1 className="text-4xl font-bold text-gray-800">404</h1>
                <p className="text-gray-600">Profile not found for /{slug}</p>
            </div>
        );
    }

    const { content } = pageData;

    if (content.layout === 'dark') {
        return <DarkTemplate content={content} />;
    }

    return <DefaultTemplate content={content} />;
};

export default ProfileView;
