import React, { useState } from 'react';
import Products from '../components/products';
import SiteHeader from '../components/SiteHeader';
import Icon from '../components/Icon';

import '../styling/dashboard.css';

function Dashboard() {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('');

   return (
        <div>
            <SiteHeader />

            <main className="page">
                <div className="page-header">
                    <h1 className="page-title">Products</h1>

                    <div className="shop-toolbar">
                        <div className="shop-search">
                            <label htmlFor="search" className="visually-hidden">Search products</label>
                            <Icon name="search" className="shop-search-icon" />
                            <input
                                id="search"
                                type="search"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="field shop-search-input"
                            />
                        </div>

                        <div className="shop-sort">
                            <label htmlFor="sort" className="shop-sort-label">Sort by</label>
                            <div className="select-wrap">
                                <select
                                    id="sort"
                                    className="field select-field"
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                >
                                    <option value="">Default</option>
                                    <option value="price-asc">Price: low to high</option>
                                    <option value="price-desc">Price: high to low</option>
                                    <option value="name-asc">Name: A to Z</option>
                                    <option value="name-desc">Name: Z to A</option>
                                </select>
                                <Icon name="chevronDown" className="select-icon" />
                            </div>
                        </div>
                    </div>
                </div>

                <Products search={searchTerm} sort={sortOption} onClearSearch={() => setSearchTerm('')} />
            </main>
        </div>
    );
}

export default Dashboard;
