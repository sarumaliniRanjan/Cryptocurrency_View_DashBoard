import React from 'react'
import './Coin.css'

const Coin = ({image, name, price, volume, pricechange, marketcap, symbol, onClick}) => {
    const formatNumber = (num) => {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T'
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B'
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M'
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K'
        return num?.toLocaleString()
    }

    const formatPrice = (price) => {
        return price >= 1 ? price.toFixed(2) : price.toFixed(6)
    }

    return (
        <div className="coin-container">
            <div className="coin-row" onClick={onClick}>
                <div className="coin">
                    <img src={image} alt={name} className="coin-image" />
                    <div className="coin-info">
                        <h2 className="coin-name">{name}</h2>
                        <p className="coin-symbol">{symbol?.toUpperCase()}</p>
                    </div>
                </div>
                <div className="coin-data">
                    <div className="coin-price">
                        <span className="price-label">Price</span>
                        <span className="price-value">₹{formatPrice(price)}</span>
                    </div>
                    <div className="coin-change">
                        <span className="change-label">24h Change</span>
                        <span className={`coin-percent ${pricechange < 0 ? 'red' : 'green'}`}>
                            {pricechange > 0 ? '+' : ''}{pricechange?.toFixed(2)}%
                        </span>
                    </div>
                    <div className="coin-volume">
                        <span className="volume-label">Volume</span>
                        <span className="volume-value">₹{formatNumber(volume)}</span>
                    </div>
                    <div className="coin-marketcap">
                        <span className="cap-label">Market Cap</span>
                        <span className="cap-value">₹{formatNumber(marketcap)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Coin
