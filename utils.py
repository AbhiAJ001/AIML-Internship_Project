"""
Utility functions and constants for AI Fitness Coach
"""
import cv2
import time

# Colors in BGR format for OpenCV
COLOR_GREEN = (0, 255, 0)
COLOR_RED = (0, 0, 255)
COLOR_YELLOW = (0, 255, 255)
COLOR_WHITE = (255, 255, 255)
COLOR_BLUE = (255, 0, 0)

# Colors in HEX format for Streamlit UI
HEX_GREEN = "#00FF00"
HEX_RED = "#FF0000"
HEX_YELLOW = "#FFFF00"
HEX_WHITE = "#FFFFFF"


def format_time(seconds: int) -> str:
    """Format elapsed seconds into MM:SS string."""
    mins = seconds // 60
    secs = seconds % 60
    return f"{mins:02d}:{secs:02d}"

