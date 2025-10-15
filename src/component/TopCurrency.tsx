import fetchCoin from '../api/fetchCoin'
import { useState, useEffect } from 'react';

interface Coin {
    id: string;
    symbol: string;
    name: string;
    current_price: number;
    market_cap: number;
    market_cap_rank: number;
    price_change_percentage_24h: number;
    image: string;
}

function TopCurrency() {

    const [coins, setCoins] = useState<Coin[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadCoins = async () => {
            try {
                setLoading(true);
                setError(null);
                const coinData = await fetchCoin();
                setCoins(coinData);
            } catch (err) {
                setError('Failed to fetch cryptocurrency data');
                console.error('Error in component:', err);
            } finally {
                setLoading(false);
            }
        };

        loadCoins();
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <h2>Top Cryptocurrencies</h2>
                <div>Loading...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error">
                <h2>Top Cryptocurrencies</h2>
                <div style={{ color: 'red' }}>Error: {error}</div>
            </div>
        );
    }

    return (
        <>
            {
                coins.map(coin => (
                    <div key={coin.id} className="p-4 border border-[#ffffff1a] rounded-xl gap-4 flex justify-between hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-[#ffffff0d] transition-all duration-300">
                        <div className="flex flex-col justify-start">
                            <div className='h-fit bg-[#00bfff1a] p-2 rounded-xl'>
                                <img className='h-[50px] w-[50px]' src={coin.image}/>
                            </div>
                            <span className='text-[#94a3b8]'>{coin.name}</span>
                        </div>
                        <div className="flex flex-col justify-between">
                            <span className='text-white'>{
                            coin.current_price > 100000 ? coin.current_price.toString().slice(0, 3) + ',' + coin.current_price.toString().slice(3) : coin.current_price 
                            } $</span>
                            {coin.price_change_percentage_24h > 0
                            ? <span className='text-[#1cca5b]'>↑ {coin.price_change_percentage_24h}</span>
                            : <span className='text-[#ca1c5b]'>↓ {coin.price_change_percentage_24h}</span>
                            }
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default TopCurrency;