const collection = document.querySelector('.collection');
const arr = JSON.parse(localStorage.getItem('notes')) || [];

arr.map((item)=>{
    addNote(item);
})


function editsave(button){
    const note = button.closest('.note');
    const textarea = note.querySelector('.txtA');
    const body = note.querySelector('.body');
    
    body.classList.toggle('hidden');
    textarea.classList.toggle('hidden');

    const text = textarea.value;
    body.innerText = text;

    const index = Array.from(collection.children).indexOf(note);
    arr[index] = text; // update correct index
    localStorage.setItem('notes', JSON.stringify(arr));
}

function removeNote(button) {
    const note = button.closest('.note');
    const index = Array.from(collection.children).indexOf(note);
    arr.splice(index, 1);
    localStorage.setItem('notes', JSON.stringify(arr));
    note.remove();
}

function addNote(text=''){
    const date = new Date().toLocaleString();
    const div = document.createElement('div');
    div.setAttribute('class','note');
    div.innerHTML = `
        <div class="head">
            <button class="edit" onclick="editsave(this)">Edit/Save</button>
            <button class="remove" onclick="removeNote(this)">Remove</button>
        </div>
        <div class="body hidden">${text}</div>
        <textarea name="" class="txtA">${text}</textarea>
        <div class="date">${date}</div>
    `;
    collection.appendChild(div);
}


document.getElementById('addnote').addEventListener('click',()=>{
    addNote();
})

document.getElementById('clear').addEventListener('click',()=>{
    localStorage.clear();
    document.querySelector('.collection').innerHTML = '';
    arr.splice(0,arr.length);
})