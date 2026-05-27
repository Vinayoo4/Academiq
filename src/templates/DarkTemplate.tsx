import React from 'react';
import { PageContent } from '../services/api';
import { Card, CardBody, CardHeader, Divider } from '@heroui/react';

interface Props {
  content: PageContent;
}

export const DarkTemplate: React.FC<Props> = ({ content }) => {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-mono p-8 flex justify-center">
      <div className="max-w-2xl w-full space-y-8">

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            {content.name}
          </h1>
        </div>

        {/* Bio */}
        {content.visibleSections.bio && content.bio && (
          <Card className="bg-neutral-800 text-neutral-300 border-none shadow-lg">
            <CardBody>
              <p className="text-lg leading-relaxed">{content.bio}</p>
            </CardBody>
          </Card>
        )}

        {/* Services */}
        {content.visibleSections.services && content.services.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold border-b border-neutral-700 pb-2 text-purple-400">Services</h2>
            <div className="grid gap-4">
              {content.services.map((service) => (
                <Card key={service.id} className="bg-neutral-800 border border-neutral-700">
                  <CardHeader className="flex justify-between items-center py-2 px-4">
                     <h3 className="text-xl font-medium text-pink-400">{service.title}</h3>
                     {service.price && <span className="text-neutral-400 font-semibold">{service.price}</span>}
                  </CardHeader>
                  <Divider className="bg-neutral-700"/>
                  <CardBody>
                    <p className="text-neutral-300">{service.description}</p>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {content.visibleSections.links && content.links.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold border-b border-neutral-700 pb-2 text-purple-400">Links</h2>
            <div className="flex flex-col gap-3">
              {content.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 text-center bg-neutral-800 border border-neutral-700 rounded-xl hover:border-pink-500 hover:bg-neutral-700 transition-all text-neutral-100 font-medium"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Testimonials */}
        {content.visibleSections.testimonials && content.testimonials.length > 0 && (
          <div className="space-y-4">
             <h2 className="text-2xl font-bold border-b border-neutral-700 pb-2 text-purple-400">Testimonials</h2>
             <div className="grid gap-4">
                {content.testimonials.map(t => (
                  <Card key={t.id} className="bg-neutral-800 border border-neutral-700">
                    <CardBody>
                      <span className="italic text-neutral-300">"{t.content}"</span>
                      <div className="mt-2 text-right font-semibold text-pink-400">- {t.author}</div>
                    </CardBody>
                  </Card>
                ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
};
