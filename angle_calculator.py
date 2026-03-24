import math
import numpy as np

def calculate_angle(a: tuple, b: tuple, c: tuple) -> float:
    """
    Calculate the angle in degrees between three 2D points.
    
    Args:
        a: First point (x, y)
        b: Middle point/vertex (x, y)
        c: End point (x, y)
        
    Returns:
        float: The interior angle at vertex b in degrees [0, 180].
    """
    a = np.array(a)
    b = np.array(b)
    c = np.array(c)
    
    radians = math.atan2(c[1] - b[1], c[0] - b[0]) - math.atan2(a[1] - b[1], a[0] - b[0])
    angle = np.abs(radians * 180.0 / math.pi)
    
    if angle > 180.0:
        angle = 360.0 - angle
        
    return angle
