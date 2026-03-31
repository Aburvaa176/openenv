// 🚀 RUN WHEN PAGE LOADS (optional test)
window.onload = function () {
    console.log("JS Loaded Successfully");
};


// 🔍 SEARCH REGION → SHOW DRONES
function searchRegion() {

    // 👉 Number of drones (you can change this)
    let totalDrones = 5;

    // 👉 Update stats
    document.getElementById("connected").innerText = totalDrones;
    document.getElementById("active").innerText = totalDrones;
    document.getElementById("available").innerText = 0;

    // 👉 Get map
    let map = document.getElementById("map");

    // Safety check
    if (!map) {
        alert("Map not found! Check your HTML id='map'");
        return;
    }

    // Clear map
    map.innerHTML = "";

    // 👉 Drone positions
    let positions = [
        { top: "50px", left: "100px" },
        { top: "120px", left: "250px" },
        { top: "180px", left: "400px" },
        { top: "250px", left: "150px" },
        { top: "300px", left: "500px" }
    ];

    // 👉 Create drones
    for (let i = 0; i < totalDrones; i++) {

        let drone = document.createElement("div");
        drone.className = "drone";

        // Position
        drone.style.position = "absolute";
        drone.style.top = positions[i].top;
        drone.style.left = positions[i].left;

        // Style (FORCE visible even if CSS missing)
        drone.style.width = "40px";
        drone.style.height = "40px";
        drone.style.background = "red";
        drone.style.borderRadius = "50%";
        drone.style.zIndex = "999";

        // Hover info
        drone.title = "Drone D10" + i + " | Battery: " + (80 - i * 10) + "%";

        map.appendChild(drone);
    }

    // 👉 Fake AI messages
    let requests = document.getElementById("requests");
    if (requests) {
        requests.innerHTML = `
            <li>Coverage active in selected region</li>
            <li>All drones deployed successfully</li>
        `;
    }
}


// 🔎 SEARCH INDIVIDUAL DRONE
function searchDrone() {

    let id = document.getElementById("droneId").value;

    let output = document.getElementById("droneDetails");

    if (!id) {
        output.innerText = "Enter drone ID";
        return;
    }

    // 👉 Fake data (no backend needed)
    let battery = Math.floor(Math.random() * 100);
    let status = battery > 30 ? "Active" : "Low Battery";

    output.innerText =
        "Drone " + id +
        " | Battery: " + battery + "%" +
        " | Status: " + status;
}