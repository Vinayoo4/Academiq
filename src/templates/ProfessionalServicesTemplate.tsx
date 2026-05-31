import React from 'react';
import { PageContent } from '../services/api';

export const ProfessionalServicesTemplate: React.FC<{ content: PageContent }> = ({ content }) => {
    const { name, bio, services, links, testimonials, visibleSections } = content;

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-serif">
            {/* Header */}
            {visibleSections.bio && (
                <header className="bg-slate-900 text-white py-16 px-8 text-center">
                    <div className="max-w-3xl mx-auto space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{name}</h1>
                        <div className="w-16 h-1 bg-blue-500 mx-auto"></div>
                        <p className="text-xl text-slate-300 leading-relaxed font-sans">{bio}</p>
                    </div>
                </header>
            )}

            <div className="max-w-5xl mx-auto p-8 py-16 space-y-16">

                {/* Services */}
                {visibleSections.services && services.length > 0 && (
                    <section className="space-y-8">
                        <div className="text-center space-y-4">
                            <h2 className="text-3xl font-bold text-slate-800">Our Services</h2>
                            <p className="text-slate-500 font-sans">Comprehensive solutions tailored to your needs.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map(service => (
                                <div key={service.id} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                    <p className="text-slate-600 mb-4 font-sans text-sm leading-relaxed">{service.description}</p>
                                    {service.price && <div className="text-blue-600 font-semibold font-sans">{service.price}</div>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Testimonials */}
                {visibleSections.testimonials && testimonials.length > 0 && (
                    <section className="space-y-8 bg-blue-50 p-8 md:p-12 rounded-2xl">
                        <h2 className="text-3xl font-bold text-slate-800 text-center">Client Success</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {testimonials.map(test => (
                                <div key={test.id} className="bg-white p-6 rounded-lg shadow-sm">
                                    <p className="text-slate-700 italic mb-4 font-sans">"{test.content}"</p>
                                    <p className="text-sm font-bold text-slate-900">— {test.author}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Links */}
                {visibleSections.links && links.length > 0 && (
                    <section className="text-center space-y-8 pb-16">
                        <h2 className="text-3xl font-bold text-slate-800">Connect</h2>
                        <div className="flex flex-wrap justify-center gap-4 font-sans">
                            {links.map(link => (
                                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"
                                   className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition-colors">
                                    {link.title}
                                </a>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};
