import React from 'react';
import CryptoItem from './CryptoItem';

export default function CryptoList({ coins, favorites, toggleFavorite, onRowClick, currency }) {
  if (!coins.length) return <div className="no-data">조회된 코인이 없습니다.</div>;
  return (
    <div className="crypto-list">
      <div className="list-header">
        <div>코인 정보</div><div>현재가</div><div>24h 변동</div><div>시가총액</div><div>관심</div>
      </div>
      {coins.map(coin => (
        <CryptoItem key={coin.id} coin={coin} isFavorite={favorites.includes(coin.id)} toggleFavorite={toggleFavorite} onRowClick={onRowClick} currency={currency} />
      ))}
    </div>
  );
}