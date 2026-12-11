"""
backend/__init__.py - Package initializer for the Backend Engine & API module.

Note: Submodules (metrics, engine, api, app) are imported directly to prevent
circular import chains between strategies and BacktestEngine.
"""

__all__ = ["metrics", "engine", "api", "app"]  # Public submodules in backend package
