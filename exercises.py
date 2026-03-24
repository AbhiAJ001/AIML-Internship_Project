"""
Configuration for supported exercises including joint landmarks and angle thresholds.
"""
import mediapipe as mp

mp_pose = mp.solutions.pose

# We default to using the LEFT side of the body for simplicity, 
# but these could be easily mirrored for RIGHT side.
EXERCISE_CONFIG = {
    "Bicep Curl": {
        "landmarks": {
            "a": mp_pose.PoseLandmark.LEFT_SHOULDER,
            "b": mp_pose.PoseLandmark.LEFT_ELBOW,     # Vertex
            "c": mp_pose.PoseLandmark.LEFT_WRIST
        },
        "up_angle": 160, # Fully extended (arm straight down)
        "down_angle": 40, # Fully contracted (arm bent up towards shoulder)
        "type": "contraction" # Movement goes from extended (>160) to contracted (<40)
    },
    "Squat": {
        "landmarks": {
            "a": mp_pose.PoseLandmark.LEFT_HIP,
            "b": mp_pose.PoseLandmark.LEFT_KNEE,      # Vertex
            "c": mp_pose.PoseLandmark.LEFT_ANKLE
        },
        "up_angle": 160, # Standing up (leg straight)
        "down_angle": 90, # Squatting down (knee bent)
        "type": "contraction" # Movement goes from extended (>160) to contracted (<90)
    },
    "Push-Up": {
        "landmarks": {
            "a": mp_pose.PoseLandmark.LEFT_SHOULDER,
            "b": mp_pose.PoseLandmark.LEFT_ELBOW,     # Vertex
            "c": mp_pose.PoseLandmark.LEFT_WRIST
        },
        "up_angle": 160, # Arms extended, top of push-up
        "down_angle": 90, # Arms bent, bottom of push-up
        "type": "contraction"
    },
    "Shoulder Press": {
        "landmarks": {
            "a": mp_pose.PoseLandmark.LEFT_HIP,
            "b": mp_pose.PoseLandmark.LEFT_SHOULDER,  # Vertex
            "c": mp_pose.PoseLandmark.LEFT_ELBOW
        },
        "up_angle": 160, # Arms extended straight up
        "down_angle": 90, # Arms bent at shoulder level
        "type": "contraction"
    }
}
