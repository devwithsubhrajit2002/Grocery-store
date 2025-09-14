import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import RetailerPage from './pages/RetailerPage';
import jwt_decode from 'jwt-decode';

const App = () => {
    const [auth, setAuth] = useState(false);
    const [role, setRole] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const decoded = jwt_decode(token);
            setAuth(true);
            setRole(decoded.role);
        }
    }, []);

    return (
        <Router>
            <Switch>
                <Route path="/" exact component={HomePage} />
                <Route path="/login" component={LoginPage} />
                <Route path="/register" component={RegisterPage} />
                <Route path="/retailer">
                    {auth && role === 'retailer' ? <RetailerPage /> : <Redirect to="/login" />}
                </Route>
            </Switch>
        </Router>
    );
};

export default App;
