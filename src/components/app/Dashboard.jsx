import React, { useEffect, useRef, useMemo } from "react";
import useSWR from "swr";
import {
  Card,
  Row,
  Col,
  Statistic,
  List,
  Tag,
  Progress,
  Empty,
  Spin,
} from "antd";
import {
  TeamOutlined,
  PhoneOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ArrowUpOutlined,
} from "@ant-design/icons";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { gsap } from "gsap";
import fetcher from "../../lib/fetcher";

const Dashboard = () => {
  const { data: customerData, isLoading: loadingCustomers } = useSWR(
    "/customer?page=1&limit=10000",
    fetcher
  );
  const { data: logData, isLoading: loadingLogs } = useSWR("/logs", fetcher);

  const statsRef = useRef(null);
  const chartsRef = useRef(null);

  // GSAP animations
  useEffect(() => {
    gsap.fromTo(
      ".stat-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 }
    );

    gsap.fromTo(
      ".chart-container",
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.3,
      }
    );
  }, []);

  // Extract dynamic data (compute before the early return so hooks are called in a stable order)
  const totalCustomers = customerData?.total || 0;
  const customers = useMemo(() => customerData?.customers || [], [customerData?.customers]);
  const totalLogs = logData?.length || 0;

  // Calculate dynamic status distribution
  const statusCount = useMemo(() => {
    const counts = { pending: 0, hot: 0, cold: 0, closed: 0, denied: 0 };
    customers.forEach((c) => {
      const s = c.status?.toLowerCase();
      if (counts[s] !== undefined) counts[s] += 1;
    });
    return counts;
  }, [customers]);

  // Handle loading state
  if (loadingCustomers || loadingLogs)
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Spin size="large" tip="Loading Dashboard..." />
      </div>
    );

  const statusData = Object.entries(statusCount).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    color:
      name === "pending"
        ? "#faad14"
        : name === "hot"
        ? "#ff4d4f"
        : name === "cold"
        ? "#1890ff"
        : name === "closed"
        ? "#52c41a"
        : "#722ed1",
  }));

  // Weekly simulated call data (can later come from logs)
  const callData = [
    { name: "Mon", calls: 40, completed: 24 },
    { name: "Tue", calls: 30, completed: 13 },
    { name: "Wed", calls: 20, completed: 18 },
    { name: "Thu", calls: 27, completed: 19 },
    { name: "Fri", calls: 18, completed: 12 },
    { name: "Sat", calls: 23, completed: 15 },
    { name: "Sun", calls: 34, completed: 22 },
  ];

  const recentCustomers = customers.slice(0, 6);

  const getStatusTag = (status) => {
    const colorMap = {
      pending: "orange",
      hot: "red",
      cold: "blue",
      closed: "green",
      denied: "magenta",
    };
    return (
      <Tag color={colorMap[status?.toLowerCase()] || "default"}>
        {status?.toUpperCase()}
      </Tag>
    );
  };

  return (
    <div className="space-y-6 p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* ---------- Statistics Cards ---------- */}
      <div ref={statsRef}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card shadow-lg border-0 rounded-2xl">
              <Statistic
                title="Total Customers"
                value={totalCustomers}
                prefix={<TeamOutlined className="text-blue-500" />}
                valueStyle={{ color: "#3f8600" }}
                suffix={<ArrowUpOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card shadow-lg border-0 rounded-2xl">
              <Statistic
                title="Total Call Logs"
                value={totalLogs}
                prefix={<PhoneOutlined className="text-green-500" />}
                valueStyle={{ color: "#1677ff" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card shadow-lg border-0 rounded-2xl">
              <Statistic
                title="Closed Deals"
                value={statusCount.closed}
                prefix={<CheckCircleOutlined className="text-purple-500" />}
                valueStyle={{ color: "#722ed1" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card shadow-lg border-0 rounded-2xl">
              <Statistic
                title="Pending Leads"
                value={statusCount.pending}
                prefix={<ClockCircleOutlined className="text-orange-500" />}
                valueStyle={{ color: "#fa8c16" }}
              />
            </Card>
          </Col>
        </Row>
      </div>

      {/* ---------- Charts Section ---------- */}
      <div ref={chartsRef}>
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <Card
              title="Customer Status Distribution"
              className="chart-container shadow-lg border-0 rounded-2xl"
            >
              {totalCustomers === 0 ? (
                <Empty description="No data available" />
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {statusData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card
              title="Weekly Call Activity"
              className="chart-container shadow-lg border-0 rounded-2xl"
            >
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={callData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="calls"
                    stroke="#8884d8"
                    strokeWidth={2}
                    name="Total Calls"
                  />
                  <Line
                    type="monotone"
                    dataKey="completed"
                    stroke="#82ca9d"
                    strokeWidth={2}
                    name="Completed"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card
              title="Team Performance"
              className="chart-container shadow-lg border-0 rounded-2xl"
            >
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { name: "John", calls: 45, success: 38 },
                    { name: "Sarah", calls: 38, success: 32 },
                    { name: "Mike", calls: 52, success: 45 },
                    { name: "Emily", calls: 41, success: 36 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="calls" fill="#8884d8" name="Total Calls" />
                  <Bar dataKey="success" fill="#82ca9d" name="Successful" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>
      </div>

      {/* ---------- Recent Customers ---------- */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            title="Recent Customers"
            className="shadow-lg border-0 rounded-2xl"
            extra={<a href="/app/customers">View All</a>}
          >
            {recentCustomers.length === 0 ? (
              <Empty description="No customers found" />
            ) : (
              <List
                dataSource={recentCustomers}
                renderItem={(customer) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<TeamOutlined className="text-blue-500 text-xl" />}
                      title={customer.fullname}
                      description={
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 text-sm">
                            {customer.email}
                          </span>
                          {getStatusTag(customer.status)}
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>

        {/* ---------- Goals ---------- */}
        <Col xs={24} lg={12}>
          <Card
            title="Monthly Goals"
            className="shadow-lg border-0 rounded-2xl"
          >
            <div className="space-y-5">
              <div>
                <div className="flex justify-between mb-1">
                  <span>New Customers Target</span>
                  <span>75%</span>
                </div>
                <Progress percent={75} strokeColor="#52c41a" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Calls Target</span>
                  <span>60%</span>
                </div>
                <Progress percent={60} strokeColor="#1890ff" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Success Rate</span>
                  <span>85%</span>
                </div>
                <Progress percent={85} strokeColor="#722ed1" />
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
