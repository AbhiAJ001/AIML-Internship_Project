# Project Requirement Document (PRD)

## AI Virtual Personal Fitness Coach

## 1. Executive Summary

The **AI Virtual Personal Fitness Coach** is a real-time computer vision application that detects workout poses, tracks joint angles, and automatically counts exercise repetitions. Built using Python, OpenCV, MediaPipe, and Streamlit, the app provides instant visual feedback to users performing exercises — acting as a virtual personal trainer accessible from any device with a webcam.

---

## 2. Project Objective

> Detect workout poses and count reps in real time using computer vision, providing users with an interactive, browser-based fitness coaching experience.

### Key Goals

- **Pose Detection** — Accurately detect and track 33 body landmarks using MediaPipe Pose.
- **Rep Counting** — Implement angle-based logic to automatically count exercise repetitions.
- **Visual Feedback** — Overlay skeleton, angle annotations, and form cues on the live video feed.
- **Real-Time App** — Deliver a responsive Streamlit web interface for live workout tracking.
- **Workout Logging** — (Optional) Persist workout session data for history and progress tracking.

---

## 3. Functional Requirements

### 3.1 Core Features

| ID    | Requirement                                    | Priority   |
|-------|------------------------------------------------|------------|
| FR-01 | Detect body landmarks using MediaPipe Pose     | **Must**   |
| FR-02 | Calculate joint angles (elbow, knee, shoulder) | **Must**   |
| FR-03 | Count reps for supported exercises             | **Must**   |
| FR-04 | Display live skeleton overlay on video feed    | **Must**   |
| FR-05 | Show real-time rep count on the UI             | **Must**   |
| FR-06 | Include a workout timer / stopwatch            | **Must**   |
| FR-07 | Provide form-correction visual feedback        | **Must**   |
| FR-08 | Support multiple exercise types                | **Must**   |

### 3.2 Optional Features

| ID    | Requirement                                    | Priority  |
|-------|------------------------------------------------|-----------|
| FR-09 | Save workout logs (reps, duration, exercise)   | **Could** |
| FR-10 | Display workout history / statistics           | **Could** |
| FR-11 | Export logs to CSV / JSON                      | **Could** |
| FR-12 | Audio / voice feedback for rep completion      | **Could** |

### 3.3 Supported Exercises (Initial Scope)

| Exercise      | Tracked Joints            | Movement Pattern  |
|---------------|---------------------------|-------------------|
| Bicep Curl    | Shoulder → Elbow → Wrist  | Flexion/Extension |
| Squat         | Hip → Knee → Ankle        | Flexion/Extension |
| Push-Up       | Shoulder → Elbow → Wrist  | Flexion/Extension |
| Shoulder Press| Hip → Shoulder → Elbow    | Flexion/Extension |

---

## 4. Non-Functional Requirements

| ID     | Requirement                                           | Target              |
|--------|-------------------------------------------------------|---------------------|
| NFR-01 | Real-time inference latency                           | < 100ms per frame   |
| NFR-02 | Minimum supported webcam resolution                   | 640 × 480           |
| NFR-03 | Browser compatibility (Streamlit)                     | Chrome, Edge, Firefox |
| NFR-04 | Usable on standard consumer hardware (no GPU needed)  | CPU-only inference  |
| NFR-05 | Frame rate during processing                          | ≥ 15 FPS            |

---

## 5. User Stories

| #  | As a …         | I want to …                                    | So that …                                    |
|----|----------------|-------------------------------------------------|----------------------------------------------|
| 1  | Fitness user   | See my body skeleton overlaid on the camera feed | I can verify that the app is tracking me     |
| 2  | Fitness user   | Have my reps counted automatically               | I can focus on form instead of counting      |
| 3  | Fitness user   | Get visual cues when my form is incorrect         | I can correct my posture in real time        |
| 4  | Fitness user   | Track my workout duration with a timer            | I know how long each set/session takes       |
| 5  | Fitness user   | Save my workout logs                              | I can review my progress over time           |
| 6  | Fitness user   | Select from different exercise types               | I can do a varied workout routine            |

---

## 6. Assumptions & Constraints

### Assumptions
- The user has a working webcam connected to the device.
- The user is positioned within the camera frame (full upper or full body visible).
- Exercises are performed in a front-facing or side-facing orientation.

### Constraints
- MediaPipe Pose provides **2D landmark coordinates** with limited depth estimation.
- Accuracy is dependent on lighting conditions and camera quality.
- Multi-person tracking is **not** in scope for v1.0.

---

## 7. Deliverables

| #  | Deliverable                               | Format          |
|----|-------------------------------------------|-----------------|
| 1  | Complete source code                      | Python (.py)    |
| 2  | Working Streamlit application             | Web App (URL)   |
| 3  | Project documentation (this document)     | Markdown (.md)  |
| 4  | Saved workout logs                        | CSV / JSON      |

---

## 8. Success Criteria

- [ ] MediaPipe successfully detects ≥ 90% of body landmarks in well-lit conditions.
- [ ] Rep counter is accurate to ± 1 rep for supported exercises.
- [ ] Application runs at ≥ 15 FPS on consumer hardware.
- [ ] Streamlit app is deployable and accessible via browser.
- [ ] Live skeleton overlay renders in real time with angle annotations.
