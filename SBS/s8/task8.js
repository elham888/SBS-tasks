let tasksList = []
let filter = "all"

let colors = ["#3a86ff","#06d6a0","#ffbe0b","#8338ec","#fb5607"]





document.getElementById("btnAdd").addEventListener("click", add)


  


document.getElementById("btnAll").addEventListener("click", () => setFilter("all"))
document.getElementById("btnActive").addEventListener("click", () => setFilter("active"))
document.getElementById("btnDone").addEventListener("click", () => setFilter("done"))







function add(){
    let input = document.getElementById("inputTask")
    let text = input.value
    if(text === "") return

    tasksList.push({text:text, done:false})
    input.value=""
    show()
}






function toggle(index){
    tasksList[index].done = !tasksList[index].done
    show()
}






function remove(index){
    tasksList.splice(index,1)
    show()
}









function setFilter(type){
    filter = type
    show()
}

  







function show(){
    let list = document.getElementById("list")
    list.innerHTML=""

    tasksList.forEach((task,index)=>{
        if(filter==="active" && task.done) return
        if(filter==="done" && !task.done) return

        let li = document.createElement("li")
        li.style.background = colors[index % colors.length]

        if(task.done){
            li.classList.add("done")
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="icons">
                <button class="doneBtn" onclick="toggle(${index})">✔</button>
                <button class="deleteBtn" onclick="remove(${index})">🗑</button>
            </div>
        `

        list.appendChild(li)
    })
}