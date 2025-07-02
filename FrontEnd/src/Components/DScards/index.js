import { Card, Row, Col, Tag, Typography, } from 'antd';
import {
  UsergroupAddOutlined,
  UserOutlined,
  CalendarOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import './index.css';

const { Title, Text } = Typography;

const cardData = [
  {
    title: "Total Patients",
    value: "10",
    subtitle: "Active patients",
    icon: <UsergroupAddOutlined />,
    percent: "+12%",
    color: "green",
  },
  {
    title: "Total Doctors",
    value: "5",
    subtitle: "Registered doctors",
    icon: <UserOutlined />,
    percent: "+3%",
    color: "cyan",
  },
  {
    title: "Appointments Today",
    value: "0",
    subtitle: "Scheduled for today",
    icon: <CalendarOutlined />,
    percent: "+8%",
    color: "blue",
  },
  {
    title: "Revenue",
    value: "₹2,45,000",
    subtitle: "This month",
    icon: <RiseOutlined />,
    percent: "+15%",
    color: "geekblue",
  },
];

export const DSCards = () => {
  return (
    <div className="dashboard-wrapper">
      {/* Dashboard Title */}
      <div className="dashboard-header">
        <Title level={3} style={{ marginBottom: 0 }}>🧠 Admin Dashboard</Title>
        <Text type="secondary">Welcome back, Admin. Monitor and manage the hospital system smartly.</Text>
      </div>

      {/* Summary Cards */}
      <Row gutter={[16, 16]}>
        {cardData.map((card, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card className="ds-card" bordered={false}>
              <div className="ds-card-content">
                <div className="ds-card-icon">{card.icon}</div>
                <div className="ds-card-value">{card.value}</div>
                <div className="ds-card-title">{card.title}</div>
                <div className="ds-card-subtitle">{card.subtitle}</div>
                <Tag color={card.color} className="ds-tag">{card.percent}</Tag>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Recent Appointments */}
      <Card title="📅 Recent Appointments" className="dashboard-card">
        <ul className="appointment-list">
          <li>John Smith with Dr. Michael Chen <Tag color="green">Scheduled</Tag></li>
          <li>Mary Johnson with Dr. James Wilson <Tag color="green">Scheduled</Tag></li>
          <li>David Lee with Dr. Sarah Thompson <Tag color="green">Scheduled</Tag></li>
        </ul>
      </Card>

      {/* Quick Actions */}
      <Card title="⚡ Quick Actions" className="dashboard-card">
        <Row gutter={[16, 16]}>
          {["Manage Patients", "Manage Doctors", "Appointments", "Analytics"].map((label, i) => (
            <Col xs={12} sm={12} md={6} key={i}>
              <button className="quick-btn">{label}</button>
            </Col>
          ))}
        </Row>
      </Card>
    </div>
  );
};