// import { useState, useEffect } from "react";
// import useSWR from "swr";
// import fetcher from "../../lib/fetcher";
// import axios from "axios";
// import { Table, Button, Tag, Modal, Form, Select, DatePicker, Skeleton, message } from "antd";
// import moment from "moment";

// const { Option } = Select;

// const Logs = () => {
//   const [openModal, setOpenModal] = useState(false);
//   const [customers, setCustomers] = useState([]);
  
//   // Fetch logs using SWR
//   const { data: logs, error, isLoading, mutate } = useSWR("/logs", fetcher);

//   // Fetch customers for dropdown
//   useEffect(() => {
//     axios.get("/customer?page=1&limit=10000").then(res => {
//       setCustomers(res.data.customers || []);
//     }).catch(err => console.error(err));
//   }, []);

//   // Create a log
//   const createLog = async (values) => {
//     try {
//       await axios.post("/logs", values);
//       message.success("Call log created successfully!");
//       setOpenModal(false);
//       mutate(); // Refresh logs
//     } catch (err) {
//       console.error(err);
//       message.error("Failed to create log.");
//     }
//   };

//   // Table columns
//   const columns = [
//     {
//       title: "Customer",
//       dataIndex: "customer",
//       render: (customer) => customer?.fullname || "Unknown",
//     },
//     {
//       title: "Start Time",
//       dataIndex: "startsAt",
//       render: (date) => moment(date).format("DD MMM YYYY, hh:mm A"),
//     },
//     {
//       title: "End Time",
//       dataIndex: "endsAt",
//       render: (date) => moment(date).format("DD MMM YYYY, hh:mm A"),
//     },
//     {
//       title: "Follow Up",
//       dataIndex: "followUp",
//       render: (date) => date ? moment(date).format("DD MMM YYYY, hh:mm A") : "-",
//     },
//     {
//       title: "Status",
//       dataIndex: "status",
//       render: (status) => {
//         const colors = {
//           calling: "blue",
//           busy: "orange",
//           waiting: "purple",
//           "not received": "red",
//           "switched off": "grey",
//           "not reachable": "magenta"
//         };
//         return <Tag color={colors[status]}>{status}</Tag>;
//       },
//     },
//   ];

//   if (error) return <p style={{ color: "red" }}>Failed to load logs</p>;
//   if (isLoading) return <Skeleton active />;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-xl font-bold">Customer Call Logs</h2>
//         <Button type="primary" onClick={() => setOpenModal(true)}>Add Call Log</Button>
//       </div>

//       <Table 
//         columns={columns} 
//         dataSource={logs || []} 
//         rowKey="_id"
//       />

//       <Modal
//         open={openModal}
//         title="Add Call Log"
//         onCancel={() => setOpenModal(false)}
//         footer={null}
//       >
//         <Form layout="vertical" onFinish={createLog}>
//           <Form.Item
//             label="Customer"
//             name="customer"
//             rules={[{ required: true, message: "Select a customer" }]}
//           >
//             <Select placeholder="Select a customer">
//               {customers.map(c => (
//                 <Option key={c._id} value={c._id}>{c.fullname}</Option>
//               ))}
//             </Select>
//           </Form.Item>

//           <Form.Item
//             label="Follow Up Date"
//             name="followUp"
//           >
//             <DatePicker showTime className="w-full" />
//           </Form.Item>

//           <Form.Item
//             label="Status"
//             name="status"
//             rules={[{ required: true, message: "Select status" }]}
//           >
//             <Select placeholder="Select status">
//               <Option value="calling">Calling</Option>
//               <Option value="busy">Busy</Option>
//               <Option value="waiting">Waiting</Option>
//               <Option value="not received">Not Received</Option>
//               <Option value="switched off">Switched Off</Option>
//               <Option value="not reachable">Not Reachable</Option>
//             </Select>
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" className="w-full">
//               Save Log
//             </Button>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </div>
//   );
// };

// export default Logs;


import { useState, useEffect } from "react";
import useSWR from "swr";
import fetcher from "../../lib/fetcher";
import axios from "axios";
import { Table, Button, Tag, Modal, Form, Select, DatePicker, Skeleton, message, Popconfirm } from "antd";
import moment from "moment";

const { Option } = Select;

const Logs = ({ currentUser }) => {  // <-- pass currentUser as prop
  const [openModal, setOpenModal] = useState(false);
  const [customers, setCustomers] = useState([]);
  
  // Fetch logs using SWR
  const { data: logs, error, isLoading, mutate } = useSWR("/logs", fetcher);

  // Fetch customers for dropdown
  useEffect(() => {
    axios.get("/customer?page=1&limit=10000").then(res => {
      setCustomers(res.data.customers || []);
    }).catch(err => console.error(err));
  }, []);

  // Create a log
  const createLog = async (values) => {
    try {
      await axios.post("/logs", values);
      message.success("Call log created successfully!");
      setOpenModal(false);
      mutate(); // Refresh logs
    } catch (err) {
      console.error(err);
      message.error("Failed to create log.");
    }
  };

  // Delete a log (only owner)
  const deleteLog = async (logId) => {
    try {
      await axios.delete(`/logs/${logId}`);
      message.success("Log deleted successfully!");
      mutate(); // Refresh logs
    } catch (err) {
      console.error(err);
      message.error("Failed to delete log.");
    }
  };

  // Table columns
  const columns = [
    {
      title: "Customer",
      dataIndex: "customer",
      render: (customer) => customer?.fullname || "Unknown",
    },
    {
      title: "Start Time",
      dataIndex: "startsAt",
      render: (date) => moment(date).format("DD MMM YYYY, hh:mm A"),
    },
    {
      title: "End Time",
      dataIndex: "endsAt",
      render: (date) => moment(date).format("DD MMM YYYY, hh:mm A"),
    },
    {
      title: "Follow Up",
      dataIndex: "followUp",
      render: (date) => date ? moment(date).format("DD MMM YYYY, hh:mm A") : "-",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => {
        const colors = {
          calling: "blue",
          busy: "orange",
          waiting: "purple",
          "not received": "red",
          "switched off": "grey",
          "not reachable": "magenta"
        };
        return <Tag color={colors[status]}>{status}</Tag>;
      },
    },
    {
      title: "Actions",
      render: (record) => {
        if (record.user?._id === currentUser?._id) { // only owner can delete
          return (
            <Popconfirm
              title="Are you sure to delete this log?"
              onConfirm={() => deleteLog(record._id)}
              okText="Yes"
              cancelText="No"
            >
              <Button type="primary" danger size="small">
                Delete
              </Button>
            </Popconfirm>
          );
        }
        return null;
      }
    }
  ];

  if (error) return <p style={{ color: "red" }}>Failed to load logs</p>;
  if (isLoading) return <Skeleton active />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Customer Call Logs</h2>
        <Button type="primary" onClick={() => setOpenModal(true)}>Add Call Log</Button>
      </div>

      <Table 
        columns={columns} 
        dataSource={logs || []} 
        rowKey="_id"
      />

      <Modal
        open={openModal}
        title="Add Call Log"
        onCancel={() => setOpenModal(false)}
        footer={null}
      >
        <Form layout="vertical" onFinish={createLog}>
          <Form.Item
            label="Customer"
            name="customer"
            rules={[{ required: true, message: "Select a customer" }]}
          >
            <Select placeholder="Select a customer">
              {customers.map(c => (
                <Option key={c._id} value={c._id}>{c.fullname}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Follow Up Date"
            name="followUp"
          >
            <DatePicker showTime className="w-full" />
          </Form.Item>

          <Form.Item
            label="Status"
            name="status"
            rules={[{ required: true, message: "Select status" }]}
          >
            <Select placeholder="Select status">
              <Option value="calling">Calling</Option>
              <Option value="busy">Busy</Option>
              <Option value="waiting">Waiting</Option>
              <Option value="not received">Not Received</Option>
              <Option value="switched off">Switched Off</Option>
              <Option value="not reachable">Not Reachable</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">
              Save Log
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Logs;