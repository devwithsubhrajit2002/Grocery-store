import React, { useState } from 'react';
import axios from 'axios';

const RegisterPage = () => {
    const [user, setUser] = useState({ name: '', email: '', password: '', address: '', role: 'customer' });

    const handleChange = e => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        axios.post('/api/users/register', user)
            .then(response => console.log(response.data))
            .catch(error => console.error(error));
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" value={user.name} onChange={handleChange} placeholder="Name" />
            <input type="email" name="email" value={user.email} onChange={handleChange} placeholder="Email" />
            <input type="password" name="password" value={user.password} onChange={handleChange} placeholder="Password" />
            <input type="text" name="address" value={user.address} onChange={handleChange} placeholder="Address" />
            <select name="role" value={user.role} onChange={handleChange}>
                <option value="customer">Customer</option>
                <option value="retailer">Retailer</option>
            </select>
            <button type="submit">Register</button>
        </form>
    );
};

export default RegisterPage;
