class RepCounter:
    """
    Tracks state (UP/DOWN) and counts complete repetitions.
    Provides simple form feedback based on angle thresholds.
    """
    
    def __init__(self, up_angle: float, down_angle: float):
        self.up_angle = up_angle
        self.down_angle = down_angle
        self.count = 0
        self.state = None  # None, 'UP', or 'DOWN'
        self.feedback = "Ready"
        
    def update(self, current_angle: float):
        """
        Updates internal state and counts reps based on the current angle.
        All exercises in this app currently assume extension > up_angle and contraction < down_angle.
        
        Returns:
            Tuple of (rep_count, feedback_string, current_state)
        """
        if current_angle > self.up_angle:
            # We are in the extended (UP) position
            if self.state == 'DOWN':
                # We completed a rep
                self.count += 1
                self.feedback = "Good Rep!"
            elif self.state is None:
                self.feedback = "Ready"
            else:
                self.feedback = "Go lower!"
                
            self.state = 'UP'
            
        elif current_angle < self.down_angle:
            # We are in the contracted (DOWN) position
            if self.state == 'UP':
                self.feedback = "Push up!"
                
            self.state = 'DOWN'
            
        else:
            # We are in transition between UP and DOWN
            if self.state == 'UP':
                self.feedback = "Go lower!"
            elif self.state == 'DOWN':
                self.feedback = "Push up!"
                
        return self.count, self.feedback, self.state
