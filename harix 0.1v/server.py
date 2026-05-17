from flask import Flask, request, jsonify
import requests

from flask_cors import CORS
app = Flask(__name__)
CORS(app)

def chat_with_ai(command):
    url = "http://127.0.0.1:11434/api/generate"
    data = {
        "model": "llama3",
        "prompt": command,
        "stream": False
    }
    print("sendin to ollama:",command)
    response = requests.post(url, json=data)
    print("Response:",response.text)
    return response.json()["response"]

@app.route("/command", methods=["POST"])
def command():
    data = request.json
    user_command = data["command"]

    reply = chat_with_ai(user_command)

    return jsonify({"reply": reply})

if __name__ == "__main__":
    print("server starting...")
    app.run(port=5000)