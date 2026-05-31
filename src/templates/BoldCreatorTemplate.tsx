import React from 'react';
import { PageContent } from '../services/api';

export const BoldCreatorTemplate: React.FC<{ content: PageContent }> = ({ content }) => {
    const { name, bio, services, links, testimonials, visibleSections } = content;

    return (
        <div className="min-h-screen bg-yellow-400 text-black font-sans selection:bg-black selection:text-yellow-400">
            <div className="max-w-4xl mx-auto p-8 md:p-16 space-y-16">

                {/* Header / Bio */}
                {visibleSections.bio && (
                    <header className="space-y-6">
                        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">{name}</h1>
                        <p className="text-2xl md:text-3xl font-medium max-w-2xl">{bio}</p>
                    </header>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Left Column */}
                    <div className="space-y-16">
                        {/* Links */}
                        {visibleSections.links && links.length > 0 && (
                            <section className="space-y-6">
                                <h2 className="text-4xl font-black uppercase tracking-tight border-b-4 border-black pb-2">Links</h2>
                                <div className="flex flex-col gap-4">
                                    {links.map(link => (
                                        <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"
                                           className="block p-4 border-4 border-black bg-white text-black font-bold text-xl hover:bg-black hover:text-white transition-colors">
                                            {link.title} →
                                        </a>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Testimonials */}
                        {visibleSections.testimonials && testimonials.length > 0 && (
                            <section className="space-y-6">
                                <h2 className="text-4xl font-black uppercase tracking-tight border-b-4 border-black pb-2">Hype</h2>
                                <div className="space-y-6">
                                    {testimonials.map(test => (
                                        <div key={test.id} className="p-6 bg-black text-white">
                                            <p className="text-xl font-medium mb-4">"{test.content}"</p>
                                            <p className="text-yellow-400 font-bold uppercase tracking-widest text-sm">— {test.author}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column */}
                    <div>
                        {/* Services */}
                        {visibleSections.services && services.length > 0 && (
                            <section className="space-y-6">
                                <h2 className="text-4xl font-black uppercase tracking-tight border-b-4 border-black pb-2">Services</h2>
                                <div className="space-y-8">
                                    {services.map(service => (
                                        <div key={service.id} className="space-y-2">
                                            <div className="flex justify-between items-baseline border-b-2 border-black/20 pb-2">
                                                <h3 className="text-2xl font-bold">{service.title}</h3>
                                                {service.price && <span className="text-xl font-black">{service.price}</span>}
                                            </div>
                                            <p className="text-lg font-medium opacity-80">{service.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};
