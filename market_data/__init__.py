"""
market_data/__init__.py - Package initializer for Market Data, Search & Chart Serialization.
"""

from market_data.presets import PRESET_MARKETS, is_indian_ticker, get_currency_symbol  # Export market preset helpers
from market_data.data_manager import fetch_stock_data  # Export Yahoo Finance OHLCV fetcher and CSV cache handler
from market_data.stock_search import search_stocks, search_local_watchlist, search_yahoo_online  # Export ticker search APIs
