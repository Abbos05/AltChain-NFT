// src/components/HowSellNFT.jsx
import React from 'react';
import '../../../css/NFT/how_sell_nft.css'; 


const HowSellNFT = () => {
  return (
    <section className="how_sell_nft" id="howsell">
      <div className="container">
        <h2 className="how_sell_nft_title">
          Создавайте и продавайте <span>свои NFT</span>
        </h2>
        <div className="how_sell_nft_block">
          <div className="how_sell_nft_item">
            <p className="how_sell_nft_number">
              0<span>1</span>
            </p>
            <p className="how_sell_nft_name">Настройте свой кошелек</p>
            <p className="how_sell_nft_description">
              После настройки кошелька подключите его к своим банковским картам и
              пополните свой кошелек
            </p>
            <img src="/img/howSell/wallet.png" alt="howSellWallet" />
          </div>
          <p className="how_sell_nft_line">➔</p>
          <div className="how_sell_nft_item">
            <p className="how_sell_nft_number">
              0<span>2</span>
            </p>
            <p className="how_sell_nft_name">Добавьте свои NFT</p>
            <p className="how_sell_nft_description">
              Нажмите «Мои коллекции» и настройте свою коллекцию. Опишите:
              описание, изображения профиля и баннера.
            </p>
            <img src="/img/howSell/nft.png" alt="howSellNft" />
          </div>
          <p className="how_sell_nft_line">➔</p>
          <div className="how_sell_nft_item">
            <p className="how_sell_nft_number">
              0<span>3</span>
            </p>
            <p className="how_sell_nft_name">Выставьте их на продажу</p>
            <p className="how_sell_nft_description">
              В профиле вы сами выбираете, как продавать свои NFT, а мы поможем
              вам их продать!
            </p>
            <img src="/img/howSell/list.png" alt="howSellList" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowSellNFT;

