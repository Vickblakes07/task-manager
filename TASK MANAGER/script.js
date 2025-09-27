let tasks = [];
        let currentFilter = 'all';
        
      
        const taskInput = document.getElementById('taskInput');
        const addTaskBtn = document.getElementById('addTaskBtn');
        const taskList = document.getElementById('taskList');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const totalCountEl = document.getElementById('totalCount');
        const pendingCountEl = document.getElementById('pendingCount');
        const completedCountEl = document.getElementById('completedCount');
        
    
        addTaskBtn.addEventListener('click', addTask);
        taskInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                
                filterBtns.forEach(b => b.classList.remove('active'));
            
                this.classList.add('active');
                
                currentFilter = this.getAttribute('data-filter');
                
                renderTasks();
            });
        });
        
        
        
      
        function addTask() {
            
            const taskText = taskInput.value.trim();
            
           
            if (taskText === '') {
                alert('Please enter a task!');
                return;
            }
            
           
            const newTask = {
                id: Date.now(), 
                text: taskText,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            
            tasks.push(newTask);
            
           
            taskInput.value = '';
            
           
            renderTasks();
            
           
            saveTasks();
        }
        
        
        function toggleTask(id) {
            
            const task = tasks.find(task => task.id === id);
            
            
            if (task) {
                task.completed = !task.completed;
                
                
                renderTasks();
                
               
                saveTasks();
            }
        }
        
        function deleteTask(id) {
            
            if (confirm('Are you sure you want to delete this task?')) {
                
                tasks = tasks.filter(task => task.id !== id);
                
                
                renderTasks();
                
               
                saveTasks();
            }
        }
        
       
        function renderTasks() {
           
            taskList.innerHTML = '';
            
           
            let filteredTasks = tasks;
            
            
            switch (currentFilter) {
                case 'pending':
                    filteredTasks = tasks.filter(task => !task.completed);
                    break;
                case 'completed':
                    filteredTasks = tasks.filter(task => task.completed);
                    break;
                
            }
            
       
            if (filteredTasks.length === 0) {
                const emptyState = document.createElement('li');
                emptyState.className = 'empty-state';
                
                
                if (tasks.length === 0) {
                    emptyState.textContent = 'No tasks yet. Add a task to get started!';
                } else {
                    emptyState.textContent = `No ${currentFilter} tasks.`;
                }
                
                taskList.appendChild(emptyState);
            } else {
                
                filteredTasks.forEach(task => {
                    const taskItem = document.createElement('li');
                    taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
                    
                    
                    taskItem.innerHTML = `
                        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
                        <span class="task-text">${task.text}</span>
                        <div class="task-actions">
                            <button class="complete-btn" onclick="toggleTask(${task.id})">
                                ${task.completed ? '↶' : '✓'}
                            </button>
                            <button class="delete-btn" onclick="deleteTask(${task.id})">✕</button>
                        </div>
                    `;
                    
                    taskList.appendChild(taskItem);
                });
            }
            
           
            updateStats();
        }
        
        
        function updateStats() {
           
            const total = tasks.length;
            const completed = tasks.filter(task => task.completed).length;
            const pending = total - completed;
            
          
            totalCountEl.textContent = total;
            pendingCountEl.textContent = pending;
            completedCountEl.textContent = completed;
        }
        
        
        function saveTasks() {
            
            const tasksJSON = JSON.stringify(tasks);
            
            localStorage.setItem('tasks', tasksJSON);
        }
        
        
        function loadTasks() {
            
            const tasksJSON = localStorage.getItem('tasks');
            
           
            if (tasksJSON) {
                tasks = JSON.parse(tasksJSON);
            }
            
           
            renderTasks();
        }
        
      
        function simulateAPICall() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    console.log('Data loaded successfully!');
                    resolve();
                }, 1000);
            });
        }
        
        
        async function initializeApp() {
            console.log('Loading tasks...');
            
         
            await simulateAPICall();
            
           
            loadTasks();
            
            console.log('App initialized successfully!');
        }
        
        
        window.addEventListener('DOMContentLoaded', initializeApp);