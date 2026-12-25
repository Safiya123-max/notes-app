const tg = window.Telegram.WebApp
tg.ready()

const inputElement = document.getElementById('title')
const createBtn = document.getElementById('create')
const listElement = document.getElementById('list')
const url = "https://4bb5-151-250-233-151.ngrok-free.app"

notes = [] // объект

async function loadNotes() {
    const tg_id = tg.initDataUnsafe.user.id

    const response = await fetch(
        `${url}/get_notes/${tg_id}`,
        {
            headers: {
                'ngrok-skip-browser-warning': 'true'
            }
        }
    )

    notes = await response.json()
    render()
}

function render() {
    listElement.innerHTML = ''
    if (notes.length === 0) {
        listElement.innerHTML = '<p>Нет элементов</p>'
    }
     for (let i = 0; i < notes.length; i++) {
        listElement.insertAdjacentHTML('beforeend', getNoteTemplate(notes[i], i))  
    }
}

loadNotes()

createBtn.onclick = async function () {
    if (inputElement.value.trim().length === 0) {
        return
    }

    const title = inputElement.value.trim()

    const response = await fetch(`${url}/add_note`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            tg_id: window.Telegram.WebApp.initDataUnsafe.user.id,
            title: title
        })
    })

    if (!response.ok) {
        alert('Ошибка при добавлении заметки')
        return
    }

    notes.push({
        title: title,
        completed: false
    })

    render()
    inputElement.value = ''
}

listElement.onclick = async function (event) {
    if (event.target.dataset.index) {
        const index = Number(event.target.dataset.index)
        const type = event.target.dataset.type

        if (type === 'toggle') {
            notes[index].completed = !notes[index].completed
        } else if (type === 'remove') {
            const note_id = notes[index].note_id
            const tg_id = tg.initDataUnsafe.user.id

            const response = await fetch(`${url}/delete_note/${tg_id}/${note_id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
            alert('Ошибка при удалении')
            return
        }

    notes.splice(index, 1)
}

        render()
    }
}

function getNoteTemplate(note, index) {
    return `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            <span class='${note.completed ? 'text-decoration-line-through' : ''}'>${note.title}</span>
            <span>
            <span class="btn btn-small btn-${note.completed ? 'warning' : 'success'}" 
            data-index=${index} data-type='toggle'>&check;</span>
            <span class="btn btn-small btn-danger" data-index=${index} data-type='remove'>&times;</span>
            </span>
        </li>
        `    
}
