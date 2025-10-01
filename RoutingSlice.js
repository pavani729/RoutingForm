import { createSlice } from "@reduxjs/toolkit";

const routing = createSlice({
    name: 'todo',
    initialState: {
        firstName: '',
        email: '',
        phone: '',
        age: '',
        date: '',
        drop: '',
        check: false,
        radio: '',
        address: '',
        todo: [],
        editindex: null,
    },
    reducers: {
        setName: (state, action) => {
            state.firstName = action.payload
        },
        setEmail: (state, action) => {
            state.email = action.payload
        },
        setPhone: (state, action) => {
            state.phone = action.payload
        },
        setAge: (state, action) => {
            state.age = action.payload
        },
        setDate: (state, action) => {
            state.date = action.payload
        },
        setCheck: (state, action) => {
            state.check = action.payload
        },
        setRadio: (state, action) => {
            state.radio = action.payload
        },
        setDrop: (state, action) => {
            state.drop = action.payload
        },
        setAddress: (state, action) => {
            state.address = action.payload
        },
        // todo action

        setTodo: (state, action) => {

            const newItem = action.payload
            if (state.editindex !== null) {
                state.todo[state.editindex] = newItem;
                state.editindex = null;
            } else {

                state.todo.push(newItem)
            }

            // clear inputs 
            state.firstName = '';
            state.email = '';
            state.age = '';
            state.phone = '';
            state.drop = '';
            state.check = false;
            state.radio = '';
            state.address = '';
            state.date = '';
            state.editindex = null;

        },
        setTodoDelete: (state, action) => {
            state.todo = state.todo.filter((_, i) => i !== action.payload)
        },
        setTodoEdit: (state, action) => {
            const { item, index } = action.payload
            state.firstName = item.firstName;
            state.email = item.email;
            state.phone = item.phone;
            state.age = item.age;
            state.date = item.date;
            state.drop = item.drop;
            state.check = item.check;
            state.radio = item.radio;
            state.address = item.address;
            state.editindex = index;//
        }
        ,
        setTodoCancel: (state) => {
            state.firstName = '';
            state.email = '';
            state.age = '';
            state.phone = '';
            state.drop = '';
            state.check = false;
            state.radio = '';
            state.address = '';
            state.date = '';
            state.editindex = null;
        }
    }
})
export default routing.reducer
export const { setName, setAge, setCheck, setDrop, setDate, setEmail, setPhone, setRadio, setAddress, setTodo, setTodoDelete, setTodoEdit, setTodoCancel } = routing.actions