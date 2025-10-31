import React, { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios'
import Coin from './Coin';
import CoinDetail from './CoinDetail';

function App() {
  const [coins, setCoins] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCoin, setSelectedCoin] = useState(null)

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        setLoading(true)
        const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets?vs_currency=INR&order=market_cap_desc&per_page=100&page=1&sparkline=false')
        setCoins(response.data)
        setError('')
      } catch (error) {
        setError('Failed to fetch cryptocurrency data. Please try again later.')
        console.error('Error fetching coins:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchCoins()
  }, [])

  const handleChange = (e) => {
    setSearch(e.target.value)
  }

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="coin-app">
        <div className="loading">Loading cryptocurrency data...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="coin-app">
        <div className="error">{error}</div>
        <button onClick={() => window.location.reload()} className="retry-btn">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="coin-app">
      <div className="header">
        <h1 className="app-title">💰 Cryptocurrency View Dashboard</h1>
        <p className="app-subtitle">Real-time cryptocurrency market data & analytics</p>
      </div>
      
      <div className="coin-search">
        <input 
          type="text" 
          className="coin-input" 
          placeholder="Search coins by name or symbol..." 
          onChange={handleChange}
          value={search}
        />
        <div className="search-results">
          {search && `Found ${filteredCoins.length} results`}
        </div>
      </div>

      <div className="coins-container">
        {filteredCoins.length > 0 ? (
          filteredCoins.map(coin => (
            <Coin 
              key={coin.id} 
              name={coin.name} 
              image={coin.image} 
              symbol={coin.symbol}
              marketcap={coin.market_cap}
              price={coin.current_price}
              pricechange={coin.price_change_percentage_24h}
              volume={coin.total_volume}
              onClick={() => setSelectedCoin(coin)}
            />
          ))
        ) : (
          <div className="no-results">
            {search ? 'No coins found matching your search.' : 'No data available.'}
          </div>
        )}
      </div>
      
      {selectedCoin && (
        <CoinDetail 
          coin={selectedCoin} 
          onClose={() => setSelectedCoin(null)} 
        />
      )}
    </div>
  );
}

export default App;
