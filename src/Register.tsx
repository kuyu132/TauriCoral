import React, {useState} from "react";
import "./App.css"
import { Link, useNavigate } from "react-router-dom";


function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    })
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const HandleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError("");
    };

    const HandleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        if (!formData.password || !formData.username || !formData.confirmPassword) {
            setError("请填写所有必须字段");
            setIsLoading(false);
            return;
        }
        if (formData.password != formData.confirmPassword) {
            setError("两次输入的密码不一致");
            setIsLoading(false);
            return;
        }
        if (formData.password.length < 6) {
            setError("密码长度至少6位");
            setIsLoading(false);
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError("请输入有效的邮箱地址");
            setIsLoading(false);
            return;
        }

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            alert("注册成功，请登录");
            navigate('/login');
        } catch (err) {
            setError("注册失败，请重试");
        } finally {
            setIsLoading(false);
        }
    };

    return (<div className="login-container">
        <div className="login-card">
            <div className="login-header">
                <h1>创建账户</h1>
                <p>请填写以下信息完成注册</p>
            </div>
            <form onSubmit={HandleSubmit} className="login-form">
                < div className="input-group">
                    <label htmlFor="username">用户名</label>
                    <input type="text" id="username" name="username" value={formData.username}
                           onChange={HandleInputChange}
                           placeholder="请输入用户名" disabled={isLoading} required/>
                </div>
                <div className="input-group">
                    <label htmlFor="email">邮件</label>
                    <input type="email" id="email" name="email" value={formData.email}
                           onChange={HandleInputChange} placeholder="请输入邮箱地址" disabled={isLoading}
                           required/>
                </div>

                <div className="input-group">
                    <label htmlFor="password">密码</label>
                    <input type="password" id="password" name="password" value={formData.password}
                           onChange={HandleInputChange} placeholder="请输入密码（至少6位）"
                           disabled={isLoading} required/>
                </div>

                <div className="input-group">
                    <label htmlFor="confirmPassword">确认密码</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" onChange={HandleInputChange}
                           placeholder="请再次输入密码"
                           disabled={isLoading}
                           value={formData.confirmPassword}
                           required/>
                </div>

                {error && <div className="error-message">{error}</div>}

                <button type="submit" className="login-button" disabled={isLoading}>
                    {isLoading ? "注册中..." : "注册"}
                </button>
            </form>

            <div className="login-footer">
                <p>已有账户？<Link to='/login' className="signup-link">立即登录</Link></p>
            </div>
        </div>
    </div>)

}

export default Register;
