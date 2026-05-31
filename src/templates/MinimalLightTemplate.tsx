import React from 'react';
import { PageContent } from '../services/api';

export const MinimalLightTemplate: React.FC<{ content: PageContent }> = ({ content }) => {
    const { name, bio, services, links, testimonials, visibleSections } = content;

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans p-8 md:p-16">
            <div className="max-w-2xl mx-auto space-y-12">

                {/* Header / Bio */}
                {visibleSections.bio && (
                    <header className="space-y-4 text-center">
                        <h1 className="text-4xl font-light tracking-tight">{name}</h1>
                        <p className="text-lg text-gray-500 leading-relaxed max-w-lg mx-auto">{bio}</p>
                    </header>
                )}

                <hr className="border-gray-100" />

                {/* Links */}
                {visibleSections.links && links.length > 0 && (
                    <section className="space-y-4">
                        <div className="flex flex-wrap justify-center gap-4">
                            {links.map(link => (
                                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"
                                   className="text-sm font-medium text-gray-600 hover:text-black transition-colors underline underline-offset-4">
                                    {link.title}
                                </a>
                            ))}
                        </div>
                    </section>
                )}

                {/* Services */}
                {visibleSections.services && services.length > 0 && (
                    <section className="space-y-8">
                        <h2 className="text-xs uppercase tracking-widest text-gray-400 text-center">Services</h2>
                        <div className="space-y-6">
                            {services.map(service => (
                                <div key={service.id} className="text-center space-y-2">
                                    <h3 className="text-xl">{service.title}</h3>
                                    <p className="text-gray-500 text-sm">{service.description}</p>
                                    {service.price && <span className="text-sm font-mono text-gray-400">{service.price}</span>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Testimonials */}
                {visibleSections.testimonials && testimonials.length > 0 && (
                    <section className="space-y-8 bg-gray-50 p-8 rounded-2xl">
                        <h2 className="text-xs uppercase tracking-widest text-gray-400 text-center">Testimonials</h2>
                        <div className="space-y-8">
                            {testimonials.map(test => (
                                <blockquote key={test.id} className="text-center space-y-4">
                                    <p className="text-gray-700 italic">"{test.content}"</p>
                                    <footer className="text-sm font-medium text-gray-900">— {test.author}</footer>
                                </blockquote>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};
