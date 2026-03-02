import React, { useState } from 'react';
import './App.css';

function App() {
  // State to hold the list of tasks
  const [tasks, setTasks] = useState([]);
  // State to hold the input value for a new or edited task
  const [newTask, setNewTask] = useState('');
  // State to track the task being edited
  const [editingIndex, setEditingIndex] = useState(null);

  // Add new task or edit an existing task
  const handleSubmit = () => {
    if (newTask.trim()) {
      if (editingIndex === null) {
        // Add new task
        setTasks([...tasks, newTask]);
      } else {
        // Edit existing task
        const updatedTasks = [...tasks];
        updatedTasks[editingIndex] = newTask;
        setTasks(updatedTasks);
        setEditingIndex(null); // Reset editing state after editing
      }
      setNewTask('');
    }
  };

  // Set task to edit mode
  const handleEdit = (task, index) => {
    setNewTask(task);
    setEditingIndex(index); // Set the index of the task being edited
  };

  // Remove task
  const handleRemove = (taskToRemove) => {
    setTasks(tasks.filter(task => task !== taskToRemove));
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>
      <div>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Create a task"
        />
        <button onClick={handleSubmit}>
          {editingIndex === null ? 'Add' : 'Edit'}
        </button>
      </div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => handleEdit(task, index)}>Edit</button>
            <button onClick={() => handleRemove(task)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
