import face_recognition
import numpy as np
import io

FACES_DIR = "faces"

import os
if not os.path.exists(FACES_DIR):
    os.makedirs(FACES_DIR)


def save_face_encoding(student_id, image_bytes):
    """
    Detect face and save encoding from image bytes.
    """
    image = face_recognition.load_image_file(io.BytesIO(image_bytes))
    encodings = face_recognition.face_encodings(image)

    if len(encodings) == 0:
        return False, "No face detected in the image."
    
    encoding_path = os.path.join(FACES_DIR, f"{student_id}.npy")
    np.save(encoding_path, encodings[0])
    return True, "Face encoding saved."


def verify_face(student_id, image_bytes):
    """
    Verify student's face and return confidence score.
    """
    encoding_path = os.path.join(FACES_DIR, f"{student_id}.npy")
    if not os.path.exists(encoding_path):
        return False, 0.0, "No registered face for this student."

    known_encoding = np.load(encoding_path)
    unknown_image = face_recognition.load_image_file(io.BytesIO(image_bytes))
    unknown_encodings = face_recognition.face_encodings(unknown_image)

    if len(unknown_encodings) == 0:
        return False, 0.0, "No face detected in the image."

    # Compute distance between faces
    face_distance = face_recognition.face_distance([known_encoding], unknown_encodings[0])[0]
    match = face_distance < 0.6  # threshold
    confidence = max(0, 1 - face_distance)  # higher = better match

    return match, float(confidence), "Face match" if match else "Face does not match"
