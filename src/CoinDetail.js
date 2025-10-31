import React from 'react'
import './CoinDetail.css'

const CoinDetail = ({ coin, onClose }) => {
    const formatNumber = (num) => {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T'
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B'
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M'
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K'
        return num?.toLocaleString()
    }

    return (
        <div className="coin-detail-overlay" onClick={onClose}>
            <div className="coin-detail-card" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>×</button>
                
                <div className="coin-header">
                    <img src={coin.image} alt={coin.name} className="coin-detail-image" />
                    <div>
                        <h2 className="coin-detail-name">{coin.name}</h2>
                        <p className="coin-detail-symbol">{coin.symbol?.toUpperCase()}</p>
                    </div>
                </div>

                <div className="coin-stats">
                    <div className="stat-item">
                        <span className="stat-label">Current Price</span>
                        <span className="stat-value">₹{coin.current_price?.toFixed(2)}</span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">24h Change</span>
                        <span className={`stat-value ${coin.price_change_percentage_24h < 0 ? 'red' : 'green'}`}>
                            {coin.price_change_percentage_24h > 0 ? '+' : ''}{coin.price_change_percentage_24h?.toFixed(2)}%
                        </span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">Market Cap</span>
                        <span className="stat-value">₹{formatNumber(coin.market_cap)}</span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">24h Volume</span>
                        <span className="stat-value">₹{formatNumber(coin.total_volume)}</span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">Market Cap Rank</span>
                        <span className="stat-value">#{coin.market_cap_rank}</span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">24h High</span>
                        <span className="stat-value">₹{coin.high_24h?.toFixed(2)}</span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">24h Low</span>
                        <span className="stat-value">₹{coin.low_24h?.toFixed(2)}</span>
                    </div>
                    
                    <div className="stat-item">
                        <span className="stat-label">Circulating Supply</span>
                        <span className="stat-value">{formatNumber(coin.circulating_supply)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CoinDetail