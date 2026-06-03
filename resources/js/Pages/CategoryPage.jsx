// src/Pages/Category/CategoryPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Head, usePage, router, Link } from '@inertiajs/react'; // ← добавь router сюда
import MainLayout from '@/Layouts/MainLayout';
import '../../css/NFT/CategoryPage.css';
import NFTCard from '@/Components/NFTs/NftCard';

export default function CategoryPage({ auth, search }) {
    // Достаём props от Laravel
    const { category, nfts, filters } = usePage().props;

    // Локальные состояния
    const [sort, setSort] = useState(filters.sort || 'new');
    const [priceFrom, setPriceFrom] = useState(filters.price_from || '');
    const [priceTo, setPriceTo] = useState(filters.price_to || '');

    const timeoutRef = useRef(null);

    // Обновление URL при изменении фильтров
    const applyFilters = () => {
        router.get(
            route('category.show', category.id),
            {
                search: filters.search, // сохраняем текущий поиск
                sort,
                price_from: priceFrom || undefined,
                price_to: priceTo || undefined,
            },
            {
                preserveState: true,
                replace: true,
                preserveScroll: true,
            }
        );
    };

    useEffect(() => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(applyFilters, 600);

        return () => clearTimeout(timeoutRef.current);
    }, [sort, priceFrom, priceTo]);
    return (
        <MainLayout auth={auth}>
            <Head title={`Категория: ${category.name}`} />

            {/* Hero banner */}
            <div className="NFTFon">
                <img src={category.imgFon ?? '/img/profiles/default-avatar.png'} alt={category.name} />
            </div>

            <div className="container">
                <section className="NFT NFTPage">
                    <div className="NFT_block">
                        <div className="NFT_item">
                            <img width={120} height={120} className="profiles_avatar" src={category.img || '/img/profiles/default-avatar.png'} alt={category.name} />
                            <div className="NFT_item_btn">
                                <button
                                    onClick={() => {
                                        router.visit('/', {
                                            preserveState: true,
                                            preserveScroll: false,
                                            onSuccess: () => {
                                                setTimeout(() => {
                                                    document.getElementById('category-block')?.scrollIntoView({ behavior: 'smooth' });
                                                }, 50);
                                            },
                                        });
                                    }}
                                >
                                    <svg
                                        width="23"
                                        height="16"
                                        viewBox="0 0 23 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M0.292892 8.70711C-0.0976315 8.31658 -0.0976315 7.68342 0.292892 7.29289L6.65685 0.928932C7.04738 0.538408 7.68054 0.538408 8.07107 0.928932C8.46159 1.31946 8.46159 1.95262 8.07107 2.34315L2.41421 8L8.07107 13.6569C8.46159 14.0474 8.46159 14.6805 8.07107 15.0711C7.68054 15.4616 7.04738 15.4616 6.65685 15.0711L0.292892 8.70711ZM23 8V9H1V8V7H23V8Z"
                                            fill="white"
                                        />
                                    </svg>
                                </button>
                                <button onClick={(e) => {
                                    e.stopPropagation();
                                    navigator.clipboard.writeText(window.location.href);
                                    alert('Ссылка скопирована!');
                                }}>
                                    <svg width="16" height="22" viewBox="0 0 16 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 4L10.58 5.42L8.99 3.83V15H7.01V3.83L5.42 5.42L4 4L8 0L12 4ZM16 9V20C16 21.1 15.1 22 14 22H2C0.89 22 0 21.1 0 20V9C0 7.89 0.89 7 2 7H5V9H2V20H14V9H11V7H14C15.1 7 16 7.89 16 9Z" fill="white" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <h1 className="NFT_name">{category.name}</h1>
                        <p className="NFT_description"> {category.description ?? (`NFT из категории ${category.name}`)}</p>
                    </div>
                </section>
            </div>

            {/* Фильтр и список NFT */}
            <section className="nfts">
                <div className="container">
                    <div className="filter_nfts_header">
                        <p className="NFT__filter__title">Фильтр</p>
                        {search && (
                            <div style={{ display: 'flex', gap: 15 }}>
                                <span>Результат по поиску: {search}</span>
                                <span>—</span>
                                <h1 onClick={() => router.visit(`/category/${category.id}`)} className="clear-search">Очистить поиск</h1>
                                <br />
                                <br />
                            </div>
                        )}
                        <div className="NFT__filter">
                            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                                <option value="new">Новинки</option>
                                <option value="cheap">Дешевле</option>
                                <option value="expensive">Дороже</option>
                            </select>

                            <div className="price-range-inputs">
                                <input
                                    type="number"
                                    placeholder="От"
                                    value={priceFrom}
                                    onChange={(e) => setPriceFrom(e.target.value)}
                                    min="0"
                                />

                                <input
                                    type="number"
                                    placeholder="До"
                                    value={priceTo}
                                    onChange={(e) => setPriceTo(e.target.value)}
                                    min="0"
                                />
                            </div>
                        </div>
                    </div>


                    {nfts.length > 0 ? (
                        <div className="nfts_block">
                            {
                                nfts.map(nft => <NFTCard key={nft.id} nft={nft} />)

                            } </div>
                    ) : (
                        <p className='nonesNFT'>Пока нет NFT по категории {category.name} </p>
                    )}

                </div>
            </section>
        </MainLayout>
    );
}