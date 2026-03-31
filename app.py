from flask import Flask, jsonify, request

app = Flask(__name__)

# Fake database (you can later connect real drones)
drones_data = {
    "Chennai": {
        "connected": 5,
        "active": 3,
        "available": 2,
        "drones": [
            {"id": "D101", "battery": 70, "status": "Active"},
            {"id": "D102", "battery": 40, "status": "Idle"}
        ]
    }
}

@app.route("/region/<region>")
def get_region(region):
    data = drones_data.get(region, {})
    return jsonify(data)

@app.route("/drone/<drone_id>")
def get_drone(drone_id):
    for region in drones_data.values():
        for drone in region["drones"]:
            if drone["id"] == drone_id:
                return jsonify(drone)
    return jsonify({"error": "Drone not found"})

if __name__ == "__main__":
    app.run(debug=True)