# Project Design Requirement Document

## AI Virtual Personal Fitness Coach

## 1. System Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                   Streamlit Web App                      │
│  ┌────────────┐  ┌────────────┐  ┌───────────────────┐  │
│  │  Sidebar    │  │  Video     │  │  Dashboard        │  │
│  │  Controls   │  │  Display   │  │  (Reps / Timer)   │  │
│  └─────┬──────┘  └─────┬──────┘  └────────┬──────────┘  │
│        │               │                   │             │
│  ┌─────▼───────────────▼───────────────────▼──────────┐  │
│  │              Application Logic Layer               │  │
│  │  ┌──────────┐  ┌──────────────┐  ┌──────────────┐  │  │
│  │  │ Rep      │  │ Angle        │  │ Feedback     │  │  │
│  │  │ Counter  │  │ Calculator   │  │ Generator    │  │  │
│  │  └──────────┘  └──────────────┘  └──────────────┘  │  │
│  └─────────────────────┬──────────────────────────────┘  │
│                        │                                 │
│  ┌─────────────────────▼──────────────────────────────┐  │
│  │           Computer Vision Pipeline                 │  │
│  │  ┌──────────────┐  ┌───────────────────────────┐   │  │
│  │  │ OpenCV       │  │ MediaPipe Pose            │   │  │
│  │  │ (Capture &   │  │ (Landmark Detection &     │   │  │
│  │  │  Rendering)  │  │  Skeleton Tracking)       │   │  │
│  │  └──────────────┘  └───────────────────────────┘   │  │
│  └────────────────────────────────────────────────────┘  │
│                        │                                 │
│  ┌─────────────────────▼──────────────────────────────┐  │
│  │          Data / Storage Layer (Optional)            │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │  Workout Logs (CSV / JSON / SQLite)        │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  └────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Module Design

### 2.1 Module Breakdown

| Module               | File                    | Responsibility                                          |
|----------------------|-------------------------|---------------------------------------------------------|
| **App Entry Point**  | `app.py`                | Streamlit UI layout, controls, video rendering          |
| **Pose Detector**    | `pose_detector.py`      | MediaPipe initialization, landmark detection, drawing   |
| **Angle Calculator** | `angle_calculator.py`   | Compute angles between three landmark points            |
| **Rep Counter**      | `rep_counter.py`        | State machine to track up/down phases and count reps    |
| **Exercise Config**  | `exercises.py`          | Define supported exercises, landmarks, angle thresholds |
| **Utilities**        | `utils.py`              | Timer, overlay helpers, color constants                 |
| **Logger (Optional)**| `workout_logger.py`     | Save/load workout session data to CSV/JSON              |

### 2.2 Directory Structure

```
AI Virtual Personal Fitness Coach/
├── app.py                  # Streamlit main entry point
├── pose_detector.py        # MediaPipe pose detection wrapper
├── angle_calculator.py     # Joint angle computation
├── rep_counter.py          # Rep counting state machine
├── exercises.py            # Exercise definitions & thresholds
├── utils.py                # Utility functions
├── workout_logger.py       # (Optional) Workout data persistence
├── requirements.txt        # Python dependencies
├── docs/
│   ├── Project_Requirement_Document.md
│   ├── Project_Design_Requirement.md
│   └── Project_Tech_Stack_Document.md
├── assets/
│   └── logo.png            # App logo / branding
├── logs/                   # (Optional) Saved workout data
│   └── workout_YYYYMMDD.csv
└── README.md
```

---

## 3. Data Flow Design

### 3.1 Real-Time Processing Pipeline

```mermaid
flowchart LR
    A[Webcam Frame] --> B[OpenCV Capture]
    B --> C[MediaPipe Pose]
    C --> D[33 Body Landmarks]
    D --> E[Angle Calculator]
    E --> F{Angle Threshold Check}
    F -->|Above Threshold| G[UP Phase]
    F -->|Below Threshold| H[DOWN Phase]
    G --> I[Rep Counter State Machine]
    H --> I
    I --> J[Update Rep Count]
    J --> K[Render Overlay]
    K --> L[Streamlit Display]
```

### 3.2 Rep Counting State Machine

```
                ┌──────────────────┐
                │   IDLE / START   │
                └───────┬──────────┘
                        │ (angle > threshold_up)
                        ▼
                ┌──────────────────┐
                │    UP PHASE      │◄────────┐
                └───────┬──────────┘         │
                        │ (angle < threshold_down)
                        ▼                    │
                ┌──────────────────┐         │
                │   DOWN PHASE     │         │
                │   rep_count += 1 │─────────┘
                └──────────────────┘ (angle > threshold_up)
```

**Logic:**
1. Monitor the computed joint angle for the selected exercise.
2. When the angle transitions from **extended** (UP) to **contracted** (DOWN), register one repetition.
3. Require the angle to return to the UP phase before counting the next rep, preventing double-counting.

---

## 4. UI / UX Design

### 4.1 Layout Blueprint

```
┌──────────────────────────────────────────────────────────┐
│                    🏋️ AI Fitness Coach                   │
├────────────┬─────────────────────────────────────────────┤
│            │                                             │
│  SIDEBAR   │           MAIN CONTENT AREA                 │
│            │                                             │
│ ┌────────┐ │  ┌─────────────────────────────────────┐    │
│ │Exercise│ │  │                                     │    │
│ │Selector│ │  │         Live Video Feed             │    │
│ └────────┘ │  │     (with skeleton overlay)         │    │
│            │  │                                     │    │
│ ┌────────┐ │  └─────────────────────────────────────┘    │
│ │ Start/ │ │                                             │
│ │ Stop   │ │  ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│ └────────┘ │  │   REPS   │ │  TIMER   │ │  STATUS  │     │
│            │  │    12    │ │  02:34   │ │ Good Form│     │
│ ┌────────┐ │  └──────────┘ └──────────┘ └──────────┘     │
│ │ Save   │ │                                             │
│ │ Log    │ │  ┌─────────────────────────────────────┐    │
│ └────────┘ │  │   Angle Gauge / Progress Bar        │    │
│            │  └─────────────────────────────────────┘    │
├────────────┴─────────────────────────────────────────────┤
│              © 2026 AI Fitness Coach                     │
└──────────────────────────────────────────────────────────┘
```

### 4.2 UI Components

| Component          | Type                | Description                                            |
|--------------------|---------------------|--------------------------------------------------------|
| Exercise Selector  | `st.selectbox`      | Dropdown to choose exercise type                       |
| Start/Stop Button  | `st.button`         | Toggle workout session on/off                          |
| Video Feed         | `st.image`          | Live webcam with OpenCV overlay, updated per frame     |
| Rep Counter        | `st.metric`         | Large numeric display of current rep count             |
| Timer              | `st.metric`         | Elapsed time for the current session                   |
| Status Indicator   | `st.success/warning`| Real-time form feedback (Good Form / Fix Posture)      |
| Angle Gauge        | `st.progress`       | Visual representation of current joint angle           |
| Save Log Button    | `st.button`         | Persist current session data to file                   |

### 4.3 Visual Feedback on Video

| Overlay Element         | Color Scheme                        | Purpose                       |
|-------------------------|-------------------------------------|-------------------------------|
| Skeleton lines          | Green (`#00FF00`)                   | Connected landmark joints     |
| Landmark dots           | Red (`#FF0000`)                     | Individual body keypoints     |
| Angle text annotation   | Yellow (`#FFFF00`)                  | Numeric angle at joints       |
| Form feedback text      | Green (good) / Red (bad)            | Posture correction cue        |
| Rep count overlay       | White with shadow                   | On-screen rep display         |

---

## 5. Angle Calculation Design

### 5.1 Formula

The angle between three points **A**, **B**, **C** (where **B** is the vertex) is computed as:

```
angle = atan2(C.y - B.y, C.x - B.x) - atan2(A.y - B.y, A.x - B.x)
angle = abs(angle * 180 / π)
if angle > 180:
    angle = 360 - angle
```

### 5.2 Exercise Angle Configurations

| Exercise       | Point A (Landmark) | Point B (Vertex)  | Point C (Landmark) | Up Angle | Down Angle |
|----------------|--------------------|--------------------|---------------------|----------|------------|
| Bicep Curl     | Shoulder (11/12)   | Elbow (13/14)      | Wrist (15/16)       | > 160°   | < 40°     |
| Squat          | Hip (23/24)        | Knee (25/26)       | Ankle (27/28)       | > 160°   | < 90°     |
| Push-Up        | Shoulder (11/12)   | Elbow (13/14)      | Wrist (15/16)       | > 160°   | < 90°     |
| Shoulder Press | Hip (23/24)        | Shoulder (11/12)   | Elbow (13/14)       | > 160°   | < 90°     |

---

## 6. Data Storage Design (Optional)

### 6.1 Workout Log Schema

| Field         | Type      | Description                        |
|---------------|-----------|------------------------------------|
| `session_id`  | string    | Unique session identifier (UUID)   |
| `date`        | datetime  | Session date and time              |
| `exercise`    | string    | Exercise name                      |
| `reps`        | integer   | Total repetitions completed        |
| `duration_sec`| integer   | Session duration in seconds        |
| `avg_angle`   | float     | Average peak angle during reps     |

### 6.2 Storage Format Options

| Format  | Pros                           | Cons                         |
|---------|--------------------------------|------------------------------|
| CSV     | Simple, human-readable         | No query capability          |
| JSON    | Structured, easy to parse      | Verbose for large datasets   |
| SQLite  | Queryable, relational          | Heavier dependency           |

**Recommendation:** Use **CSV** for v1.0 for simplicity; upgrade to SQLite if analytics features are needed.

---

## 7. Error Handling Design

| Scenario                     | Handling Strategy                                        |
|------------------------------|----------------------------------------------------------|
| No webcam detected           | Display `st.error()` with instructions                   |
| Poor lighting / no detection | Show warning overlay; pause rep counting                 |
| Landmarks partially visible  | Use visibility score threshold; skip low-confidence frames|
| Application crash            | Graceful exception handling with session save             |
