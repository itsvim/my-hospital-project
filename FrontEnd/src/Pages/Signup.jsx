import React from "react";
import { Form, Input, Button, Typography } from "antd";
import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./Signup.css";
import simg from "../assets/simg.png"; // 🔁 Import the image

const { Title } = Typography;

const Signup = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    console.log("Form Values:", values);
    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  return (
    <div className="signup-container">
      {/* ✅ Left – Signup Form */}
      <div className="signup-left">
        <div className="signup-form-box">
          <Title level={3}>Create an account</Title>

          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please enter your name!" }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Enter Your Name" size="large" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Invalid email!" },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="Enter Your Email" size="large" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter your password!" }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Enter Your Password" size="large" />
            </Form.Item>

            <Form.Item>
              <Button className="signup-button" htmlType="submit" block size="large">
                Sign Up
              </Button>
            </Form.Item>

            <p style={{ textAlign: "center" }}>
              Already have an account?{" "}
              <span className="login-link" onClick={() => navigate("/")}>
                Login
              </span>
            </p>
          </Form>
        </div>
      </div>

      {/* ✅ Right – Image */}
      <div className="signup-right">
        <img src={simg} alt="Smart Health" className="signup-image" />
      </div>
    </div>
  );
};

export default Signup;
