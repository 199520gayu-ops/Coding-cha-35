import React, { useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { useForm } from "react-hook-form";

/* =======================
   TODO SLICE
======================= */
const todoSlice = createSlice({
  name: "todo",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      if (action.payload.trim() !== "") {
        state.push({ id: Date.now(), text: action.payload });
      }
    },
    deleteTodo: (state, action) =>
      state.filter(todo => todo.id !== action.payload),
  },
});

/* =======================
   CART SLICE
======================= */
const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      state.push(action.payload);
    },
    removeFromCart: (state, action) =>
      state.filter(item => item.id !== action.payload),
  },
});

/* =======================
   STORE
======================= */
const store = configureStore({
  reducer: {
    todo: todoSlice.reducer,
    cart: cartSlice.reducer,
  },
});

/* =======================
   TODO COMPONENT
======================= */
function TodoApp() {
  const [text, setText] = useState("");
  const todos = useSelector(state => state.todo);
  const dispatch = useDispatch();

  return (
    <div style={card}>
      <h2>📝 Todo App</h2>

      <input
        style={input}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter todo"
      />

      <button
        style={btnPrimary}
        onClick={() => {
          dispatch(todoSlice.actions.addTodo(text));
          setText("");
        }}
      >
        Add Todo
      </button>

      {todos.map(todo => (
        <div key={todo.id} style={listItem}>
          {todo.text}
          <button
            style={btnDanger}
            onClick={() =>
              dispatch(todoSlice.actions.deleteTodo(todo.id))
            }
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}

/* =======================
   CART COMPONENT
======================= */
function CartApp() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Headphones" },
  ];

  return (
    <div style={card}>
      <h2>🛒 Ecommerce Cart</h2>

      {products.map(p => (
        <button
          key={p.id}
          style={btnSuccess}
          onClick={() =>
            dispatch(cartSlice.actions.addToCart(p))
          }
        >
          Add {p.name}
        </button>
      ))}

      <h4>Cart Items:</h4>
      {cart.map(item => (
        <div key={item.id} style={listItem}>
          {item.name}
          <button
            style={btnDanger}
            onClick={() =>
              dispatch(cartSlice.actions.removeFromCart(item.id))
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

/* =======================
   CONTACT FORM
======================= */
function ContactForm() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = data => {
    alert("Form Submitted:\n" + JSON.stringify(data, null, 2));
    reset();
  };

  return (
    <div style={card}>
      <h2>📩 Contact Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          style={input}
          {...register("name", { required: true })}
          placeholder="Name"
        />

        <input
          style={input}
          {...register("email", { required: true })}
          placeholder="Email"
        />

        <textarea
          style={textarea}
          {...register("message")}
          placeholder="Message"
        />

        <button style={btnPrimary} type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}

/* =======================
   APP
======================= */
export default function App() {
  return (
    <Provider store={store}>
      <div style={page}>
        <h1 style={title}>🚀 React JS Challenges</h1>

        <div style={grid}>
          <TodoApp />
          <CartApp />
          <ContactForm />
        </div>
      </div>
    </Provider>
  );
}

/* =======================
   MODERN STYLES
======================= */
const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #4f46e5, #6366f1)",
  padding: "40px",
  fontFamily: "Segoe UI, sans-serif",
};

const title = {
  textAlign: "center",
  color: "#fff",
  marginBottom: "30px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "20px",
};

const card = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const textarea = {
  ...input,
  height: "80px",
};

const listItem = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "8px",
};

const btnPrimary = {
  width: "100%",
  padding: "10px",
  background: "#6366f1",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginBottom: "10px",
};

const btnSuccess = {
  width: "100%",
  padding: "8px",
  background: "#22c55e",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginBottom: "8px",
};

const btnDanger = {
  padding: "6px 10px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

