import { useEffect, useState } from 'react';
import API from '../api/axios';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // State for handling inline editing
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // 1. Fetch data from DB on component mount
  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/tasks');
      setTasks(data); // This populates your list
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Add Task logic
  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await API.post('/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks(); // Refresh list after adding
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // 3. Delete Task logic
  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await API.delete(`/tasks/${id}`);
        fetchTasks(); // Refresh list after deleting
      } catch (err) {
        console.error("Error deleting task:", err);
      }
    }
  };

  // 4. Update/Edit Task logic
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
  };

  const saveEdit = async (id) => {
    try {
      await API.put(`/tasks/${id}`, { title: editTitle, description: editDescription });
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      console.error("Error toggling status:", err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">TaskFlow Dashboard</h1>
        <p className="text-gray-500 mt-2">Manage your internship assignments and daily goals.</p>
      </header>

      {/* CREATE TASK FORM */}
      <form onSubmit={addTask} className="bg-white p-6 shadow-md rounded-xl mb-10 border border-gray-100">
        <div className="grid grid-cols-1 gap-4">
          <input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done? (Title)" 
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-lg font-medium"
            required 
          />
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add some details or a description..." 
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
          />
          <button type="submit" className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all font-bold shadow-lg shadow-blue-200">
            + Create New Task
          </button>
        </div>
      </form>

      {/* TASK LIST DISPLAY */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Current Tasks ({tasks.length})</h2>
        
        {tasks.map((task) => (
          <div key={task._id} className={`bg-white p-5 shadow-sm rounded-xl border-l-8 transition-all ${task.completed ? 'border-green-400 bg-gray-50' : 'border-blue-500'}`}>
            <div className="flex items-start justify-between">
              
              {/* CONTENT AREA */}
              <div className="flex gap-4 items-start flex-1">
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleComplete(task)}
                  className="mt-1.5 h-5 w-5 cursor-pointer accent-blue-600"
                />
                
                <div className="flex-1">
                  {editingId === task._id ? (
                    <div className="space-y-2">
                      <input 
                        value={editTitle} 
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full border p-1 rounded font-bold"
                      />
                      <textarea 
                        value={editDescription} 
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="w-full border p-1 rounded text-sm text-gray-600"
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className={`font-bold text-xl ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                        {task.title}
                      </h3>
                      <p className={`text-sm mt-1 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                        {task.description || "No description provided."}
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col gap-2 ml-4">
                {editingId === task._id ? (
                  <button onClick={() => saveEdit(task._id)} className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-bold hover:bg-green-200">
                    Save
                  </button>
                ) : (
                  <button onClick={() => startEdit(task)} className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm font-medium hover:bg-blue-100 hover:text-blue-600">
                    Edit
                  </button>
                )}
                <button onClick={() => deleteTask(task._id)} className="bg-red-50 text-red-500 px-3 py-1 rounded text-sm font-medium hover:bg-red-500 hover:text-white transition">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed">
            <p className="text-gray-400 text-lg">No tasks found. Start by creating one above!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;