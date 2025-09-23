import { Layout } from 'antd'
import React from 'react'
import { Outlet } from 'react-router-dom';
const {Content} = Layout;

interface ContentWrapperProps {
    bgColor?: string;
}
const ContentWrapper = ({bgColor = "#fff"}:ContentWrapperProps ) => {
  return (
    <div>
      <Content 
        style={{ 
            minHeight: 360,
            background: bgColor, 
            borderRadius: 8,
            boxShadow: "0 2px 8px #f0f1f2",
            padding: 24
        }}
      >
        <Outlet/>
      </Content>
    </div>
  )
}

export default ContentWrapper
