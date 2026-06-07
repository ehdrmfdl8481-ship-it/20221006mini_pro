import React from 'react';
export default function ControlPanel({ search, setSearch, sortBy, setSortBy, tab, setTab, currency, setCurrency }) {
  return (
    <div className="control-panel">
      <input type="text" placeholder="검색..." value={search} onChange={e => setSearch(e.target.value)} className="search-input" />
      <select value={currency} onChange={e => setCurrency(e.target.value)} className="sort-select">
        <option value="krw">KRW (₩)</option><option value="usd">USD ($)</option>
      </select>
      <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
        <option value="market_cap">시가총액순</option><option value="price_change">등락률순</option>
      </select>
      <div className="tabs">
        <button className={tab === 'all' ? 'active' : ''} onClick={() => setTab('all')}>전체</button>
        <button className={tab === 'favorites' ? 'active' : ''} onClick={() => setTab('favorites')}>관심</button>
      </div>
    </div>
  );
}