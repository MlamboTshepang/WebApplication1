const form = document.getElementById("person-form") as HTMLFormElement;
const firstNameEl = document.getElementById("firstName") as HTMLInputElement;
const lastNameEl = document.getElementById("lastName") as HTMLInputElement;
const listEl = document.getElementById("people") as HTMLUListElement;
const msgEl = document.getElementById("msg") as HTMLParagraphElement;

async function loadPeople() {
    const res = await fetch("/api/people");
    const people = await res.json();
    listEl.innerHTML = "";
    for (const p of people) {
        const li = document.createElement("li");
        li.textContent = `${p.firstName} ${p.lastName}`;
        listEl.appendChild(li);
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const firstName = firstNameEl.value.trim();
    const lastName = lastNameEl.value.trim();
    if (!firstName || !lastName) return;

    const res = await fetch("/api/people", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName }),
    });

    if (res.ok) {
        firstNameEl.value = "";
        lastNameEl.value = "";
        msgEl.textContent = "Saved!";
        await loadPeople();
    } else {
        const err = await res.json().catch(() => ({}));
        msgEl.textContent = err.message ?? "Failed to save.";
    }
});

loadPeople();
