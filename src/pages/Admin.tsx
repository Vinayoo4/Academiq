import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { api, PageData } from '../services/api';
import { Button, Card, CardBody, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@heroui/react';

export const Admin: React.FC = () => {
    const history = useHistory();
    const [pages, setPages] = useState<PageData[]>([]);

    const loadPages = () => {
        setPages(api.getAllPages());
    };

    useEffect(() => {
        // Simple admin guard simulation
        const isAdmin = localStorage.getItem('blink_is_admin') !== 'false';
        if (!isAdmin) {
            history.push('/');
            return;
        }
        loadPages();
    }, [history]);

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this page?')) {
            api.deletePage(id);
            loadPages();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm">
                    <div>
                        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                        <p className="text-sm text-gray-500">Manage all published Blink Pages</p>
                    </div>
                    <Button variant="flat" onPress={() => history.push('/')}>Back to Editor</Button>
                </div>

                <Card>
                    <CardBody>
                        <Table aria-label="Pages Table">
                            <TableHeader>
                                <TableColumn>NAME</TableColumn>
                                <TableColumn>SLUG</TableColumn>
                                <TableColumn>TEMPLATE</TableColumn>
                                <TableColumn>VIEWS</TableColumn>
                                <TableColumn>LAST UPDATED</TableColumn>
                                <TableColumn>ACTIONS</TableColumn>
                            </TableHeader>
                            <TableBody>
                                {pages.map(page => (
                                    <TableRow key={page.id}>
                                        <TableCell className="font-medium">{page.content.name}</TableCell>
                                        <TableCell>
                                            <a href={`/${page.slug}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                                /{page.slug}
                                            </a>
                                        </TableCell>
                                        <TableCell className="capitalize">{page.content.layout}</TableCell>
                                        <TableCell>{page.views}</TableCell>
                                        <TableCell>
                                            {page.updatedAt ? new Date(page.updatedAt).toLocaleDateString() : 'Unknown'}
                                        </TableCell>
                                        <TableCell>
                                            <Button color="danger" variant="light" size="sm" onPress={() => handleDelete(page.id)}>
                                                Delete
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};
