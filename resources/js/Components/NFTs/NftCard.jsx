// src/components/NFTCard.jsx
import React from 'react';
import { router } from '@inertiajs/react';
import '../../../css/NFT/nft.css';

const NFTCard = ({ nft }) => {
    if (!nft) return null;

    return (
        <div
            className={`nft_item ${nft.status === 'moderation' ? 'NFT-status--moderation' :
                nft.status === 'rejection' ? 'NFT-status--rejection' :
                    nft.status === 'sold' ? 'NFT-status--sold' :
                        nft.status === 'relevant' ? 'NFT-status--relevant' : ''
                }`}
            onClick={() => router.visit(`/nft/${nft.id}`)}
        >
            <img
                src={nft.image ?? '/img/nft/default.jpg'}
                alt={`NFT: ${nft.title || 'Без названия'}`}
                className="nft_image"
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
    );
};

export default NFTCard;