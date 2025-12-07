import React, { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, CandlestickData, Time } from 'lightweight-charts';

interface TradingPageProps {
    onNavigate?: (page: string) => void;
}

interface OrderBookEntry {
    price: number;
    amount: number;
    total: number;
}

interface TradeHistoryEntry {
    id: string;
    time: string;
    type: 'buy' | 'sell';
    price: number;
    amount: number;
}

interface PriceData {
    symbol: string;
    current_price: number;
    price_change_24h: number;
    volume_24h: number;
    high_24h: number;
    low_24h: number;
}

const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://172.105.43.228:8001';

// Fetch candlestick data from API
const fetchCandlestickData = async (): Promise<CandlestickData[]> => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_BASE_URL}/trading/candlestick?interval=1h&limit=100`, {
            headers: {
                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
        });
        if (!response.ok) throw new Error('Failed to fetch candlestick data');
        const data = await response.json();
        return data.map((candle: any) => ({
            time: candle.time as Time,
            open: candle.open,
            high: candle.high,
            low: candle.low,
            close: candle.close
        }));
    } catch (error) {
        console.error('Error fetching candlestick data:', error);
        return [];
    }
};

// Fetch current price from API
const fetchCurrentPrice = async (): Promise<PriceData | null> => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_BASE_URL}/trading/price`, {
            headers: {
                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
        });
        if (!response.ok) throw new Error('Failed to fetch price');
        return await response.json();
    } catch (error) {
        console.error('Error fetching price:', error);
        return null;
    }
};

// Fetch order book from API
const fetchOrderBook = async (): Promise<{ bids: OrderBookEntry[]; asks: OrderBookEntry[] }> => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_BASE_URL}/trading/orderbook?depth=20`, {
            headers: {
                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
        });
        if (!response.ok) throw new Error('Failed to fetch order book');
        const data = await response.json();
        return {
            bids: data.bids || [],
            asks: data.asks || []
        };
    } catch (error) {
        console.error('Error fetching order book:', error);
        return { bids: [], asks: [] };
    }
};

// Fetch recent trades from API
const fetchTradeHistory = async (): Promise<TradeHistoryEntry[]> => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_BASE_URL}/trading/trades?limit=20`, {
            headers: {
                ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
        });
        if (!response.ok) throw new Error('Failed to fetch trades');
        const data = await response.json();
        return data.map((trade: any) => ({
            id: trade.id,
            time: new Date(trade.time).toLocaleTimeString(),
            type: trade.type,
            price: trade.price,
            amount: trade.amount
        }));
    } catch (error) {
        console.error('Error fetching trade history:', error);
        return [];
    }
};

const TradingPage: React.FC<TradingPageProps> = ({ onNavigate }) => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const seriesRef = useRef<any>(null);

    const [orderBook, setOrderBook] = useState<{ bids: OrderBookEntry[]; asks: OrderBookEntry[] }>({ bids: [], asks: [] });
    const [tradeHistory, setTradeHistory] = useState<TradeHistoryEntry[]>([]);
    const [currentPrice, setCurrentPrice] = useState(0);
    const [priceChange, setPriceChange] = useState(2.45);
    const [volume24h, setVolume24h] = useState(1234567);

    // Initialize chart
    useEffect(() => {
        if (!chartContainerRef.current) return;

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { color: 'transparent' },
                textColor: '#9ca3af',
            },
            grid: {
                vertLines: { color: 'rgba(255, 255, 255, 0.05)' },
                horzLines: { color: 'rgba(255, 255, 255, 0.05)' },
            },
            crosshair: {
                mode: 1,
                vertLine: {
                    color: '#6366f1',
                    width: 1,
                    style: 2,
                },
                horzLine: {
                    color: '#6366f1',
                    width: 1,
                    style: 2,
                },
            },
            rightPriceScale: {
                borderColor: 'rgba(255, 255, 255, 0.1)',
            },
            timeScale: {
                borderColor: 'rgba(255, 255, 255, 0.1)',
                timeVisible: true,
                secondsVisible: false,
            },
            handleScale: {
                axisPressedMouseMove: true,
            },
            handleScroll: {
                mouseWheel: true,
                pressedMouseMove: true,
                horzTouchDrag: true,
                vertTouchDrag: true,
            },
        });

        const candlestickSeries = (chart as any).addCandlestickSeries({
            upColor: '#22c55e',
            downColor: '#ef4444',
            borderDownColor: '#ef4444',
            borderUpColor: '#22c55e',
            wickDownColor: '#ef4444',
            wickUpColor: '#22c55e',
        });

        // Load initial data
        const loadData = async () => {
            const [candleData, priceData, orderBookData, tradesData] = await Promise.all([
                fetchCandlestickData(),
                fetchCurrentPrice(),
                fetchOrderBook(),
                fetchTradeHistory()
            ]);

            if (candleData.length > 0) {
                candlestickSeries.setData(candleData);
            }

            if (priceData) {
                setCurrentPrice(priceData.current_price);
                setPriceChange(priceData.price_change_24h);
                setVolume24h(priceData.volume_24h);
            }

            setOrderBook(orderBookData);
            setTradeHistory(tradesData);
        };

        loadData();

        chartRef.current = chart;
        seriesRef.current = candlestickSeries;

        // Handle resize
        const handleResize = () => {
            if (chartContainerRef.current && chartRef.current) {
                chartRef.current.applyOptions({
                    width: chartContainerRef.current.clientWidth,
                    height: chartContainerRef.current.clientHeight,
                });
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        // Poll for updates every 5 seconds
        const interval = setInterval(async () => {
            const [priceData, orderBookData, tradesData] = await Promise.all([
                fetchCurrentPrice(),
                fetchOrderBook(),
                fetchTradeHistory()
            ]);

            if (priceData) {
                setCurrentPrice(priceData.current_price);
                setPriceChange(priceData.price_change_24h);
                setVolume24h(priceData.volume_24h);
            }

            setOrderBook(orderBookData);
            setTradeHistory(tradesData);
        }, 5000);

        return () => {
            window.removeEventListener('resize', handleResize);
            clearInterval(interval);
            if (chartRef.current) {
                chartRef.current.remove();
            }
        };
    }, []);

    const formatPrice = (price: number) => price.toFixed(8);
    const formatAmount = (amount: number) => amount.toLocaleString();

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0f1419] text-white p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary/20 to-accent-cyan/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-accent-cyan">candlestick_chart</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">QUBIC/USD</h1>
                            <p className="text-sm text-gray-400">Qubic Trading</p>
                        </div>
                    </div>

                    {/* Price Info */}
                    <div className="flex items-center gap-6 ml-8">
                        <div>
                            <p className="text-2xl font-bold text-white">${formatPrice(currentPrice)}</p>
                            <p className={`text-sm font-medium ${priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
                            </p>
                        </div>
                        <div className="h-10 w-px bg-white/10"></div>
                        <div>
                            <p className="text-xs text-gray-400">24h Volume</p>
                            <p className="text-sm font-semibold">{formatAmount(volume24h)} QUBIC</p>
                        </div>
                        <div className="h-10 w-px bg-white/10"></div>
                        <div>
                            <p className="text-xs text-gray-400">24h High</p>
                            <p className="text-sm font-semibold text-green-400">${formatPrice(currentPrice * 1.05)}</p>
                        </div>
                        <div className="h-10 w-px bg-white/10"></div>
                        <div>
                            <p className="text-xs text-gray-400">24h Low</p>
                            <p className="text-sm font-semibold text-red-400">${formatPrice(currentPrice * 0.95)}</p>
                        </div>
                    </div>
                </div>

                {/* Time Period Selector */}
                <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
                    {['1H', '4H', '1D', '1W', '1M'].map((period) => (
                        <button
                            key={period}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${period === '1D'
                                ? 'bg-primary text-white'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {period}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-4">
                {/* Chart Section */}
                <div className="col-span-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                    <div ref={chartContainerRef} className="w-full h-[500px]" />
                </div>

                {/* Order Book */}
                <div className="col-span-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold">Order Book</h2>
                        <div className="flex items-center gap-2">
                            <button className="p-1 rounded bg-white/5 hover:bg-white/10">
                                <span className="material-symbols-outlined text-sm text-green-400">arrow_upward</span>
                            </button>
                            <button className="p-1 rounded bg-white/5 hover:bg-white/10">
                                <span className="material-symbols-outlined text-sm text-red-400">arrow_downward</span>
                            </button>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="grid grid-cols-3 gap-2 text-xs text-gray-400 mb-2 px-2">
                        <span>Price (USD)</span>
                        <span className="text-right">Amount (QUBIC)</span>
                        <span className="text-right">Total</span>
                    </div>

                    {/* Asks (Sell Orders) */}
                    <div className="space-y-0.5 mb-2">
                        {orderBook.asks.slice().reverse().map((ask, i) => (
                            <div key={`ask-${i}`} className="relative grid grid-cols-3 gap-2 text-xs py-1 px-2 hover:bg-white/5 rounded">
                                <div
                                    className="absolute inset-0 bg-red-500/10 rounded"
                                    style={{ width: `${Math.min((ask.amount / 1000000) * 100, 100)}%`, right: 0, left: 'auto' }}
                                />
                                <span className="text-red-400 relative z-10">{formatPrice(ask.price)}</span>
                                <span className="text-right relative z-10">{formatAmount(ask.amount)}</span>
                                <span className="text-right text-gray-400 relative z-10">{formatAmount(ask.total)}</span>
                            </div>
                        ))}
                    </div>

                    {/* Spread */}
                    <div className="py-2 px-2 bg-white/5 rounded-lg mb-2">
                        <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-white">${formatPrice(currentPrice)}</span>
                            <span className="text-xs text-gray-400">Spread: 0.0001%</span>
                        </div>
                    </div>

                    {/* Bids (Buy Orders) */}
                    <div className="space-y-0.5">
                        {orderBook.bids.map((bid, i) => (
                            <div key={`bid-${i}`} className="relative grid grid-cols-3 gap-2 text-xs py-1 px-2 hover:bg-white/5 rounded">
                                <div
                                    className="absolute inset-0 bg-green-500/10 rounded"
                                    style={{ width: `${Math.min((bid.amount / 1000000) * 100, 100)}%`, right: 0, left: 'auto' }}
                                />
                                <span className="text-green-400 relative z-10">{formatPrice(bid.price)}</span>
                                <span className="text-right relative z-10">{formatAmount(bid.amount)}</span>
                                <span className="text-right text-gray-400 relative z-10">{formatAmount(bid.total)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trade History */}
                <div className="col-span-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                    <h2 className="text-lg font-bold mb-4">Recent Trades</h2>

                    {/* Header */}
                    <div className="grid grid-cols-4 gap-2 text-xs text-gray-400 mb-2 px-2">
                        <span>Time</span>
                        <span>Type</span>
                        <span className="text-right">Price</span>
                        <span className="text-right">Amount</span>
                    </div>

                    {/* Trades */}
                    <div className="space-y-0.5 max-h-[300px] overflow-y-auto scrollbar-hide">
                        {tradeHistory.map((trade) => (
                            <div key={trade.id} className="grid grid-cols-4 gap-2 text-xs py-1.5 px-2 hover:bg-white/5 rounded">
                                <span className="text-gray-400">{trade.time}</span>
                                <span className={trade.type === 'buy' ? 'text-green-400' : 'text-red-400'}>
                                    {trade.type.toUpperCase()}
                                </span>
                                <span className="text-right">{formatPrice(trade.price)}</span>
                                <span className="text-right">{formatAmount(trade.amount)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Trade Panel */}
                <div className="col-span-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                    <h2 className="text-lg font-bold mb-4">Quick Trade</h2>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <button className="py-3 px-4 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold transition-all">
                            <span className="material-symbols-outlined text-sm mr-2">arrow_upward</span>
                            BUY
                        </button>
                        <button className="py-3 px-4 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold transition-all">
                            <span className="material-symbols-outlined text-sm mr-2">arrow_downward</span>
                            SELL
                        </button>
                    </div>

                    <div className="space-y-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Amount (QUBIC)</label>
                            <input
                                type="number"
                                placeholder="0.00"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Price (USD)</label>
                            <input
                                type="number"
                                placeholder="Market"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                            />
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                            <span>Est. Total:</span>
                            <span className="text-white font-semibold">$0.00</span>
                        </div>
                    </div>
                </div>

                {/* My Orders */}
                <div className="col-span-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                    <h2 className="text-lg font-bold mb-4">My Open Orders</h2>

                    <div className="text-center py-8 text-gray-400">
                        <span className="material-symbols-outlined text-4xl mb-2">list_alt</span>
                        <p className="text-sm">No open orders</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TradingPage;
