## 📇 React Contact Manager

A clean and beginner-friendly Contact Manager application built using React. This project allows users to add and view contacts by entering a name and mobile number through a controlled form. The main goal of this project is to understand how real-world form handling and state management work in React applications.

---

## 📸 Screenshot

![React Contact Manager Screenshot](./src/assets/images/screenshot.png)


---

## 🚀 Features

- Add contacts with name and mobile number
- Controlled form inputs using React hooks
- Dynamic rendering of contact list
- Basic validation to prevent empty submissions
- Clean and simple UI layout
- Immutable state updates following React best practices

---

## 🛠️ Tech Stack

- React
- React Hooks (`useState`)
- CSS / SCSS
- Vite

---

## 📂 Project Structure
```
src/
├── App.jsx
├── main.jsx
├── index.css / style.scss
```

---

## 🧠 React Concepts Used

- useState hook
- Controlled components
- Form handling with onSubmit
- Updating array state immutably
- Conditional rendering
- Rendering lists with unique keys

---

## ⚙️ How It Works

1. User enters a name and mobile number in the form
2. On form submission:
   - Input values are stored in React state
   - A new contact object is created
   - The contact is added to the list without mutating state
3. Contacts are rendered dynamically using map
4. Form inputs reset after successful submission

---

## 📌 Core Logic Example

setAllusers([...Allusers, newUser]);

This ensures a new array is created instead of mutating existing state, allowing React to correctly detect changes and re-render the UI.

---

## ▶️ Getting Started

Clone the repository:
```
https://github.com/dev-hamza03/react-contact-manager
```

Navigate to the project folder:
```
cd react-contact-manager
```

Install dependencies:
```
npm install
```

Run the development server:
```
npm run dev
```

---

## 🎯 Future Enhancements

- Delete contacts
- Edit contacts
- Persist contacts using localStorage
- Search and filter functionality
- Improved UI and animations

---

## 📖 Learning Outcome

This project helped in understanding core React concepts such as state management with hooks, controlled forms, immutability, and dynamic list rendering. It serves as a solid foundation for building real-world React applications.

---

## 🙌 Acknowledgement

Built as part of my React learning journey. More features and improvements will be added in future updates 🚀
