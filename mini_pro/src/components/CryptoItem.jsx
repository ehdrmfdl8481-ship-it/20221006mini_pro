import React from 'react';

const CryptoItem = ({ coin, isFavorite, toggleFavorite, onRowClick }) => {
  const priceChange = coin.price_change_percentage_24h;
  const isPositive = priceChange >= 0;

  return (
    <div className="crypto-item" onClick={() => onRowClick(coin)}>
      <div className="coin-info">
        <span className="coin-rank">{coin.market_cap_rank}</span>
        <img src={coin.image} alt={coin.name} className="coin-icon" />
        <div className="coin-name"><strong>{coin.name}</strong><span className="coin-symbol">{coin.symbol.toUpperCase()}</span></div>
      </div>
      <div className="coin-price">${coin.current_price?.toLocaleString() || 0}</div>
      <div className={`coin-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? '+' : ''}{priceChange?.toFixed(2) || 0}%
      </div>
      <div className="coin-market-cap">${coin.market_cap?.toLocaleString() || 0}</div>
      <button className={`fav-btn ${isFavorite ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); toggleFavorite(coin.id); }}>
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
};
export default CryptoItem;