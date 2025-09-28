from flask import Flask, request, jsonify
from flask_cors import CORS
from utils import save_face_encoding, verify_face

app = Flask(__name__)
CORS(app)


@app.route("/register_face", methods=["POST"])
def register_face():
    student_id = request.form.get("student_id")
    image_file = request.files.get("image")
    if not student_id or not image_file:
        return jsonify({"success": False, "message": "Student ID and image are required"}), 400

    image_bytes = image_file.read()
    success, message = save_face_encoding(student_id, image_bytes)
    return jsonify({"success": success, "message": message})


@app.route("/verify_face", methods=["POST"])
def verify():
    student_id = request.form.get("student_id")
    image_file = request.files.get("image")
    if not student_id or not image_file:
        return jsonify({"success": False, "message": "Student ID and image are required"}), 400

    image_bytes = image_file.read()
    match, confidence, message = verify_face(student_id, image_bytes)
    return jsonify({
        "success": match,
        "confidence": confidence,
        "message": message
    })


if __name__ == "__main__":
    app.run(port=6000, debug=True)
