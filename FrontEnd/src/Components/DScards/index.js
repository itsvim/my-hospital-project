import { Card, Row, Col, Tag, Typography, Button } from 'antd';
import {
  UsergroupAddOutlined,
  UserOutlined,
  CalendarOutlined,
  RiseOutlined,
  DashboardOutlined,
  EnvironmentOutlined,
  SearchOutlined,
  HeartOutlined,
  CommentOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import './index.css';

const { Title, Text } = Typography;

const cardData = [
  {
    title: "Total Patients",
    value: "1,247",
    subtitle: "Active patients",
    icon: <UsergroupAddOutlined />,
    percent: "+12%",
    color: "green",
  },
  {
    title: "Total Doctors",
    value: "89",
    subtitle: "Available doctors",
    icon: <UserOutlined />,
    percent: "+3%",
    color: "cyan",
  },
  {
    title: "Appointments Today",
    value: "156",
    subtitle: "Scheduled today",
    icon: <CalendarOutlined />,
    percent: "+8%",
    color: "blue",
  },
  {
    title: "Revenue",
    value: "$127,430",
    subtitle: "This month",
    icon: <RiseOutlined />,
    percent: "+15%",
    color: "purple",
  },
];

const quickActions = [
  { label: "Manage Patients", color: "blue", icon: <UsergroupAddOutlined /> },
  { label: "Manage Doctors", color: "green", icon: <UserOutlined /> },
  { label: "Appointments", color: "orange", icon: <CalendarOutlined /> },
  { label: "Analytics", color: "purple", icon: <RiseOutlined /> },
];

const hospitalManagement = [
  { label: "Dashboard", icon: <DashboardOutlined /> },
  { label: "Hospital Monitoring", icon: <SearchOutlined /> },
  { label: "Emergency Alerts", icon: <AlertOutlined /> },
  { label: "TN Hospital Map View", icon: <EnvironmentOutlined /> },
  { label: "Doctor-Nurse Availability", icon: <HeartOutlined /> },
  { label: "Feedback & Complaints", icon: <CommentOutlined /> },
];

export const DSCards = () => {
  return (
    <div className="dashboard-wrapper">
      {/* Header Section */}
      <div className="dashboard-header">
        <Title level={3} style={{ marginBottom: 0 }}>
          🧠 Welcome to Hospital Management Dashboard
        </Title>
        <Text type="secondary">
          Monitor your hospital operations and manage resources efficiently
        </Text>
      </div>

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        {cardData.map((card, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card bordered={false} className="ds-card">
              <div className="ds-card-content">
                <div className="ds-card-icon">{card.icon}</div>
                <div className="ds-card-value">{card.value}</div>
                <div className="ds-card-title">{card.subtitle}</div>
                <Tag color={card.color} className="ds-tag">
                  {card.percent}
                </Tag>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Quick Actions */}
      <Title level={5} style={{ marginTop: 32 }}>Quick Actions</Title>
      <Row gutter={[16, 16]}>
        {quickActions.map((action, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Button
              block
              style={{ backgroundColor: action.color, color: "#fff", fontWeight: 'bold' }}
              icon={action.icon}
            >
              {action.label}
            </Button>
          </Col>
        ))}
      </Row>

      {/* Hospital Management Grid */}
      <Title level={5} style={{ marginTop: 32 }}>Hospital Management</Title>
      <Row gutter={[16, 16]}>
        {hospitalManagement.map((item, index) => (
          <Col xs={24} sm={12} md={8} key={index}>
            <Card
              hoverable
              className="management-card"
              style={{
                textAlign: "center",
                padding: "16px 0",
                borderRadius: 12,
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontWeight: "500" }}>{item.label}</div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
