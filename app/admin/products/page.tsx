'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button, Input } from '@/components/ui/shared';
import { Plus, Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Modal from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';

interface Product {
    _id: string;
    name: string;
    price: number;
    stock: number;
    category: string;
    isActive: boolean;
    images: string[];
}

const truncate = (str: string, max = 40) =>
    str.length > max ? str.slice(0, max) + '…' : str;

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });
    const [deleteModal, setDeleteModal] = useState<{ open: boolean; id: string | null }>({ open: false, id: null });

    useEffect(() => {
        fetchProducts();
    }, [currentPage]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/admin/products?page=${currentPage}&limit=10`);
            if (res.ok) {
                const data = await res.json();
                setProducts(data.products);
                setPagination({
                    totalPages: data.totalPages,
                    total: data.total
                });
            }
        } catch (error) {
            console.error('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Products</h2>
                <Link href="/admin/products/new">
                    <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Product
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500   tracking-wider">Product</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500   tracking-wider">Category</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500   tracking-wider">Price</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500   tracking-wider">Stock</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500   tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500   tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">Loading...</td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">No products found</td>
                                </tr>
                            ) : (
                                products.map((product) => (
                                    <tr key={product._id}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 relative bg-gray-100 rounded">
                                                    {product.images?.[0] && (
                                                        <Image src={product.images[0]} alt={product.name} fill className="object-cover rounded" />
                                                    )}
                                                </div>
                                                <div className="ml-4 max-w-[220px]">
                                                    <div
                                                        className="text-sm font-medium text-gray-700 truncate"
                                                        title={product.name}
                                                    >
                                                        {truncate(product.name)}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">{product.category}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">৳{product.price}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">{product.stock}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${product.isActive ? 'bg-success-soft text-success' : 'bg-error-soft text-error'
                                                }`}>
                                                {product.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex items-center justify-end gap-2">
                                            <Link href={`/admin/products/${product._id}`}>
                                                <Button variant="ghost" size="icon" className="text-primary hover:text-primary-dark hover:bg-primary-light">
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                            </Link>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => setDeleteModal({ open: true, id: product._id })}
                                                className="text-error hover:text-error hover:bg-error-soft"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={pagination.totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>

            {/* Delete Confirm Modal */}
            <Modal
                isOpen={deleteModal.open}
                onClose={() => setDeleteModal({ open: false, id: null })}
                title="Delete Product"
                variant="confirm"
                message="Are you sure you want to delete this product? This action cannot be undone."
                actions={[
                    { label: 'Cancel', onClick: () => setDeleteModal({ open: false, id: null }), variant: 'ghost' },
                    {
                        label: 'Delete',
                        variant: 'danger',
                        onClick: async () => {
                            if (deleteModal.id) {
                                await fetch(`/api/admin/products/${deleteModal.id}`, { method: 'DELETE' });
                                fetchProducts();
                            }
                            setDeleteModal({ open: false, id: null });
                        },
                    },
                ]}
            />
        </div>
    );
}
