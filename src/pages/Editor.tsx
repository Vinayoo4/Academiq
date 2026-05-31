import React, { useState, useEffect } from 'react';
import { api, PageContent, SectionType, Service, Link, Testimonial } from '../services/api';
import { Button, Input, Textarea, Card, CardBody, Switch, Divider } from '@heroui/react';
import { useHistory } from 'react-router-dom';

export const Editor: React.FC = () => {
  const history = useHistory();
  const [content, setContent] = useState<PageContent | null>(null);
  const [saveStatus, setSaveStatus] = useState<string>('');

  useEffect(() => {
    // Load current draft
    const draft = api.getDraft();
    if (draft) {
      // Simulate draft restore prompt
      if (window.confirm("A local draft was found. Do you want to restore it?")) {
        setContent(draft);
      } else {
        setContent({
          name: '', bio: '', services: [], links: [], testimonials: [],
          visibleSections: { bio: true, services: true, links: true, testimonials: true }, layout: 'default'
        });
      }
    } else {
        setContent({
          name: '', bio: '', services: [], links: [], testimonials: [],
          visibleSections: { bio: true, services: true, links: true, testimonials: true }, layout: 'default'
        });
    }
  }, []);

  const [slug, setSlug] = useState<string>('');
  const [slugError, setSlugError] = useState<string>('');
  const [showPreview, setShowPreview] = useState(false);
  const [views, setViews] = useState(0);

  useEffect(() => {
    setSlug(api.getDraftSlug());
    setViews(api.getDraftViews());
  }, []);

  useEffect(() => {
      const handler = setTimeout(() => {
          if (content) {
              api.saveDraft(content, slug);
              setSaveStatus('Draft auto-saved');
              setTimeout(() => setSaveStatus(''), 2000);
          }
      }, 800);

      return () => {
          clearTimeout(handler);
      };
  }, [content, slug]);

  const handleSave = () => {
    if (content) {
      if (slug && !api.isSlugAvailable(slug, 'demo-1')) {
          setSlugError('Slug is already taken.');
          return;
      }
      setSlugError('');
      api.saveDraft(content, slug);
      setSaveStatus('Published!');
      setTimeout(() => setSaveStatus(''), 2000);
    }
  };

  const copyLink = () => {
      const url = `${window.location.origin}/${slug}`;
      navigator.clipboard.writeText(url);
      setSaveStatus('Link copied!');
      setTimeout(() => setSaveStatus(''), 2000);
  };

  if (!content) return <div className="p-8">Loading Editor...</div>;

  const updateService = (index: number, field: keyof Service, value: string) => {
      const newServices = [...content.services];
      newServices[index] = { ...newServices[index], [field]: value };
      setContent({ ...content, services: newServices });
  };

  const updateLink = (index: number, field: keyof Link, value: string) => {
      const newLinks = [...content.links];
      newLinks[index] = { ...newLinks[index], [field]: value };
      setContent({ ...content, links: newLinks });
  };

  const updateTestimonial = (index: number, field: keyof Testimonial, value: string) => {
      const newTestimonials = [...content.testimonials];
      newTestimonials[index] = { ...newTestimonials[index], [field]: value };
      setContent({ ...content, testimonials: newTestimonials });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Editor Form */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm sticky top-4 z-10">
            <div>
              <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold">Profile Editor</h1>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1">
                      👁 {views} views
                  </span>
              </div>
              <p className="text-sm text-gray-500">Works offline. Drafts saved locally.</p>
            </div>
            <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-green-600">{saveStatus}</span>
                <Button color="primary" onPress={handleSave}>Publish</Button>
                <Button variant="flat" onPress={() => setShowPreview(!showPreview)}>{showPreview ? 'Close Preview' : 'Preview'}</Button>
            </div>
          </div>

          <Card>
            <CardBody className="space-y-4">
              <h2 className="text-xl font-semibold">Publish Settings</h2>
              <div className="flex gap-4 items-start">
                  <Input
                    label="Public URL Slug"
                    value={slug}
                    onChange={e => setSlug(e.target.value)}
                    isInvalid={!!slugError}
                    errorMessage={slugError}
                    className="flex-1"
                  />
                  <Button onPress={copyLink} disabled={!slug} variant="flat">Copy Link</Button>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-4">
              <h2 className="text-xl font-semibold">Basic Info</h2>
              <Input
                label="Name"
                value={content.name}
                onChange={e => setContent({ ...content, name: e.target.value })}
              />
              <Textarea
                label="Bio"
                value={content.bio}
                onChange={e => setContent({ ...content, bio: e.target.value })}
              />
            </CardBody>
          </Card>

          {/* Services Form */}
          <Card>
             <CardBody className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">Services</h2>
                    <Button size="sm" onPress={() => setContent({
                        ...content,
                        services: [...content.services, { id: Date.now().toString(), title: '', description: '', price: '' }]
                    })}>Add Service</Button>
                </div>
                {content.services.map((service, idx) => (
                    <div key={service.id} className="p-4 border rounded-lg space-y-3 bg-gray-50">
                        <div className="flex gap-4">
                            <Input label="Title" value={service.title} onChange={e => updateService(idx, 'title', e.target.value)} className="flex-1" />
                            <Input label="Price (Optional)" value={service.price || ''} onChange={e => updateService(idx, 'price', e.target.value)} className="w-1/3" />
                        </div>
                        <Textarea label="Description" value={service.description} onChange={e => updateService(idx, 'description', e.target.value)} />
                        <Button color="danger" variant="light" size="sm" onPress={() => {
                            const s = [...content.services];
                            s.splice(idx, 1);
                            setContent({...content, services: s});
                        }}>Remove</Button>
                    </div>
                ))}
             </CardBody>
          </Card>

          {/* Links Form */}
          <Card>
             <CardBody className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">Links</h2>
                    <Button size="sm" onPress={() => setContent({
                        ...content,
                        links: [...content.links, { id: Date.now().toString(), title: '', url: '' }]
                    })}>Add Link</Button>
                </div>
                {content.links.map((link, idx) => (
                    <div key={link.id} className="flex gap-4 items-center">
                        <Input label="Title" value={link.title} onChange={e => updateLink(idx, 'title', e.target.value)} className="flex-1" />
                        <Input label="URL" value={link.url} onChange={e => updateLink(idx, 'url', e.target.value)} className="flex-1" />
                        <Button color="danger" isIconOnly variant="light" onPress={() => {
                            const l = [...content.links];
                            l.splice(idx, 1);
                            setContent({...content, links: l});
                        }}>X</Button>
                    </div>
                ))}
             </CardBody>
          </Card>

          {/* Testimonials Form */}
          <Card>
             <CardBody className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold">Testimonials</h2>
                    <Button size="sm" onPress={() => setContent({
                        ...content,
                        testimonials: [...content.testimonials, { id: Date.now().toString(), author: '', content: '' }]
                    })}>Add Testimonial</Button>
                </div>
                {content.testimonials.map((test, idx) => (
                    <div key={test.id} className="p-4 border rounded-lg space-y-3 bg-gray-50">
                        <Input label="Author" value={test.author} onChange={e => updateTestimonial(idx, 'author', e.target.value)} />
                        <Textarea label="Content" value={test.content} onChange={e => updateTestimonial(idx, 'content', e.target.value)} />
                        <Button color="danger" variant="light" size="sm" onPress={() => {
                            const t = [...content.testimonials];
                            t.splice(idx, 1);
                            setContent({...content, testimonials: t});
                        }}>Remove</Button>
                    </div>
                ))}
             </CardBody>
          </Card>

        </div>

        {/* Sidebar Settings and Preview */}
        <div className="space-y-6">
          {showPreview && (
              <Card className="mb-6 border-2 border-blue-400">
                  <CardBody className="p-0">
                      <div className="bg-blue-100 p-2 text-center text-sm font-semibold text-blue-800">Live Preview</div>
                      <div className="p-4 scale-75 origin-top h-[600px] overflow-y-auto border-t">
                          <iframe
                              src={`/${slug}?preview=true`}
                              className="w-full h-full border-0 pointer-events-none"
                              title="Live Preview"
                          />
                      </div>
                  </CardBody>
              </Card>
          )}

          <Card className="sticky top-4">
            <CardBody className="space-y-6">
              <div>
                  <h2 className="text-xl font-semibold mb-4">Settings</h2>
                  <h3 className="text-sm font-medium mb-2 text-gray-700">Template Layout</h3>
                  <div className="grid grid-cols-2 gap-2">
                      <button
                          className={`p-2 border rounded-md text-sm ${content.layout === 'default' ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}
                          onClick={() => setContent({...content, layout: 'default'})}
                      >Default Light</button>
                      <button
                          className={`p-2 border rounded-md text-sm ${content.layout === 'dark' ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}
                          onClick={() => setContent({...content, layout: 'dark'})}
                      >Dark Developer</button>
                      <button
                          className={`p-2 border rounded-md text-sm ${content.layout === 'minimal' ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}
                          onClick={() => setContent({...content, layout: 'minimal'})}
                      >Minimal Light</button>
                      <button
                          className={`p-2 border rounded-md text-sm ${content.layout === 'bold' ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}
                          onClick={() => setContent({...content, layout: 'bold'})}
                      >Bold Creator</button>
                      <button
                          className={`p-2 border rounded-md text-sm col-span-2 ${content.layout === 'professional' ? 'bg-blue-100 border-blue-500' : 'bg-white'}`}
                          onClick={() => setContent({...content, layout: 'professional'})}
                      >Professional Services</button>
                  </div>
              </div>

              <Divider />

              <div>
                  <h3 className="text-sm font-medium mb-4 text-gray-700">Visible Sections</h3>
                  <div className="space-y-4">
                      {(['bio', 'services', 'links', 'testimonials'] as SectionType[]).map(section => (
                          <div key={section} className="flex justify-between items-center">
                              <span className="capitalize text-gray-800">{section}</span>
                              <Switch
                                  isSelected={content.visibleSections[section]}
                                  onValueChange={val => setContent({
                                      ...content,
                                      visibleSections: {
                                          ...content.visibleSections,
                                          [section]: val
                                      }
                                  })}
                              />
                          </div>
                      ))}
                  </div>
              </div>
            </CardBody>
          </Card>
        </div>

      </div>
    </div>
  );
};

export default Editor;
