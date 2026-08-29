/*
 * Shared top navigation bar.
 * Injected into every user-facing page via a single <script> include —
 * does not modify or depend on any existing page logic.
 * Detects login state from the same "token" key already used by
 * login.html / form.html, and highlights the current page.
 */
(function () {
    function decodeRole(token) {
        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            return payload.role || "user";
        } catch (e) {
            return null;
        }
    }

    function currentPage() {
        const path = window.location.pathname.split("/").pop();
        return path || "form.html";
    }

    function buildNav() {
        const token = localStorage.getItem("token");
        const page = currentPage();
        const role = token ? decodeRole(token) : null;

        const links = [
            { href: "form.html", label: "Report Item" },
            { href: "found.html", label: "Found Items" },
            { href: "matches.html", label: "Matches" },
            { href: "claims.html", label: "My Claims" }
        ];

        if (role === "admin") {
            links.push({ href: "admin.html", label: "Admin Panel" });
        }

        const nav = document.createElement("nav");
        nav.className = "site-nav";

        const brand = document.createElement("a");
        brand.className = "nav-brand";
        brand.href = token ? "form.html" : "login.html";
        brand.textContent = "Lost & Found";
        nav.appendChild(brand);

        const linkWrap = document.createElement("div");
        linkWrap.className = "nav-links";

        links.forEach(function (link) {
            const a = document.createElement("a");
            a.href = link.href;
            a.textContent = link.label;
            if (link.href === page) {
                a.classList.add("nav-active");
            }
            linkWrap.appendChild(a);
        });

        const authLink = document.createElement("a");
        if (token) {
            authLink.href = "#";
            authLink.textContent = "Logout";
            authLink.className = "nav-logout";
            authLink.addEventListener("click", function (e) {
                e.preventDefault();
                localStorage.removeItem("token");
                window.location.href = "login.html";
            });
        } else {
            authLink.href = "login.html";
            authLink.textContent = "Login";
            if (page === "login.html") authLink.classList.add("nav-active");
        }
        linkWrap.appendChild(authLink);

        nav.appendChild(linkWrap);

        document.body.insertBefore(nav, document.body.firstChild);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", buildNav);
    } else {
        buildNav();
    }
})();
