# 🎓 Top Courses

A responsive React application that fetches course data from an API and allows users to browse courses by category. Users can like/unlike courses and receive instant feedback using toast notifications.

<p align="center">
  <strong>
    A modern React application that fetches top courses from an API,
    allows users to filter courses by category, and manage their favorite
    courses with an intuitive like/unlike experience.
  </strong>
</p>

<p align="center">
  <a href="https://github.com/adityak71/Top-Courses-Demo">GitHub Repo</a> •
  <a href="https://www.linkedin.com/in/aditya-kumar-lpu">Linkedin</a> •
  <a href="https://i-will-update-it-later.vercel.app">Live Demo</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img src="https://img.shields.io/badge/TailwindCSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white">
  <img src="https://img.shields.io/badge/React%20Toastify-11-FF6B6B?style=for-the-badge">
  <img src="https://img.shields.io/badge/Fetch%20API-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
</p>

---

## 🚀 Project Overview

This project was built to strengthen my understanding of **React fundamentals**, especially component-based architecture, state management, API integration, and React Hooks.

Instead of focusing only on the final UI, this project was an opportunity to understand **how React works internally** and how different components communicate with each other.

---

## ✨ Features

- 📚 Display top courses from an external API
- 🔍 Filter courses by category
- ❤️ Like & Unlike courses
- 🔔 Toast notifications for user actions
- ⏳ Loading spinner while fetching data
- 📱 Responsive layout using Tailwind CSS
- ⚠️ Error handling for failed API requests

---

## 🛠️ Tech Stack

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Hooks
- React Toastify
- Fetch API

---

# 📖 What I Learned

This project helped me understand several important React concepts.

---

## ⚛️ React Fundamentals

- Functional Components
- JSX
- Component-based architecture
- Props
- Conditional Rendering
- Rendering Lists using `map()`
- React Fragments (`<>...</>`)

---

## 🎣 React Hooks

### useState()

- Creating state
- Updating primitive values
- Updating arrays
- Functional state updates

Example:

```jsx
setLikedCourses((prev) =>
    prev.filter((id) => id !== course.id)
);
```

Learned why React passes the previous state as an argument and why functional updates are recommended when the new state depends on the previous state.

---

### useEffect()

Learned

- Component lifecycle
- Running effects after rendering
- Dependency array
- Fetching API data after component mount

```jsx
useEffect(() => {
    fetchData();
}, []);
```

Also learned why `useEffect` itself cannot be asynchronous.

---

## 🌐 API Handling

Learned how to

- Fetch data from APIs
- Parse JSON responses
- Handle loading state
- Handle HTTP errors
- Display user-friendly error messages

Example

```jsx
const response = await fetch(apiUrl);

if (!response.ok) {
    throw new Error("Failed to fetch data");
}
```

---

## 🔄 Async JavaScript

Practiced

- async / await
- try...catch...finally
- Promise handling
- Error propagation

---

## 📦 State Management

Learned when state should belong to

- Parent component
- Child component

Example:

Instead of storing the liked state inside every Card component, I lifted the state to the parent component.

```jsx
const [likedCourses, setLikedCourses] = useState([]);
```

This allowed every Card component to access and update the same data.

---

## 🔼 Lifting State Up

One of the biggest concepts learned.

Instead of

```
Card
 ├── liked
Card
 ├── liked
Card
 ├── liked
```

I used

```
Cards
 └── likedCourses
        │
        ├── Card
        ├── Card
        └── Card
```

which follows React's recommended data flow.

---

## 🔁 Functional State Updates

Learned why this is preferred

```jsx
setLikedCourses((prev) =>
    [...prev, course.id]
);
```

instead of

```jsx
setLikedCourses([...likedCourses, course.id]);
```

Also understood how React internally calls the callback with the latest state.

---

## 🧠 Array Methods

Used

### map()

Rendering UI

```jsx
courses.map(...)
```

---

### filter()

Removing liked courses

```jsx
prev.filter((id) => id !== course.id)
```

---

### includes()

Checking whether a course is already liked

```jsx
likedCourses.includes(course.id)
```

---

### flat()

Flattening nested course arrays

```jsx
Object.values(courses).flat()
```

---

## 🎨 Tailwind CSS

Learned

- Responsive layouts
- Flexbox
- Utility-first styling
- Hover effects
- Spacing
- Typography
- Colors
- Component styling

---

## 🔔 Notifications

Implemented toast notifications

```jsx
toast.success("Liked Successfully");
toast.warning("Like Removed");
toast.error("Something went wrong");
```

---

## ⚠️ Error Handling

Learned to

- Detect API failures
- Show proper error messages
- Prevent application crashes

---

## 🔍 Debugging Skills

While building this project I learned how to debug

- React rendering issues
- State updates
- Props
- API errors
- Hook warnings
- ESLint warnings
- Conditional rendering issues

---

## 🧩 React Best Practices

Learned

- Never mutate state directly
- Keep components reusable
- Lift state only when necessary
- Keep Hooks at the top level
- Pass data using props
- Use unique keys while rendering lists

---


## Screenshots

### Homepage

![Homepage](public/Screenshots/homepage.png)

The home screen shows the main heading and the full courses card grid.

### Filtering

![Filtering](public/Screenshots/filtering.png)

This view shows the filtered card by selecting button card.

### API failed

![Api Failed](public/Screenshots/apiFailed.png)

This screenshot Shows The UI when API gets Failed.

### Loading Bar

![Loading Bar](public/Screenshots/fetchingData.png)

This screenshot shows the Loading Bar While API fetching data.

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Card.jsx
│   ├── Cards.jsx
│   ├── Filter.jsx
│   ├── NavBar.jsx
│   └── Spinner.jsx
│
├── App.jsx
├── data.jsx
└── main.jsx
```

---

## 💡 Challenges I Faced

- Understanding functional updates in `setState()`
- Managing shared state between parent and child components
- Working with nested API response data
- Filtering courses dynamically
- Handling loading and error states
- Understanding React Hook rules
- Debugging re-renders and state updates

---

## 📈 Outcome

This project significantly improved my understanding of React's core concepts. Beyond building a course listing application, I gained practical experience with API integration, state management, hooks, component communication, and debugging. It also reinforced the importance of writing predictable, reusable, and maintainable React components.

---

## 🙌 Acknowledgements

Built while learning React and modern frontend development through hands-on practice.

---

### ⭐ If you found this project helpful, consider giving it a star!


## 👨‍💻 Author

**Aditya Kumar**

Computer Science Engineering Student

Built with ❤️ while learning modern React.js.