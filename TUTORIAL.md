# Todo App - React Frontend

This is a React frontend application for the NestJS Todo API.

## 📋 What This App Does

This app lets you:
- ✅ Create new todos
- 📝 View all your todos
- ✏️ Edit existing todos
- ✓ Mark todos as completed
- 🗑️ Delete todos

## 🚀 How to Run

### Step 1: Start the Backend (NestJS API)
Open a terminal and run:
```bash
cd todo-api
npm run start:dev
```
The backend should run on `http://localhost:3000`

### Step 2: Start the Frontend (React App)
Open a NEW terminal and run:
```bash
cd todo-frontend
npm run dev
```
The frontend will run on `http://localhost:5173`

### Step 3: Open in Browser
Open your browser and go to: `http://localhost:5173`

## 🎯 How to Use the App

1. **Add a Todo**: Fill in the title and description, then click "Add Todo"
2. **Mark as Complete**: Click "✓ Mark Complete" button
3. **Edit a Todo**: Click "✏️ Edit", make changes, then click "Save"
4. **Delete a Todo**: Click "🗑️ Delete" (you'll be asked to confirm)

## 📚 React Concepts Used (Learning Points)

### 1. **State Management with useState**
```javascript
const [todos, setTodos] = useState([]);
```
- `useState` is a Hook that lets you add state to your component
- `todos` is the current value
- `setTodos` is the function to update it

### 2. **Side Effects with useEffect**
```javascript
useEffect(() => {
  fetchTodos();
}, []);
```
- `useEffect` runs code when component loads
- Empty `[]` means it runs only once when component mounts

### 3. **Event Handling**
```javascript
onChange={(e) => setTitle(e.target.value)}
```
- Functions that respond to user actions (typing, clicking, etc.)

### 4. **Forms**
```javascript
<form onSubmit={handleCreateTodo}>
```
- `onSubmit` handles form submission
- `e.preventDefault()` prevents page reload

### 5. **Conditional Rendering**
```javascript
{loading && <div>Loading...</div>}
{todos.length === 0 ? <EmptyState /> : <TodoList />}
```
- Show different content based on conditions

### 6. **Lists and Keys**
```javascript
{todos.map((todo) => (
  <li key={todo.id}>...</li>
))}
```
- `.map()` creates a list item for each todo
- `key` helps React identify which items changed

### 7. **API Calls with Axios**
```javascript
const response = await axios.get(API_URL);
```
- `axios` makes HTTP requests to the backend
- `async/await` handles asynchronous operations

## 🗂️ File Structure

```
todo-frontend/
├── src/
│   ├── App.jsx       # Main component with all the logic
│   ├── App.css       # Styling for the app
│   ├── main.jsx      # Entry point
│   └── index.css     # Global styles
├── package.json      # Dependencies
└── vite.config.ts    # Vite configuration
```

## 🎨 Key Features Explained

### Creating a Todo
1. User fills form with title and description
2. On submit, `handleCreateTodo` is called
3. Makes POST request to backend
4. Adds new todo to the list
5. Clears the form

### Marking Complete
1. User clicks "Mark Complete" button
2. Makes PATCH request to `/todo/:id/complete`
3. Updates the todo in the state
4. UI shows it as completed (green background, strikethrough)

### Editing a Todo
1. Click "Edit" button sets `editingId` state
2. Shows form fields with current values
3. User makes changes and clicks "Save"
4. Makes PATCH request with new data
5. Updates todo in state and exits edit mode

### Deleting a Todo
1. User clicks "Delete" button
2. Confirmation dialog appears
3. If confirmed, makes DELETE request
4. Removes todo from the state

## 🛠️ Technologies Used

- **React** - UI library
- **Vite** - Build tool (faster than Create React App)
- **Axios** - HTTP client for API requests
- **CSS** - Styling

## 🐛 Troubleshooting

### "Failed to fetch todos"
- Make sure backend is running on port 3000
- Check backend terminal for errors

### Page is blank
- Check browser console for errors (F12)
- Make sure you're on `http://localhost:5173`

### Changes not showing
- Try refreshing the page (F5)
- Check if backend is responding

## 📖 Next Steps to Learn

1. **Add Search**: Filter todos by title
2. **Add Categories**: Group todos by category
3. **Add Due Dates**: Set deadlines for todos
4. **Local Storage**: Save todos in browser
5. **Dark Mode**: Toggle between light/dark theme

## 💡 Tips for Beginners

- Open browser DevTools (F12) to see console logs
- Read error messages carefully - they usually tell you what's wrong
- Experiment! Try changing colors, text, or adding new features
- Use `console.log()` to debug: `console.log('todos:', todos)`

Happy Coding! 🎉
