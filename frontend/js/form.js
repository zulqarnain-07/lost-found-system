const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first ❌");
    window.location.href = "login.html";
}

/* ---------------- LOST ITEM FORM ---------------- */
const lostForm = document.getElementById("lostForm");

lostForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const lostdata = {
        title: document.getElementById("lost_title").value,
        description: document.getElementById("lost_description").value,
        category: document.getElementById("lost_category").value,
        color: document.getElementById("lost_color").value,
        location: document.getElementById("lost_location").value,
        datelost: document.getElementById("lost_date").value,
        status: "lost"
    };
    if (
        !lostdata.title ||
        !lostdata.description ||
        !lostdata.category ||
        !lostdata.color ||
        !lostdata.location ||
        !lostdata.datelost
    ) {
        alert("Please fill all fields ⚠️");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/lostitems", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            },
            body: JSON.stringify(lostdata)
        });

        const result = await res.json();

        if (!res.ok) {
            alert(result.message || "Error occurred ❌");
            return;
        }

        alert("Lost Item Added ✅");
        lostForm.reset();

    } catch (err) {
        console.log(err);
        alert("Server error ❌");
    }
});


/* ---------------- FOUND ITEM FORM ---------------- */
const foundForm = document.getElementById("foundForm");

foundForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const founddata = {
        title: document.getElementById("found_title").value,
        description: document.getElementById("found_description").value,
        category: document.getElementById("found_category").value,
        color: document.getElementById("found_color").value,
        location: document.getElementById("found_location").value,
        datefound: document.getElementById("found_date").value,
        status: "found"
    };
    if (
        !founddata.title ||
        !founddata.description ||
        !founddata.category ||
        !founddata.color ||
        !founddata.location ||
        !founddata.datefound
    ) {
        alert("Please fill all fields ⚠️");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/founditems", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            },
            body: JSON.stringify(founddata)
        });

        const result = await res.json();

        if (!res.ok) {
            alert(result.message || "Error occurred ❌");
            return;
        }

        alert("Found Item Added ✅");
        foundForm.reset();

    } catch (err) {
        console.log(err);
        alert("Server error ❌");
    }
});