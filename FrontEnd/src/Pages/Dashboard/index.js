import React from 'react';
import { Card, Space, Typography } from 'antd';
import { DSCards } from '../../Components/DScards';



const DashBoard = () => {
  return (
    <div className="dashboard" style={{ padding: "30px" }}>
      <Space direction="vertical" size={"small"} wrap={true}>
        <Typography.Title level={4} className="page-title"></Typography.Title>
        <DSCards />
        <Space direction="horizontal" wrap={true}>
          
          <Card>
           
          </Card>
        </Space>
      </Space>
    </div>
  );
};

export default DashBoard;
