// src/Pages/Login.js
import React from "react";
import axios from "axios";
import { Form, Input, Button, Typography, message } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const { Title } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    const { email, password } = values;

    try {
      const response = await axios.post("http://localhost:8000/api/login/", {
        username: email,
        password,
      });

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("access", response.data.access);

      message.success("Welcome Login successful!");
      navigate("/dashboard");
    } catch (error) {
      if (error.response && error.response.data) {
        message.error(error.response.data.detail || "Invalid credentials.");
      } else {
        message.error("Server error. Please try again later.");
      }
      console.error("Login Error:", error);
    }
  };

  return (
    <div className="login-container">
      {/* ✅ Left side – Quote */}
      <div className="login-left">
        <blockquote>
          <p className="quote">
            "Let us give our children a clean environment and good health -
             the foundation of a developed nation."
          </p>
          <footer>
            <strong>Julius Winfield</strong><br />
            <small>CEO, Acme Inc</small>
          </footer>
        </blockquote>
      </div>

      {/* ✅ Right side – Form */}
      <div className="login-right">
        <div className="login-form-box">
          <Title level={3}>Login to your account</Title>
          

          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Invalid email!" },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter Your Email"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter your password!" }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter Your Password"
                size="large"
              />
            </Form.Item>

            <div className="forgot-text" onClick={() => navigate("/forgot-password")}>
              Forgot Password?
            </div>

            <Form.Item>
              <Button className="login-button" htmlType="submit" block size="large">
                Login
              </Button>
            </Form.Item>
            <center><p>
            Don't have an account?{" "}
            <span className="signup-link" onClick={() => navigate("/signup")}>
              Sign Up
            </span>
          </p></center>
          </Form>

        </div>
      </div>
      
    </div>

  );
};

export default Login;
