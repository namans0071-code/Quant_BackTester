"""
main.py - Root entry point for QuantSim (Stock Market Strategy Backtester).
Assembles the frontend, strategies, market_data, and backend modules.
"""

import sys  # System path and interpreter utilities
import os  # Filesystem path resolution

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))  # Resolve root project folder
if ROOT_DIR not in sys.path:  # Ensure backend/, market_data/, strategies/, frontend/ packages are importable
    sys.path.insert(0, ROOT_DIR)  # Prepend project root to Python module search path

from backend.app import launch_app  # Master application launcher bridging backend & UI

if __name__ == "__main__":  # Run GUI only when main.py is executed directly
    launch_app()  # Start the PySide6 desktop application
