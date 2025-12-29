import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// API Base URL - your NestJS backend
const API_URL = 'http://localhost:3000/todo';

// TypeScript interfaces
interface Todo {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
}

function App() {
  // State management
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Edit states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // Fetch all todos when component loads
  useEffect(() => {
    fetchTodos();
  }, []);

  // Function to fetch all todos from backend
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get<Todo[]>(API_URL);
      setTodos(response.data);
    } catch (err) {
      setError('Failed to fetch todos. Make sure your backend is running on port 3000!');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Function to create a new todo
  const handleCreateTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Please enter a title!');
      return;
    }

    try {
      const response = await axios.post<Todo>(API_URL, {
        title: title,
        description: description
      });
      
      // Add new todo to the list
      setTodos([...todos, response.data]);
      
      // Clear the form
      setTitle('');
      setDescription('');
      
      alert('Todo created successfully!');
    } catch (err) {
      alert('Failed to create todo!');
      console.error('Error creating todo:', err);
    }
  };

  // Function to mark todo as completed
  const handleMarkCompleted = async (id: number) => {
    try {
      const response = await axios.patch<Todo>(`${API_URL}/${id}/complete`);
      
      // Update the todo in the list
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ));
      
      alert('Todo marked as completed!');
    } catch (err) {
      alert('Failed to mark todo as completed!');
      console.error('Error marking completed:', err);
    }
  };

  // Function to delete a todo
  const handleDeleteTodo = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      
      // Remove todo from the list
      setTodos(todos.filter(todo => todo.id !== id));
      
      alert('Todo deleted successfully!');
    } catch (err) {
      alert('Failed to delete todo!');
      console.error('Error deleting todo:', err);
    }
  };

  // Function to start editing
  const handleStartEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  // Function to save edited todo
  const handleSaveEdit = async (id: number) => {
    try {
      const response = await axios.patch<Todo>(`${API_URL}/${id}`, {
        title: editTitle,
        description: editDescription
      });
      
      // Update the todo in the list
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ));
      
      // Exit edit mode
      setEditingId(null);
      
      alert('Todo updated successfully!');
    } catch (err) {
      alert('Failed to update todo!');
      console.error('Error updating todo:', err);
    }
  };

  // Function to cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  };

  return (
    <div className="App">
      <header>
        <h1>📝 My Todo App</h1>
        <p className="subtitle">Built with React & NestJS</p>
      </header>

      <div className="todo-container">
        {/* Add Todo Form */}
        <form className="add-todo-form" onSubmit={handleCreateTodo}>
          <h2>Add New Todo</h2>
          
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              placeholder="Enter todo title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Enter todo description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Todo
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading">
            Loading todos...
          </div>
        )}

        {/* Todo List */}
        {!loading && (
          <>
            <h2>My Todos ({todos.length})</h2>
            
            {todos.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <h3>No todos yet!</h3>
                <p>Create your first todo above to get started.</p>
              </div>
            ) : (
              <ul className="todo-list">
                {todos.map((todo) => (
                  <li 
                    key={todo.id} 
                    className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}
                  >
                    {editingId === todo.id ? (
                      // Edit Mode
                      <div className="edit-form">
                        <div className="form-group">
                          <label>Title</label>
                          <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label>Description</label>
                          <textarea
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                          />
                        </div>
                        <div className="edit-actions">
                          <button 
                            className="btn btn-success"
                            onClick={() => handleSaveEdit(todo.id)}
                          >
                            Save
                          </button>
                          <button 
                            className="btn btn-secondary"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      // View Mode
                      <>
                        <div className="todo-header">
                          <h3 className="todo-title">{todo.title}</h3>
                          <span className="todo-status">
                            {todo.isCompleted ? 'Completed' : 'Pending'}
                          </span>
                        </div>

                        <p className="todo-description">
                          {todo.description || 'No description provided'}
                        </p>

                        <div className="todo-actions">
                          {!todo.isCompleted && (
                            <button 
                              className="btn btn-success"
                              onClick={() => handleMarkCompleted(todo.id)}
                            >
                              ✓ Mark Complete
                            </button>
                          )}
                          
                          <button 
                            className="btn btn-secondary"
                            onClick={() => handleStartEdit(todo)}
                          >
                            ✏️ Edit
                          </button>
                          
                          <button 
                            className="btn btn-danger"
                            onClick={() => handleDeleteTodo(todo.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>

                        <div className="todo-id">ID: {todo.id}</div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
