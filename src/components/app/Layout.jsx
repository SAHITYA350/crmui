// import React, { useState } from 'react';
// import { Link, Outlet } from 'react-router-dom';
// import {
//   DashboardOutlined,
//   MenuFoldOutlined,
//   MenuUnfoldOutlined,
//   PieChartOutlined,
//   UploadOutlined,
//   UserOutlined,
//   VideoCameraOutlined,
// } from '@ant-design/icons';
// import { Button, Layout, Menu, theme } from 'antd';
// const { Header, Sider, Content } = Layout;

// const menus = [
//     {
//         key: 'dashboard',
//         label: <Link to="/app/dashboard">Dashboard</Link>,
//         icon: <DashboardOutlined />
//     },
//     {
//         key: 'customers',
//         label: <Link to="/app/customers">Customers</Link>,
//         icon: <UserOutlined />
//     },
//     {
//         key: 'Calls & Logs',
//         label: <Link to="/app/logs">Call & Logs</Link>,
//         icon: <PieChartOutlined />
//     }
// ]

// const App = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const {
//     token: { colorBgContainer, borderRadiusLG },
//   } = theme.useToken();
//   return (
//     <Layout className='min-h-screen!'>
//       <Sider trigger={null} collapsible collapsed={collapsed}>
//         <div className="demo-logo-vertical" />
//         <Menu
//           theme="dark"
//           mode="inline"
//           items={menus}
//         />
//       </Sider>
//       <Layout>
//         <Header style={{ padding: 0, background: colorBgContainer }}>
//           <Button
//             type="text"
//             icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
//             onClick={() => setCollapsed(!collapsed)}
//             style={{
//               fontSize: '16px',
//               width: 64,
//               height: 64,
//             }}
//           />
//         </Header>
//         <Content
//           style={{
//             margin: '24px 16px',
//             padding: 24,
//             minHeight: 280,
//             background: colorBgContainer,
//             borderRadius: borderRadiusLG,
//           }}
//         >
//           <Outlet />
//         </Content>
//       </Layout>
//     </Layout>
//   );
// };
// export default App;



import React, { useState, useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import AppHeader from "../AppHeader";


import {
  DashboardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { Button, Layout, Menu, theme, Dropdown, Avatar, Badge } from 'antd'
const { Header, Sider, Content } = Layout

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [selectedKey, setSelectedKey] = useState('dashboard')
  const location = useLocation()
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  useEffect(() => {
    // Set active menu based on current route
    const path = location.pathname
    if (path.includes('dashboard')) setSelectedKey('dashboard')
    else if (path.includes('customers')) setSelectedKey('customers')
    else if (path.includes('logs')) setSelectedKey('logs')
  }, [location])

  const menus = [
    {
      key: 'dashboard',
      label: <Link to="/app/dashboard">Dashboard</Link>,
      icon: <DashboardOutlined />
    },
    {
      key: 'customers',
      label: <Link to="/app/customers">Customers</Link>,
      icon: <UserOutlined />
    },
    {
      key: 'logs',
      label: <Link to="/app/logs">Call & Logs</Link>,
      icon: <PieChartOutlined />
    }
  ]

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
    },
  ]

  return (
    <Layout className="min-h-screen">
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        breakpoint="lg"
        collapsedWidth="0"
        onBreakpoint={(broken) => {
          console.log(broken);
        }}
        onCollapse={(collapsed, type) => {
          console.log(collapsed, type);
        }}
        style={{
          background: colorBgContainer,
          boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
        }}
      >

           <AppHeader />
        {/* Logo */}
        <div className="p-4 text-center border-b">
          <div className="text-xl font-bold text-blue-500">
            {collapsed ? 'C' : 'CRM Pro'}
          </div>
        </div>
        
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menus}
          style={{ border: 'none', marginTop: '16px' }}
        />
      </Sider>
      
      <Layout>
        <Header 
          style={{ 
            padding: '0 24px', 
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <div className="flex items-center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
              }}
            />
            <span className="text-lg font-semibold text-gray-800 ml-4">
              Customer Relationship Management
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Badge count={5} size="small">
              <Button 
                type="text" 
                icon={<BellOutlined />} 
                shape="circle"
              />
            </Badge>
            
            <Dropdown
              menu={{
                items: userMenuItems,
              }}
              placement="bottomRight"
              arrow
            >
              <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-lg">
                <Avatar 
                  size="small" 
                  style={{ backgroundColor: '#87d068' }}
                  icon={<UserOutlined />}
                />
                <span className="text-sm font-medium">Admin User</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            overflow: 'auto'
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default AppLayout