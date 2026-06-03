// src/components/TopNFTs.jsx
import React, { useState, useRef } from 'react';
import { router } from '@inertiajs/react';
import '../../../css/NFT/nft.css';

const TopNFTs = ({ nftsData = [] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    // то что видно их 5 поэтому минусуем
    const itemsPerView = 5;
    const containerRef = useRef(null);
    //   сумма нажим items
    const totalItems = nftsData.length;
    // вот тут получем сколько можем нажимать 
    const maxIndex = Math.max(0, totalItems - itemsPerView); // Максимальный индекс
    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < maxIndex) {
            setCurrentIndex(currentIndex + 1);
            console.log(1);

        }
        else {

            setCurrentIndex(0);
        }
    };
    const translateX = -currentIndex * (363);

    if (nftsData.length === 0) {
        return (
            <section className="top_nfts">
                <div className="container" style={{ color: 'white', fontSize: 24 }}>Пока нечего нету</div>
            </section>
        );
    }

    return (
        <section className="top_nfts">
            <div className="container">
                <div className="top_nfts_header">
                    <h2>
                        Популярные <span>NFT</span>
                    </h2>
                    <div className="top_nfts_controls">
                        <button
                            aria-label="Предыдущая"
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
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
                                    fill="#848A9C"
                                />
                            </svg>
                        </button>
                        <button
                            aria-label="Следующая"
                            onClick={handleNext}
                            disabled={currentIndex >= maxIndex + 1}
                        >
                            <svg
                                width="23"
                                height="16"
                                viewBox="0 0 23 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M22.7071 8.70711C23.0976 8.31658 23.0976 7.68342 22.7071 7.29289L16.3431 0.928932C15.9526 0.538408 15.3195 0.538408 14.9289 0.928932C14.5384 1.31946 14.5384 1.95262 14.9289 2.34315L20.5858 8L14.9289 13.6569C14.5384 14.0474 14.5384 14.6805 14.9289 15.0711C15.3195 15.4616 15.9526 15.4616 16.3431 15.0711L22.7071 8.70711ZM0 8V9H22V8V7H0V8Z"
                                    fill="#848A9C"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="top_nfts_block">
                    <div
                        className="top_nfts_container"
                        ref={containerRef}
                        style={{ transform: `translateX(${translateX}px)` }}
                    >
                        {nftsData.map((nft) => (
                            <div key={nft.id} className="top_nft_item" onClick={() => router.visit(`/nft/${nft.id}`)}>
                                <img
                                    src={nft.image ?? '/img/nft/default.jpg'}
                                    alt={`NFT: ${nft.title}`}
                                    className="top_nft_image"
                                />
                                <div className="top_nft_meta">
                                    <p className="top_nft_collection">

                                        Владелец: <span style={{ color: "white" }} title={nft.user?.name}>{nft.user?.name}</span>
                                        <img src="/img/profiles/check.png" alt="check" />
                                    </p>
                                    <h3 className="top_nft_title">{nft.title}</h3>
                                    <div className="top_nft_details">
                                        <div className="top_nft_owner">
                                            <p>Категория:
                                            </p>
                                            <span>{nft.category?.name}</span>
                                        </div>
                                        <div className="top_nft_price">
                                            <p>Цена</p>
                                            <p>{nft.price}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TopNFTs;

