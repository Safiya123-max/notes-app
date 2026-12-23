/* Theory

const array = [1, 2, 5, 20, 42, 58]

// console.log(array.length) - all elements
// console.log(array[0])
console.log(array[array.length - 1])
*/

const inputElement = document.getElementById('title')
const createBtn = document.getElementById('create')
const listElement = document.getElementById('list')

// notes = ['Выкинуть мусор', 'Помыть посуду', 'Сходить в магазин'] // массив

// function render() {
//     // for (let i = 0; i < notes.length; i++) {
//     //     listElement.insertAdjacentHTML('beforeend', getNoteTemplate(notes[i]))  
//     // }

//     for (let note of notes) {
//         listElement.insertAdjacentHTML('beforeend', getNoteTemplate(note))
//     }
// }
// render()

// console.log(inputElement.value)

// createBtn.onclick = function () {
//     if (inputElement.value.length === 0) {
//         return
//     }
//     listElement.insertAdjacentHTML( // innerHTML - переписывает заново 
//         'beforeend', 
//         getNoteTemplate(inputElement.value)
//     )
//     inputElement.value = ''
// }

// function getNoteTemplate(titel) {
//     return `
//         <li class="list-group-item d-flex justify-content-between align-items-center">
//             <span>${titel}</span>
//             <span>
//             <span class="btn btn-small btn-success">&check;</span>
//             <span class="btn btn-small btn-danger">&times;</span>
//             </span>
//         </li>
//         `    
// }


/* Object Theory

const person = {
    firstName: 'Safiya',
    lastName: 'Rafalskaya',
    year: 2009,
    hasWork: false,
    launges: ['ru', 'en'],
    getFullName: function () {
        console.log(person.firstName + ' ' + person.lastName)
    },
}
*/    

notes = [
    {
        title: 'Выкинуть мусор',
        completed: false
    },
    {
        title: 'Помыть посуду',
        completed: true
    },
    {
        title: 'Сходить в магазин',
        completed: false
    }

] // объект

function render() {
    listElement.innerHTML = ''
    if (notes.length === 0) {
        listElement.innerHTML = '<p>Нет элементов</p>'
    }
    for (let i = 0; i < notes.length; i++) {
        listElement.insertAdjacentHTML('beforeend', getNoteTemplate(notes[i], i))  
    }

    // for (let note of notes) {
    //     listElement.insertAdjacentHTML('beforeend', getNoteTemplate(note))
    // }
}
render()

createBtn.onclick = function () {
    if (inputElement.value.length === 0) {
        return
    }
    const newNotes = {
        title: inputElement.value,
        completed: false,
    }
    // listElement.insertAdjacentHTML( // innerHTML - переписывает заново 
    //     'beforeend', 
    //     getNoteTemplate(newNotes)
    // )
    notes.push(newNotes)
    render()
    inputElement.value = ''
}

listElement.onclick = function (event) {
    if (event.target.dataset.index) {
        const index = Number(event.target.dataset.index)
        const type = event.target.dataset.type

        if (type === 'toggle') {
            notes[index].completed = !notes[index].completed
        } else if (type === 'remove') {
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
