function addTask() {
    let input = document.getElementById('ipt');
    let val = input.value;
    if(val === ''){
        alert('Enter the task');
    }
    else{
        let ul=document.getElementById('TaskList');
        let li=document.createElement('li');
        let checkbox=document.createElement('input');
        checkbox.type='checkbox';
        let textNode=document.createTextNode(val);
        li.appendChild(checkbox);
        li.appendChild(textNode);
        document.getElementById('TaskList').appendChild(li);
        input.value='';        
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                li.style.textDecoration = 'line-through';
            } else {
                li.style.textDecoration = 'none';
            }
        });
    }
}
function clearTasks() {
    let ul = document.getElementById('TaskList');
    if(ul === null){
        alert('No tasks to clear');
    }
    if (confirm('Are you sure you want to clear all tasks?')) {
    ul.style.display = 'none';
    }
}
