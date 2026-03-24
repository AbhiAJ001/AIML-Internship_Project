import csv
import os
import uuid
from datetime import datetime

class WorkoutLogger:
    def __init__(self, log_dir="logs"):
        self.log_dir = log_dir
        if not os.path.exists(self.log_dir):
            os.makedirs(self.log_dir)
            
    def save_session(self, exercise: str, reps: int, duration_sec: int) -> str:
        """
        Saves workout session details to a CSV file.
        Returns the path to the saved file.
        """
        session_id = str(uuid.uuid4())[:8]
        date_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        
        log_file = os.path.join(self.log_dir, "workout_history.csv")
        file_exists = os.path.isfile(log_file)
        
        with open(log_file, mode='a', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            if not file_exists:
                # Write header if new file
                writer.writerow(['Session ID', 'Date', 'Exercise', 'Reps Completed', 'Duration (sec)'])
            
            writer.writerow([session_id, date_str, exercise, reps, duration_sec])
            
        return log_file
