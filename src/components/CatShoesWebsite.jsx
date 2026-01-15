'use client'
import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { HomePage } from './HomePage';
import { ProductsPage } from './ProductsPage';
import { ContactPage } from './ContactPage';
import { Footer } from './Footer';

export default function CatsShoesWebsite() {
    const [currentPage, setCurrentPage] = useState('home');

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

            {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
            {currentPage === 'products' && <ProductsPage />}
            {currentPage === 'contact' && <ContactPage />}

            <Footer />
        </div>
    );
}