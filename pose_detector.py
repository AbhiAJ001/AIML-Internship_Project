import cv2
import mediapipe as mp

class PoseDetector:
    """Wrapper class for MediaPipe Pose detection."""
    
    def __init__(self, static_image_mode=False, model_complexity=1, 
                 min_detection_confidence=0.7, min_tracking_confidence=0.5):
        self.mp_pose = mp.solutions.pose
        self.pose = self.mp_pose.Pose(
            static_image_mode=static_image_mode,
            model_complexity=model_complexity,
            min_detection_confidence=min_detection_confidence,
            min_tracking_confidence=min_tracking_confidence
        )
        self.mp_drawing = mp.solutions.drawing_utils
        self.mp_drawing_styles = mp.solutions.drawing_styles
        
    def process_frame(self, frame_rgb):
        """Run pose detection on an RGB frame."""
        return self.pose.process(frame_rgb)
        
    def draw_skeleton(self, frame_bgr, pose_results):
        """Draw the skeleton overlay on a BGR frame."""
        if pose_results and pose_results.pose_landmarks:
            self.mp_drawing.draw_landmarks(
                frame_bgr,
                pose_results.pose_landmarks,
                self.mp_pose.POSE_CONNECTIONS,
                landmark_drawing_spec=self.mp_drawing_styles.get_default_pose_landmarks_style()
            )
        return frame_bgr
        
    @staticmethod
    def extract_landmark_coords(landmarks, frame_width, frame_height, landmark_idx):
        """Extract absolute pixel coordinates for a specific landmark."""
        if not landmarks:
            return None
        landmark = landmarks.landmark[landmark_idx]
        # Only return coords if visibility is high enough (optional check)
        if landmark.visibility < 0.5:
            return None
            
        return (int(landmark.x * frame_width), int(landmark.y * frame_height))
