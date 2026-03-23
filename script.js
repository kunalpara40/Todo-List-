document.addEventListener('DOMContentLoaded',()=>{

  // grab
  const todoinput=document.getElementById('todo-input')
  const addtaskbutton=document.getElementById('add-task-btn')
  const todolist=document.getElementById('todo-list')
  


  const toggleBtn = document.getElementById('theme-toggle')

// Load saved theme
if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark')
  toggleBtn.textContent = "☀️"
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark')

  if(document.body.classList.contains('dark')){
    localStorage.setItem('theme', 'dark')
    toggleBtn.textContent = "☀️ "
  } else {
    localStorage.setItem('theme', 'light')
    toggleBtn.textContent = "🌙 "
  }
})
  
  
  let tasks=JSON.parse(localStorage.getItem('tasks')) || []// storing task........    and we use json because to check if array is empty or not 
  tasks.forEach(task =>rendertask(task));  // for checking one by one in an array using loop
  addtaskbutton.addEventListener('click',()=>{
   const tasktext= todoinput.value.trim()  // it  Removes the leading and trailing white space and line terminator characters from a string.
  
   if(tasktext==="") return;
  
   const newtask={
       id: Date.now(),
       text: tasktext,
       completed: false
   }
     tasks.push(newtask)
     savetasks();//local STORAGE KE LITYE
     rendertask(newtask)
     todoinput.value=""//clear  existing input that you write in box.......
     console.log(tasks); 
  })
  
  
  function rendertask(task){// render displays things
    // console.log(task.text);// display in console
    const li=document.createElement('li')
    li.setAttribute('data-id',task.id)
    if(task.completed) li.classList.add("completed")
    li.innerHTML= `
    <span>${task.text}</span>
    <button>delete</button>
    `;


    li.addEventListener('click',(e)=>{
      if(e.target.tagname==='BUTTON') return;
      task.completed=!task.completed
      li.classList.toggle('completed')
      savetasks()// for storing changed 
    })

   li.querySelector('button').addEventListener('click',(e)=>{
    e.stopPropagation()//prevent toggle from firing
    tasks = tasks.filter(t => t.id!==task.id)
    li.remove()
    savetasks()
   })

    todolist.appendChild(li);
    
  }
  
  
  function savetasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
  }

})  
