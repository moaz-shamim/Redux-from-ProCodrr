### What is Redux ?

Redux is a JavaScript library used for application state management storing all of the applications state in a predictable and consistent way using a single store and unidirectional data flow, making it easier to manage and debug the state of complex applications.

Redux’s Core Principles :

Redux operates according to a single source of truth. state is stored in one central place called the store. This makes it easy to track, debug, and manage the state.

The state is read-only. To change state, we must declare an action that describes the changes to made in the store.

changes in State can only be made using pure functions called reducers.

### When to use Redux ?

Redux becomes useful when state is updated from many places, passed through many components (props drilling), or difficult to track using props or Context.

### What is an action in Redux?

Actions are JavaScript objects that send data regarding what you want to do to the store. They are sent using store.dispatch(). Actions must have a type key pointing to a value indicating the action to be performed. Optionally, actions can also include a payload.

```js
const ADD_TODO = 'ADD_TODO'
{
  type: ADD_TODO,
  text: 'Feed the Cat.'
}
```

### What are Action creators ?

Action creators are functions that return action objects. Using action creators, we can generate actions with dynamic payloads.


```js
function addToDo(toDoText) {
    return { type: ADD_TODO, text: toDoText }
}
```

### What are Reducers ?

Reducers are pure functions that take the current state and an action as input, and return the new state as output. They are used to update the state of an application in response to an action.


```js
// Initial States

const initialState = {
  noteTitle: 'Learn JavaScript',
  priority: 'H',
}

// Define reducers
const reducer = (state=initialState,action) =>{
  switch(action.type){
    case CREATE_NOTE:
        return {
            ...state,
            noteTitle : action.title;
        }
    default:
        return state;

  
  }
}
```

### What is Redux Store ?

A Redux store is the single source of truth that acts as a “container” object to hold the application state. The only way to change the state in Redux is through dispatching associated actions to the store. Redux allows individual components to connect to the store to grab the required state using selectors.

```js
import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterReducer'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
```


### What are selectors?

Selectors are functions that take the Redux state as input and return some derived state or data. They provide an abstraction layer between the state and the components.

Benefits of using selectors:

Simplified state access: Components can access the state without worrying about its structure.

Separation of concerns: Keeps state access logic separate from component logic.


Definition of selector:
```js
export const getUsers = (state) => state.users;

export const getUserById = (state, userId) => state.users.find(user => user.id === userId);
```

Use of Selector : 
```js
import React from 'react';
import { useSelector } from 'react-redux';
import { getUsers, getUserById } from './selectors';

const UserList = () => {
  const users = useSelector(getUsers);
  
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name} - {user.age} years old</li>
      ))}
    </ul>
  );
};

export default UserList;
```

### What are Dispatch ?

In Redux, the dispatch function is a method provided by the Redux store. It is used to dispatch actions to trigger state changes in the application. When an action is dispatched, the Redux store calls the reducer function associated with it, computes the new state, and notifies all subscribers that the state has been updated.

```js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const Counter = () => {
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch({ type: 'INCREMENT' });
  };

  const handleDecrement = () => {
    dispatch({ type: 'DECREMENT' });
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
};

export default Counter;
```


### What is Middleware?

Redux middleware is a function that operates between dispatched actions and reducers, allowing you to intercept actions to perform additional logic, handle side effects, or modify actions before they reach the reducer.

### What is Redux Slice ?

A slice is a collection of reducer and action logic for a single feature of an application, often arranged in a single file. For example, all the reducer logic related to the counter is in counterSlice.

[Deep Dive](https://codefinity.com/courses/v2/a74c1973-c9e4-430d-af64-5e2637414795/e8fc60c8-96e4-4b2f-b956-b59d5a0a8d3f/5ec38fd4-9d70-42a8-9c3a-be9b9eacca93)


### What is mapStateToProps() in Redux ?

mapStateToProps() is a function that maps the state from the Redux store to the props of a React component,  It takes the entire state of redux as an argument and returns an object. Each key-value pair in this object represents a prop-value pair for the connected component.

```js
const mapStateToProps = (state) => {
  return {
    user: state.user,
    todos: state.todos,
  };
};
```

### What is mapDispatchToProps() in Redux ?

mapDispatchToProps() is a function that maps the action creators to the props of a React component . mapDispatchToProps() helps components to dispatch actions to modify that state. This function also takes the entire state as an argument, but it returns an object with functions that dispatch actions.

```js
import { addTodo, removeTodo } from '../actions/todoActions';

const mapDispatchToProps = (dispatch) => {
  return {
    addTodo: (text) => dispatch(addTodo(text)),
    removeTodo: (id) => dispatch(removeTodo(id)),
  };
};
```
[Deep Dive](https://www.dhiwise.com/post/mapstatetoprops-vs-mapdispatchtoprops-showdown)


### What is the connect() function in React-Redux?

The connect() method is a higher-order function thats provides a way for the user to connect the component to the redux store. It provides its connected component with the pieces of the data it needs from the store, and the functions it can use to dispatch actions to the store. 


```js
function connect(mapStateToProps?, mapDispatchToProps?, mergeProps?, options?)
```


### What is the Provider component in React-Redux?

The Provider component supplies the Redux store to the entire React component tree by wrapping the application’s root component, enabling components to access state and dispatch actions without prop drilling.

```js
import { Provider } from "react-redux";
import { store } from "./redux/store.js";

<Provider store={store}>
  <App />
</Provider>
```


### What is the difference between dispatch() and getState() in Redux?

dispatch() is a method used to dispatch an action to the Redux store, while getState() is a method used to retrieve the current state from the Redux store.