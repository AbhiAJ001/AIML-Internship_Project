import streamlit as st
import cv2
import numpy as np
import time

# Custom Modules
from pose_detector import PoseDetector
from angle_calculator import calculate_angle
from rep_counter import RepCounter
from workout_logger import WorkoutLogger
from exercises import EXERCISE_CONFIG
import utils

# Initialize un-initialized components in session_state
if 'logger' not in st.session_state:
    st.session_state.logger = WorkoutLogger()

st.set_page_config(page_title="AI Fitness Coach", page_icon="🏋️", layout="wide")

# --- UI Sidebar ---
st.sidebar.title("🏋️ AI Fitness Coach")
st.sidebar.markdown("Welcome to your virtual trainer. Please select an exercise:")

exercise_type = st.sidebar.selectbox("Exercise", list(EXERCISE_CONFIG.keys()))
config = EXERCISE_CONFIG[exercise_type]

st.sidebar.markdown("---")
st.sidebar.markdown("**Instructions:**")
st.sidebar.markdown("- Make sure your full body/side is visible.")
st.sidebar.markdown("- Wait for the 'Ready' status before starting.")
st.sidebar.markdown("- Follow the form feedback for correct repetitions.")

# --- UI State Management ---
if 'rep_counter' not in st.session_state or st.session_state.get('current_exercise') != exercise_type:
    st.session_state.rep_counter = RepCounter(up_angle=config["up_angle"], down_angle=config["down_angle"])
    st.session_state.current_exercise = exercise_type
    
if 'workout_active' not in st.session_state:
    st.session_state.workout_active = False
    
if 'start_time' not in st.session_state:
    st.session_state.start_time = None
    
# --- Main Layout ---
col_video, col_dash = st.columns([3, 1])

with col_video:
    st.markdown("### 📷 Live Camera Feed")
    frame_placeholder = st.empty()

with col_dash:
    st.markdown("### 📊 Session Dashboard")
    reps_placeholder = st.empty()
    timer_placeholder = st.empty()
    status_placeholder = st.empty()
    
    st.markdown("---")
    
    # Workout Controls
    if not st.session_state.workout_active:
        if st.button("Start Workout", type="primary", use_container_width=True):
            st.session_state.workout_active = True
            st.session_state.start_time = time.time()
            st.session_state.rep_counter = RepCounter(up_angle=config["up_angle"], down_angle=config["down_angle"])
            st.rerun()
    else:
        if st.button("Stop Workout", type="secondary", use_container_width=True):
            st.session_state.workout_active = False
            # Recalculate duration before stopping
            if st.session_state.start_time:
                st.session_state.last_duration = int(time.time() - st.session_state.start_time)
            st.rerun()
            
    # Save Log Button logic
    if not st.session_state.workout_active and st.session_state.rep_counter.count > 0:
        if st.button("💾 Save Session to Log", use_container_width=True):
            duration = st.session_state.get('last_duration', 0)
            saved_file = st.session_state.logger.save_session(
                exercise=exercise_type,
                reps=st.session_state.rep_counter.count,
                duration_sec=duration
            )
            st.success(f"Session saved successfully to `logs/workout_history.csv`!")

# --- Main Video Loop ---
if st.session_state.workout_active:
    # Use standard webcam (index 0)
    cap = cv2.VideoCapture(0)
    detector = PoseDetector(min_detection_confidence=0.7, min_tracking_confidence=0.7)
    
    while cap.isOpened() and st.session_state.workout_active:
        success, frame = cap.read()
        if not success:
            st.warning("Failed to read from camera. Please ensure it's connected and not used by another app.")
            time.sleep(1)
            break
            
        # Flip the frame horizontally for a natural mirror effect
        frame = cv2.flip(frame, 1)
        h, w, c = frame.shape
        
        # Process the frame
        frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        pose_results = detector.process_frame(frame_rgb)
        
        current_angle = 0
        landmarks = pose_results.pose_landmarks
        
        if landmarks:
            # Extract points
            pt_A = detector.extract_landmark_coords(landmarks, w, h, config["landmarks"]["a"])
            pt_B = detector.extract_landmark_coords(landmarks, w, h, config["landmarks"]["b"])
            pt_C = detector.extract_landmark_coords(landmarks, w, h, config["landmarks"]["c"])
            
            if pt_A and pt_B and pt_C:
                # Math
                current_angle = calculate_angle(pt_A, pt_B, pt_C)
                
                # Update logic
                reps, feedback, state = st.session_state.rep_counter.update(current_angle)
                
                # Overlay angle text near the vertex
                text_position = (pt_B[0] + 20, pt_B[1])
                cv2.putText(frame, f"{int(current_angle)} deg", text_position, 
                            cv2.FONT_HERSHEY_SIMPLEX, 0.8, utils.COLOR_YELLOW, 2, cv2.LINE_AA)
            
            # Overlay skeleton
            frame = detector.draw_skeleton(frame, pose_results)
            
        # UI Updates
        # Image
        frame_rgb_display = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        frame_placeholder.image(frame_rgb_display, channels="RGB", use_column_width=True)
        
        # Metrics
        reps_placeholder.metric("Reps Completed", st.session_state.rep_counter.count)
        
        if st.session_state.start_time:
            elapsed = int(time.time() - st.session_state.start_time)
            timer_placeholder.metric("Elapsed Time", utils.format_time(elapsed))
            
        # Form Feedback Alert
        fb = st.session_state.rep_counter.feedback
        if "Good" in fb:
            status_placeholder.success(f"**Status:** {fb}")
        elif "Ready" in fb:
            status_placeholder.info(f"**Status:** {fb}")
        else:
            status_placeholder.warning(f"**Status:** {fb}")
            
        # Adding a small sleep prevents the while-loop from totally maximizing CPU on single core
        time.sleep(0.01)

    # Release resource when done
    if cap:
        cap.release()
else:
    # Render static dashboard when inactive
    reps_placeholder.metric("Reps Completed", st.session_state.rep_counter.count)
    
    last_dur = st.session_state.get('last_duration', 0)
    timer_placeholder.metric("Elapsed Time", utils.format_time(last_dur) if last_dur > 0 else "00:00")
        
    status_placeholder.info("Ready to begin. Click 'Start Workout'.")
