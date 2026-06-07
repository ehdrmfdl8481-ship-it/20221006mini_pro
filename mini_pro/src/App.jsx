import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './index.css';
import { ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import CryptoList from './components/CryptoList';
import Modal from './components/Modal';
import CoinChart from './components/CoinChart';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [currency, setCurrency] = useState('krw');
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('market_cap');
  const [tab, setTab] = useState('all');
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('crypto_favorites')) || []);

  useEffect(() => {
    const fetchCoins = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1&sparkline=true&locale=ko`);
        const data = await res.json();
        setCoins(data);
      } catch (err) { console.error("데이터 로드 실패:", err); }
      setLoading(false);
    };
    fetchCoins();
  }, [currency]);

  useEffect(() => localStorage.setItem('crypto_favorites', JSON.stringify(favorites)), [favorites]);

  const toggleFavorite = useCallback((id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);

  const processedCoins = useMemo(() => {
    return coins
      .filter(c => (tab === 'all' || favorites.includes(c.id)) &&
        (c.name.toLowerCase().includes(search.toLowerCase()) || c.symbol.toLowerCase().includes(search.toLowerCase())))
      .sort((a, b) => sortBy === 'market_cap' ? b.market_cap - a.market_cap : b.price_change_percentage_24h - a.price_change_percentage_24h);
  }, [coins, search, tab, sortBy, favorites]);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <div className={`App ${isDark ? 'dark' : 'light'}`}>
        <Header loading={loading} />
        <main className="main-content" style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
          <ControlPanel search={search} setSearch={setSearch} sortBy={sortBy} setSortBy={setSortBy} tab={tab} setTab={setTab} currency={currency} setCurrency={setCurrency} />
          <CryptoList 
            coins={processedCoins} 
            favorites={favorites} 
            toggleFavorite={toggleFavorite} 
            currency={currency} 
            onRowClick={(coin) => {
              setSelectedCoin(coin);
              setIsModalOpen(true);
            }} 
          />
        </main>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          {selectedCoin && <CoinChart coin={selectedCoin} />}
        </Modal>
      </div>
    </ThemeContext.Provider>
  );
}