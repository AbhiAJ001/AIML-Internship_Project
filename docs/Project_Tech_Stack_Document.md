# Project Tech Stack Document

## AI Virtual Personal Fitness Coach

## 1. Technology Stack Summary

```
┌────────────────────────────────────────────────────────┐
│                   PRESENTATION LAYER                   │
│                    Streamlit (Web UI)                   │
├────────────────────────────────────────────────────────┤
│                   APPLICATION LAYER                    │
│                    Python 3.9+                          │
├──────────────────┬─────────────────────────────────────┤
│  COMPUTER VISION │        POSE ESTIMATION              │
│     OpenCV       │        MediaPipe Pose               │
├──────────────────┴─────────────────────────────────────┤
│                   DATA LAYER (Optional)                │
│              CSV / JSON / SQLite                       │
├────────────────────────────────────────────────────────┤
│                   DEPLOYMENT                           │
│           Streamlit Cloud / Local                      │
└────────────────────────────────────────────────────────┘
```

---

## 2. Core Technologies

### 2.1 Python 3.9+

| Attribute        | Detail                                                    |
|------------------|-----------------------------------------------------------|
| **Role**         | Primary programming language                              |
| **Version**      | 3.9 or higher                                             |
| **Why**          | Rich ecosystem for ML/CV, native support for type hints, wide community support |
| **Usage**        | All application logic, data processing, module development |

---

### 2.2 OpenCV (`opencv-python`)

| Attribute        | Detail                                                    |
|------------------|-----------------------------------------------------------|
| **Role**         | Computer vision & image processing                        |
| **Version**      | `4.8+`                                                    |
| **Package**      | `opencv-python` or `opencv-python-headless`               |
| **Why**          | Industry-standard CV library; efficient frame capture, image manipulation, and drawing |
| **Key Functions Used** |                                                     |

| Function                    | Purpose                                  |
|-----------------------------|------------------------------------------|
| `cv2.VideoCapture()`        | Capture frames from webcam               |
| `cv2.cvtColor()`            | Convert BGR ↔ RGB color spaces           |
| `cv2.line()` / `cv2.circle()` | Draw skeleton overlay on frames       |
| `cv2.putText()`             | Render text annotations (angles, reps)   |
| `cv2.flip()`                | Mirror video feed for natural interaction|

---

### 2.3 MediaPipe Pose

| Attribute        | Detail                                                    |
|------------------|-----------------------------------------------------------|
| **Role**         | Real-time human pose estimation                           |
| **Version**      | `0.10+`                                                   |
| **Package**      | `mediapipe`                                               |
| **Why**          | Google's state-of-the-art pose estimation; detects 33 body landmarks in real-time on CPU |
| **Model**        | BlazePose (built into MediaPipe)                          |

#### 33 Body Landmarks

```
          0: nose
     1-4: left/right eye (inner, outer)
     5-6: left/right ear
     7-8: left/right mouth
    9-10: left/right eye (outer)
   11-12: left/right shoulder
   13-14: left/right elbow
   15-16: left/right wrist
   17-22: left/right hand landmarks
   23-24: left/right hip
   25-26: left/right knee
   27-28: left/right ankle
   29-32: left/right foot landmarks
```

#### Key API Usage

| API Call                                    | Purpose                              |
|---------------------------------------------|--------------------------------------|
| `mp.solutions.pose.Pose()`                  | Initialize pose detection model      |
| `pose.process(frame)`                       | Run inference on a single frame      |
| `results.pose_landmarks`                    | Access detected landmark coordinates |
| `mp.solutions.drawing_utils.draw_landmarks()` | Render skeleton on frame          |

#### MediaPipe Configuration

| Parameter                    | Recommended Value | Description                        |
|------------------------------|-------------------|------------------------------------|
| `static_image_mode`          | `False`           | Optimized for video (tracking)     |
| `model_complexity`           | `1`               | Balanced accuracy/performance      |
| `min_detection_confidence`   | `0.7`             | Minimum confidence for detection   |
| `min_tracking_confidence`    | `0.5`             | Minimum confidence for tracking    |

---

### 2.4 Streamlit

| Attribute        | Detail                                                    |
|------------------|-----------------------------------------------------------|
| **Role**         | Web application framework                                 |
| **Version**      | `1.30+`                                                   |
| **Package**      | `streamlit`                                               |
| **Why**          | Rapid prototyping; pure Python; built-in widgets for interactive dashboards; easy deployment |

#### Streamlit Components Used

| Component           | Usage                                     |
|---------------------|-------------------------------------------|
| `st.title()`        | App header                                |
| `st.sidebar`        | Exercise selection, controls              |
| `st.image()`        | Display processed video frames            |
| `st.metric()`       | Show rep count and timer                  |
| `st.selectbox()`    | Exercise type dropdown                    |
| `st.button()`       | Start/Stop/Save controls                  |
| `st.progress()`     | Angle gauge visualization                 |
| `st.success()` / `st.warning()` | Form feedback messages       |
| `st.session_state`  | Persist state across reruns (reps, timer) |

---

## 3. Supporting Libraries

| Library         | Version  | Purpose                                           |
|-----------------|----------|---------------------------------------------------|
| `numpy`         | `1.24+`  | Numerical operations, angle calculations          |
| `math`          | built-in | `atan2`, degree conversion                        |
| `datetime`      | built-in | Timer and session timestamps                      |
| `uuid`          | built-in | Unique session IDs for workout logs               |
| `csv`           | built-in | Writing workout logs to CSV files                 |
| `json`          | built-in | Alternative log format                            |
| `time`          | built-in | Frame timing and FPS control                      |

---

## 4. Development Tools

| Tool               | Purpose                                          |
|--------------------|--------------------------------------------------|
| **VS Code**        | Primary IDE with Python extension                |
| **Git / GitHub**   | Version control and collaboration                |
| **pip / venv**     | Package management and virtual environments      |
| **Streamlit CLI**  | Local dev server (`streamlit run app.py`)         |

---

## 5. Deployment Options

### 5.1 Local Development

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate        # Linux/Mac
venv\Scripts\activate           # Windows

# Install dependencies
pip install -r requirements.txt

# Run the application
streamlit run app.py
```

### 5.2 Streamlit Cloud (Production)

| Step | Action                                                    |
|------|-----------------------------------------------------------|
| 1    | Push code to a public GitHub repository                   |
| 2    | Connect repo to [share.streamlit.io](https://share.streamlit.io) |
| 3    | Set `app.py` as the main entry point                      |
| 4    | Deploy — Streamlit Cloud handles provisioning             |

> [!WARNING]
> Streamlit Cloud may have limitations with webcam access. For full webcam functionality, local deployment or a WebRTC-based solution (`streamlit-webrtc`) is recommended.

### 5.3 Alternative Deployment

| Platform         | Notes                                              |
|------------------|----------------------------------------------------|
| **Docker**       | Containerized deployment for consistent environments|
| **Heroku**       | PaaS option with buildpack support                 |
| **AWS EC2**      | Full control, suitable for GPU-accelerated inference|
| **Railway / Render** | Modern PaaS alternatives with easy setup       |

---

## 6. `requirements.txt`

```
streamlit>=1.30.0
opencv-python>=4.8.0
mediapipe>=0.10.0
numpy>=1.24.0
```

---

## 7. System Requirements

### Minimum Hardware

| Component   | Minimum Spec                      |
|-------------|-----------------------------------|
| CPU         | Intel i5 / AMD Ryzen 5 or higher  |
| RAM         | 4 GB                              |
| Webcam      | 720p (640×480 minimum)            |
| Storage     | 500 MB free                       |
| GPU         | Not required (CPU inference)      |

### Software Prerequisites

| Software       | Version         |
|----------------|-----------------|
| Python         | 3.9+            |
| pip            | Latest           |
| Web Browser    | Chrome / Edge / Firefox (latest) |
| OS             | Windows 10+, macOS 10.15+, Ubuntu 20.04+ |

---

## 8. Technology Comparison & Justification

### Why MediaPipe over alternatives?

| Feature            | MediaPipe Pose  | OpenPose        | PoseNet (TF.js) |
|--------------------|-----------------|-----------------|------------------|
| **Speed (CPU)**    | ⚡ Very Fast    | 🐢 Slow         | ⚡ Fast          |
| **Accuracy**       | ✅ High          | ✅ High          | ⚠️ Moderate      |
| **Landmarks**      | 33              | 25              | 17               |
| **GPU Required**   | ❌ No            | ✅ Yes           | ❌ No             |
| **Python Support** | ✅ Native        | ✅ Native        | ❌ JS-only        |
| **Ease of Use**    | ✅ Simple API    | ⚠️ Complex setup | ✅ Simple         |

### Why Streamlit over alternatives?

| Feature           | Streamlit       | Flask + HTML    | Gradio          |
|-------------------|-----------------|-----------------|-----------------|
| **Setup Time**    | ⚡ Minutes      | 🐢 Hours        | ⚡ Minutes      |
| **Python Only**   | ✅ Yes           | ❌ Need HTML/JS  | ✅ Yes           |
| **Built-in Widgets** | ✅ Rich       | ❌ Manual        | ✅ Rich          |
| **Deployment**    | ✅ Cloud hosting | ⚠️ Manual setup  | ✅ HF Spaces     |
| **Video Support** | ✅ `st.image`    | ⚠️ WebSocket     | ⚠️ Limited       |
| **State Mgmt**    | ✅ Session state | ⚠️ Manual        | ⚠️ Limited       |

---

## 9. Version Compatibility Matrix

| Package           | Min Version | Max Tested | Python Version |
|-------------------|-------------|------------|----------------|
| `streamlit`       | 1.30.0      | 1.40.x     | 3.9 – 3.12     |
| `opencv-python`   | 4.8.0       | 4.10.x     | 3.9 – 3.12     |
| `mediapipe`       | 0.10.0      | 0.10.x     | 3.9 – 3.11     |
| `numpy`           | 1.24.0      | 1.26.x     | 3.9 – 3.12     |

> [!IMPORTANT]
> MediaPipe currently supports Python up to **3.11**. Ensure your Python version is compatible before setting up the environment.
