import React from 'react';
import { PageContent } from '../services/api';
import { Card, CardBody, CardHeader, Divider } from '@heroui/react';

interface Props {
  content: PageContent;
}

export const DefaultTemplate: React.FC<Props> = ({ content }) => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-8 flex justify-center">
      <div className="max-w-2xl w-full space-y-8">

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">{content.name}</h1>
        </div>

        {/* Bio */}
        {content.visibleSections.bio && content.bio && (
          <Card>
            <CardBody>
              <p className="text-lg text-gray-700 leading-relaxed">{content.bio}</p>
            </CardBody>
          </Card>
        )}

        {/* Services */}
        {content.visibleSections.services && content.services.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b pb-2">Services</h2>
            <div className="grid gap-4">
              {content.services.map((service) => (
                <Card key={service.id}>
                  <CardHeader className="flex justify-between items-center bg-gray-100 rounded-t-xl py-2 px-4">
                     <h3 className="text-xl font-medium">{service.title}</h3>
                     {service.price && <span className="text-gray-600 font-semibold">{service.price}</span>}
                  </CardHeader>
                  <Divider/>
                  <CardBody>
                    <p className="text-gray-600">{service.description}</p>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {content.visibleSections.links && content.links.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold border-b pb-2">Links</h2>
            <div className="flex flex-col gap-3">
              {content.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 text-center bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors text-blue-600 font-medium shadow-sm"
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
             <h2 className="text-2xl font-semibold border-b pb-2">Testimonials</h2>
             <div className="grid gap-4">
                {content.testimonials.map(t => (
                  <Card key={t.id} className="bg-white italic shadow-sm">
                    <CardBody>
                      "{t.content}"
                      <div className="mt-2 text-right font-semibold text-gray-800">- {t.author}</div>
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
