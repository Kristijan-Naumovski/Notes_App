const input = document.getElementById("input");
const notesContainer = document.getElementById("notes");
const modal = document.getElementById("editModal");
const modalInput = document.getElementById("modalInput");
const saveBtn = document.getElementById("saveEdit");
const cancelBtn = document.getElementById("cancelEdit");

let notes = JSON.parse(localStorage.getItem("myNotes")) || [];
let currentEditingId = null;

renderNotes();

input.addEventListener("keydown", event => {
    if (event.key === "Enter" && input.value.trim()) {
        const newNote = { id: Date.now(), text: input.value.trim() };
        notes.push(newNote);
        saveAndRender();
        input.value = "";
    }
});

function saveAndRender() {
    localStorage.setItem("myNotes", JSON.stringify(notes));
    renderNotes();
}

function renderNotes() {
    notesContainer.innerHTML = "";
    notes.forEach(note => {
        const noteDiv = document.createElement("div");
        noteDiv.className = "note-item";

        const noteTitle = document.createElement("h2");
        noteTitle.textContent = note.text.split(" ", 3).join(" ");

        const noteBody = document.createElement("p");
        noteBody.textContent = note.text;

        const delBtn = document.createElement("button");
        delBtn.textContent = "×";
        delBtn.onclick = e => {
            e.stopPropagation();
            notes = notes.filter(n => n.id !== note.id);
            saveAndRender();
        };

        noteDiv.addEventListener("click", () => {
            currentEditingId = note.id;
            modalInput.value = note.text;
            modal.showModal();
        });

        noteDiv.append(noteTitle, noteBody, delBtn);
        notesContainer.appendChild(noteDiv);
    });
}

saveBtn.onclick = () => {
    const noteToEdit = notes.find(n => n.id === currentEditingId);
    if (noteToEdit) {
        noteToEdit.text = modalInput.value;
        saveAndRender();
        modal.close();
    }
};

cancelBtn.onclick = () => modal.close();