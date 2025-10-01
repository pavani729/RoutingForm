import React from 'react'

import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import { setName, setAge, setCheck, setDrop, setDate, setEmail, setPhone, setRadio, setAddress, setTodo, setTodoCancel } from "./RoutingSlice"



function RoutingForm() {
    const { firstName, email, phone, age, date, drop, check, radio, address, todo, editindex } = useSelector((state) => state.routing)
    const dispatch = useDispatch();
    const newItem = { firstName, email, phone, age, date, drop, check, radio, address }
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault()

        dispatch(setTodo(newItem))
        navigate('/routingmodal')


    }









    return (
        <div>
            <h1 style={{ margin: '10px', textAlign: 'center', color: 'blue' }}>Task Completed 😁🤪💗</h1>





            <div className="form-container">

                <form onSubmit={handleSubmit} className="form-box">
                    <label className="form-label">firstName:<input type="text" placeholder='enter your name' value={firstName} onChange={(e) => dispatch(setName(e.target.value))} /></label>
                    <label className="form-label">Email: <input type="email" placeholder='enter your email' value={email} onChange={(e) => dispatch(setEmail(e.target.value))} /></label>
                    <label className="form-label">PhoneNumber:<input type="tel" placeholder='enter your number' value={phone} onChange={(e) => dispatch(setPhone(e.target.value))} /></label>
                    <label className="form-label">Age:<input type="number" placeholder='enter your Age' value={age} onChange={(e) => dispatch(setAge(e.target.value))} /></label>
                    <label className="form-label">Date: <input type="date" placeholder='enter your date' value={date} onChange={(e) => dispatch(setDate(e.target.value))} /></label>
                    <label className="form-label">Nationality<select type="select" value={drop} onChange={(e) => dispatch(setDrop(e.target.value))}>Choose nationality

                        <option value='india'>India</option>
                        <option value='russia'>Russia</option>
                        <option value='china'>China</option>
                    </select></label>
                    <label className="form-label">MartialStatus<input type='checkbox' checked={check} onChange={(e) => dispatch(setCheck(e.target.checked))} />Married✅/UnMarried❌</label>
                    <label className="form-label">Gender:<input type='radio' value="male" checked={radio === 'male'} onChange={(e) => dispatch(setRadio(e.target.value))} />Male
                        <input type='radio' value="Female" checked={radio === 'Female'} onChange={(e) => dispatch(setRadio(e.target.value))} />Female
                    </label>
                    <label className="form-label">Address:<textarea type='text' value={address} onChange={(e) => dispatch(setAddress(e.target.value))} /></label>

                    <button type='submit' >{editindex !== null ? "UPDATE" : "SUBMIT"}</button>
                </form>

            </div>




        </div>
    )

}

export default RoutingForm