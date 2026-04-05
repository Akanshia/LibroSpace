document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("books")) {

        document.getElementById("books").innerHTML = "Loading books...";

        fetch("xml/books.xml")
        .then(res => {
            if (!res.ok) throw new Error("books.xml not found");
            return res.text();
        })
        .then(data => {

            let xml = new DOMParser().parseFromString(data, "text/xml");
            let books = xml.getElementsByTagName("book");

            let allBooks = [];

            for (let i = 0; i < books.length; i++) {
                allBooks.push({
                    title: books[i].getElementsByTagName("title")[0].textContent,
                    author: books[i].getElementsByTagName("author")[0].textContent,
                    category: books[i].getElementsByTagName("category")[0].textContent,
                    desc: books[i].getElementsByTagName("desc")[0].textContent
                });
            }

            window.allBooks = allBooks;
            displayBooks(allBooks);
        })
        .catch(err => {
            console.log("BOOK ERROR:", err);
            document.getElementById("books").innerHTML = "Error loading books!";
        });
    }
});
function displayBooks(list) {
    let output = "";

    list.forEach(b => {
        output += `
        <div class="book-card">
            <h3>${b.title}</h3>
            <p><b>Author:</b> ${b.author}</p>
            <p>${b.desc}</p>
        </div>`;
    });

    document.getElementById("books").innerHTML = output;
}

function filterCategory(cat, event) {

    let buttons = document.querySelectorAll(".category-buttons button");
    buttons.forEach(btn => btn.classList.remove("active"));

    event.target.classList.add("active");

    if (cat === "All") {
        displayBooks(window.allBooks);
    } else {
        let filtered = window.allBooks.filter(b => b.category === cat);
        displayBooks(filtered);
    }
}

function goBack() {
    displayBooks(window.allBooks);

    let buttons = document.querySelectorAll(".category-buttons button");
    buttons.forEach(btn => btn.classList.remove("active"));
}

function validateMember(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim().toLowerCase();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let id = document.getElementById("memberId").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    errorMsg.innerText = "";

    if (name === "" || email === "" || id === "") {
        errorMsg.innerText = "All fields are required!";
        return false;
    }

    fetch("xml/members.xml")
    .then(res => {
        if (!res.ok) throw new Error("members.xml not found");
        return res.text();
    })
    .then(data => {

        let xml = new DOMParser().parseFromString(data, "text/xml");
        let members = xml.getElementsByTagName("member");

        let found = false;

        for (let i = 0; i < members.length; i++) {
            let mName = members[i].getElementsByTagName("name")[0].textContent.trim().toLowerCase();
            let mEmail = members[i].getElementsByTagName("email")[0].textContent.trim().toLowerCase();
            let mId = members[i].getElementsByTagName("id")[0].textContent.trim();

            if (name === mName && email === mEmail && id === mId) {
                found = true;
                break;
            }
        }

        if (found) {
            errorMsg.style.color = "green";
            errorMsg.innerText = "Valid Member! Redirecting...";

            setTimeout(() => {
                window.location.href = "books.html";
            }, 1000);
        } else {
            errorMsg.style.color = "red";
            errorMsg.innerText = "Invalid Name / Email / Member ID!";
        }
    })
    .catch(err => {
        console.log("MEMBER ERROR:", err);
        errorMsg.innerText = "Error loading member data!";
    });

    return false;
}