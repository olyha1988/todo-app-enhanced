


const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];


const saveTodo = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
}



const  renderTodo = () => {

list.innerHTML = "";

for( let i = 0; i < todos.length; i++ ){

    // Object Destructuring 
    const { id, text, completed } = todos[i];

    const li = document.createElement('li');

    li.innerHTML = `
    
    <span class="${ completed ? "strike-through" : ""} " >
    ${text}
    </span>

    <div>

    <button onClick="toggleTodo(${id})"> ✔️ </butto>
    <button onClick="editTodo(${id})"> ✏️</button>
    <button onClick="deleteTodo(${id})">❌</button>

    </div>
    
    `;

    list.appendChild(li)

}


}


//add Todo
const addTodo = () => {


    const text = input.value.trim();

    if (!text) {
        alert("Please add some valid data")
        return
    };

    const newToDo = {
        id: Date.now(),
        text,
        completed: false
    }

    // Spread Operator
    todos = [...todos, newToDo]

    saveTodo();
    renderTodo();
    

}


const toggleTodo = (id) => {

    todos = todos.map( todo => todo.id === id  ? { ...todo, completed: !todo.completed} : todo );

    saveTodo();
    renderTodo();


}
//edit Todo
const editTodo=(id)=>{
    const todo=todos.find((todo)=> todo.id===id);
    const updatedText=prompt("edit your todo:",todo.text);
    if (updatedText===null || updatedText.trim() ==="")return;
    todos=todos.map((todo)=>
        todo.id===id ?{...todo,text:updatedText.trim()}:todo);
     
saveTodo();
renderTodo();
};
//delete Todo
const deleteTodo=(id)=>{
    todos=todos.filter((todo)=>todo.id!==id);
    saveTodo();
    renderTodo();

}
// Detect Mouse click on the add button 
addBtn.addEventListener('click', addTodo);

// Detect Keyboard Enter Press 
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTodo();
})


renderTodo();


window.toggleTodo =toggleTodo;
window.editTodo=editTodo;
window.deleteTodo=deleteTodo;



