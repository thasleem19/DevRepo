import React, { useState } from 'react';

export default function Register() {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');

    return (
        <div className="container min-vh-100 d-flex justify-content-center align-items-center">

            <div className="card shadow border-0 p-4" style={{ width: '450px', borderRadius: '15px' }}>

                <h3 className="text-center fw-bold mb-2">Create Account</h3>
                <p className="text-muted text-center mb-4">
                    Register your account
                </p>

                <form>

                    {/* Username */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Role */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Role</label>
                        <select
                            className="form-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    {/* Forgot Password */}
                    <div className="text-end mb-3">
                        <a href="/forgot-password" className="text-decoration-none">
                            Forgot Password?
                        </a>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 fw-semibold">
                        Register
                    </button>

                </form>

            </div>
        </div>
    );
}
