
fetch("http://localhost:3000/users")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("users");
        container.innerHTML = "";

        if (!data || data.length === 0) {
            container.innerHTML = `<p class="empty-note">No users found.</p>`;
            return;
        }

        data.forEach(user => {
            const div = document.createElement("div");
            div.classList.add("card", "user-card");

            div.innerHTML = `
                <h3>${user.name}</h3>
                <p><b>User ID:</b> ${user.userid}</p>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Phone:</b> ${user.phone || "N/A"}</p>
                <p><b>CNIC:</b> ${user.cnic || "N/A"}</p>
                <p><b>Address:</b> ${user.address || "N/A"}</p>
                <p><b>Role:</b> <span class="role-badge role-${(user.role || "user").toLowerCase()}">${user.role || "user"}</span></p>
                <button class="btn-danger" onclick="deleteUser(${user.userid})">Delete User</button>
            `;

            container.appendChild(div);
        });
    })
    .catch(err => console.log(err));

function deleteUser(id) {
    if (!confirm("Delete this user? This cannot be undone.")) return;

    fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE"
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        console.log(msg);
        showSection('usersSection');
        location.reload();
    })
    .catch(err => console.log(err));
}

window.deleteUser = deleteUser;

fetch("http://localhost:3000/lostitems/active")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("activelostItems");

        container.innerHTML = "";

        data.forEach(item => {
            const div = document.createElement("div");
            div.classList.add("card");

            div.innerHTML = `
                <h1>${item.title}</h1>
                <p><b>Lost ID:</b> ${item.lostid}</p>
                <p><b>User ID:</b> ${item.userid}</p>
                <p><b>Description:</b> ${item.description}</p>
                <p><b>Category:</b> ${item.category}</p>
                <p><b>Color:</b> ${item.color}</p>
                <p><b>Location:</b> ${item.location}</p>
                <p><b>Date Lost:</b> ${item.datelost}</p>
                <p><b>Status:</b> ${item.status}</p>
                <button class="btn-danger" onclick="deleteLostItem(${item.lostid})">Move to Trash</button>
                <hr>
            `;

            container.appendChild(div);
        });
    });

    //showdeleted Items
function showDeletedLostItems() {
    fetch("http://localhost:3000/lostitems/deleted")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("showdeletedlostitems");

            container.innerHTML = "";
            if (!data || data.length === 0) {
                container.innerHTML = `
                    <p style="color: gray; font-weight: bold;">
                        No deleted items found 🗑️
                    </p>
                `;
                return;
            }

            data.forEach(item => {
                const div = document.createElement("div");
                div.classList.add("card");

                div.innerHTML = `
                   <h1>${item.title}</h1>
                <p><b>Lost ID:</b> ${item.lostid}</p>
                <p><b>User ID:</b> ${item.userid}</p>
                <p><b>Description:</b> ${item.description}</p>
                <p><b>Category:</b> ${item.category}</p>
                <p><b>Color:</b> ${item.color}</p>
                <p><b>Location:</b> ${item.location}</p>
                <p><b>Date Lost:</b> ${item.datelost}</p>
                <hr>
                    <p>🗑️ Deleted Item</p>
                    <hr>
                `;

                container.appendChild(div);
            });
        })
        .catch(err => {
            console.log(err);

            document.getElementById("showdeletedlostitems").innerHTML = `
                <p style="color: red;">
                    Error loading deleted items ❌
                </p>
            `;
        });
}

//Delete Function
function deleteLostItem(id) {
    fetch(`http://localhost:3000/lostitems/${id}`, {
        method: "DELETE"
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg); 
        console.log(msg)
    })
    .catch(err => console.log(err));
}

window.deletelostItem = deleteLostItem;





  // Show active FoundItems
fetch("http://localhost:3000/founditems/active")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("activefoundItems");

        container.innerHTML = "";

        data.forEach(item => {
            const div = document.createElement("div");
            div.classList.add("card");

            div.innerHTML = `
                <h1>${item.title}</h2>
                <p><b>Found ID:</b> ${item.foundid}</p>
                <p><b>User ID:</b> ${item.userid}</p>
                <p><b>Description:</b> ${item.description}</p>
                <p><b>Category:</b> ${item.category}</p>
                <p><b>Color:</b> ${item.color}</p>
                <p><b>Location:</b> ${item.location}</p>
                <p><b>Date Found:</b> ${item.datefound}</p>
                <p><b>Status:</b> ${item.status}</p>
                <button class="btn-danger" onclick="deleteFoundItem(${item.foundid})">Move to Trash</button>
                <hr>
            `;

            container.appendChild(div);
        });
    });

    //showdeleted Items
function showDeletedFoundItems() {
    fetch("http://localhost:3000/founditems/deleted")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("showdeletedfounditems");

            container.innerHTML = ""

            if (!data || data.length === 0) {
                container.innerHTML = `
                    <p style="color: gray; font-weight: bold;">
                        No deleted items found 🗑️
                    </p>
                `;
                return;
            }

            data.forEach(item => {
                const div = document.createElement("div");
                div.classList.add("card");

                div.innerHTML = `
                   <h3>${item.title}</h3>
                <p><b>Found ID:</b> ${item.foundid}</p>
                <p><b>User ID:</b> ${item.userid}</p>
                <p><b>Description:</b> ${item.description}</p>
                <p><b>Category:</b> ${item.category}</p>
                <p><b>Color:</b> ${item.color}</p>
                <p><b>Location:</b> ${item.location}</p>
                <p><b>Date Found:</b> ${item.datefound}</p>
                <hr>
                    <p>🗑️ Deleted Item</p>
                    <hr>
                `;

                container.appendChild(div);
            });
        })
        .catch(err => {
            console.log(err);

            document.getElementById("showdeletedfounditems").innerHTML = `
                <p style="color: red;">
                    Error loading deleted items ❌
                </p>
            `;
        });
}

//Delete Function
function deleteFoundItem(id) {
    fetch(`http://localhost:3000/founditems/${id}`, {
        method: "DELETE"
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg); // show backend message
        console.log(msg)
    })
    .catch(err => console.log(err));
}

window.deleteFoundItem = deleteFoundItem;

// Get Counts
    fetch(`http://localhost:3000/dashboard`)
        .then(res => res.json())
        .then(data =>{
            document.getElementById("userCount").innerHTML = data.totalUsers
            document.getElementById("lostCount").innerText = data.totalLost;
            document.getElementById("foundCount").innerText = data.totalFound;
        })
        .catch(err => console.log(err))
         function showSection(id) {
        let sections = document.querySelectorAll('.section');
        sections.forEach(sec => sec.classList.remove('active'));

        document.getElementById(id).classList.add('active');
    }

    // Matches

async function loadMatches() {

    try {
        const res = await fetch(`http://localhost:3000/matches`);
        const data = await res.json();

        const container = document.getElementById("matchesContainer");
        container.innerHTML = "";

        if (!data.length) {
            container.innerHTML = "<p>No matches found</p>";
            return;
        }

        data.forEach(match => {
            const div = document.createElement("div");
            div.classList.add("match-card");

            div.innerHTML = `
                <div class="match-header">
                    <h3>Lost #${match.lostid} &harr; Found #${match.foundid}</h3>
                    <span class="score-badge">${match.score}% match</span>
                </div>

                <div class="match-body">
                    <div class="side lost">
                        <h4>Lost Item</h4>
                        <p><b>Title:</b> ${match.lost_item}</p>
                        <p><b>Description:</b> ${match.lost_description || "N/A"}</p>
                        <p><b>Category:</b> ${match.lost_category || "N/A"}</p>
                        <p><b>Color:</b> ${match.lost_color || "N/A"}</p>
                        <p><b>Date Lost:</b> ${match.datelost || "N/A"}</p>
                    </div>

                    <div class="side found">
                        <h4>Found Item</h4>
                        <p><b>Title:</b> ${match.found_item}</p>
                        <p><b>Description:</b> ${match.found_description || "N/A"}</p>
                        <p><b>Category:</b> ${match.found_category || "N/A"}</p>
                        <p><b>Color:</b> ${match.found_color || "N/A"}</p>
                        <p><b>Date Found:</b> ${match.datefound || "N/A"}</p>
                    </div>
                </div>
            `;

            container.appendChild(div);
        });

    } catch (err) {
        console.error("Error loading matches:", err);
    }
}
// ===== Claims (admin) =====
// Uses GET /claims/detailed — an additive endpoint that joins claims with
// lost/found items and the claiming user for readable display.

function claimStatusClass(status) {
    return "status-" + (status || "pending").toLowerCase();
}

async function loadClaims() {
    try {
        const res = await fetch("http://localhost:3000/claims/detailed");
        const data = await res.json();

        const container = document.getElementById("claimsContainer");
        container.innerHTML = "";

        if (!data.length) {
            container.innerHTML = "<p>No claims submitted yet.</p>";
            return;
        }

        data.forEach(claim => {
            const div = document.createElement("div");
            div.classList.add("claim-admin-card", claimStatusClass(claim.status));

            div.innerHTML = `
                <div class="claim-admin-header">
                    <h3>Claim #${claim.claimid}</h3>
                    <span class="status-badge">${claim.status || "pending"}</span>
                </div>
                <p><b>Claimant:</b> ${claim.claimant_name || "Unknown"} (${claim.claimant_email || "N/A"})</p>
                <p><b>Found Item:</b> ${claim.found_title || "N/A"} &mdash; ${claim.found_description || ""}</p>
                <p><b>Pickup Location:</b> ${claim.found_location || "N/A"}</p>
                ${claim.lostid ? `<p><b>Linked Lost Item:</b> ${claim.lost_title || claim.lostid}</p>` : ""}
                <div class="claim-admin-actions">
                    <button class="btn-approve" onclick="updateClaimStatus(${claim.claimid}, 'approved')">Approve</button>
                    <button class="btn-reject" onclick="updateClaimStatus(${claim.claimid}, 'rejected')">Reject</button>
                </div>
            `;

            container.appendChild(div);
        });
    } catch (err) {
        console.log(err);
        document.getElementById("claimsContainer").innerHTML =
            `<p style="color: red;">Error loading claims ❌</p>`;
    }
}

function updateClaimStatus(id, status) {
    fetch(`http://localhost:3000/claims/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    })
    .then(res => res.text())
    .then(msg => {
        console.log(msg);
        loadClaims();
    })
    .catch(err => console.log(err));
}

window.loadClaims = loadClaims;
window.updateClaimStatus = updateClaimStatus;
