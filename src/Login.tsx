import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import './Login.css'
import {invoke} from "@tauri-apps/api/core";
import Register from "./Register.tsx";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(
        {
            "username": "",
            "password": "",
        }
    );
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError("");
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        if (!formData.username || !formData.password) {
            setError("请填写用户名或密码");
            setIsLoading(false);
            return;
        }

        // 模拟请求
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            if (formData.username === "admin" && formData.password === "123456") {
                alert("登录成功");
                navigate('/home');
            } else {
                setError("用户名或密码错误");
            }
        } catch (err) {
            setError("登录失败，请重试");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>欢迎回来</h1>
                    <p>请登录您的账户</p>
                </div>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label htmlFor="username">用户名</label>
                        <input type="text" id="username"
                               name="username"
                               value={formData.username} onChange={handleInputChange} placeholder="请输入用户名"
                               disabled={isLoading} required/>
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">密码</label>
                        <input type="password" id="password" name="password" value={formData.password}
                               onChange={handleInputChange}
                               placeholder="请输入密码" disabled={isLoading} required/>
                    </div>

                    {error && <div className="error-message">{error}</div>}
                    <button type="submit" className="login-button"
                            disabled={isLoading}>{isLoading ? "登录中..." : "登录"}</button>
                </form>

                <div className="login-footer"><a href="#">忘记密码？</a>
                    <p>还没有账户？<Link to="/register" className="signup-link">立即注册</Link></p>
                </div>
            </div>
        </div>
    );

}

export default Login;
