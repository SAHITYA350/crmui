import { useState, useMemo, useEffect } from 'react'
import useSWR, { mutate } from 'swr'
import fetcher from '../../lib/fetcher'
import { Button, Skeleton, Table, Modal, Divider, Form, Input, Pagination, Empty, Tag, Row, Col, Card, Statistic } from 'antd'
import { EditOutlined, DeleteOutlined, UserAddOutlined, SearchOutlined, ImportOutlined, DownloadOutlined, UploadOutlined,TeamOutlined  } from '@ant-design/icons'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/material.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import moment from 'moment'
import lodash from 'lodash'
import * as XLS from 'xlsx' 

axios.defaults.baseURL = 'http://localhost:8080'

const Customers = () => {
  const [importModel, setImportModel] = useState(false);
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [editCustomer, setEditCustomer] = useState(null); // the customer being edited
const [editModalOpen, setEditModalOpen] = useState(false); // controls edit modal

  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('')
  
  // 🔤 Alphabet array A-Z
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  
  // 🚀 Debounced search - waits 500ms after user stops typing
  const debouncedSearch = useMemo(() => 
    lodash.debounce((value) => {
      setDebouncedSearchQuery(value)
    }, 500),
  [])
  
  // Fetch paginated data OR all data when searching/filtering
  const shouldFetchAll = debouncedSearchQuery.trim() !== '' || selectedLetter !== ''
  const apiUrl = shouldFetchAll 
    ? '/customer?page=1&limit=10000' // Fetch all records when searching/filtering
    : `/customer?page=${page}&limit=${limit}`
  
  const { data, error, isLoading } = useSWR(apiUrl, fetcher)

  // Reset to first page when search query or letter changes
  useEffect(() => {
    if (debouncedSearchQuery || selectedLetter) {
      setPage(1)
    }
  }, [debouncedSearchQuery, selectedLetter])

  // 🎨 Highlight matching text function
  const highlightText = (text, query) => {
    if (!query || !text) return text

    const parts = text.split(new RegExp(`(${query})`, 'gi'))
    
    return (
      <span>
        {parts.map((part, index) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <span
              key={index}
              style={{
                backgroundColor: '#fef08a',
                fontWeight: 600,
                padding: '2px 0.5px',
                borderRadius: '3px',
              }}
            >
              {part}
            </span>
          ) : (
            part
          )
        )}
      </span>
    )
  }



  // 🔍 Professional Case-Insensitive Search & Letter Filter with useMemo
  const filteredCustomers = useMemo(() => {
    if (!data?.customers) return []
    
    let filtered = data.customers

    // Filter by selected letter
    if (selectedLetter) {
      filtered = filtered.filter((customer) => {
        const fullname = (customer.fullname || '').trim()
        return fullname.charAt(0).toUpperCase() === selectedLetter
      })
    }

    // Filter by search query
    if (debouncedSearchQuery.trim()) {
      const query = debouncedSearchQuery.toLowerCase().trim()
      
      filtered = filtered.filter((customer) => {
        const fullname = (customer.fullname || '').toLowerCase()
        const email = (customer.email || '').toLowerCase()
        const phone = (customer.phone || '').toLowerCase()
        
        return (
          fullname.includes(query) ||
          email.includes(query) ||
          phone.includes(query)
        )
      })
    }

    return filtered
  }, [data?.customers, debouncedSearchQuery, selectedLetter])

  // Calculate total for filtered results
  const totalFilteredRecords = (debouncedSearchQuery || selectedLetter) 
    ? filteredCustomers.length 
    : data?.total || 0

  // 🧩 Delete Customer with Toast Message
  const deleteCustomer = async (id, fullname) => {
    try {
      await axios.delete(`/customer/${id}`)
      
      // Refresh the appropriate endpoint
      if (shouldFetchAll) {
        mutate('/customer?page=1&limit=10000')
      } else {
        mutate(`/customer?page=${page}&limit=${limit}`)
      }
      
      toast.success(`${fullname} - deleted successfully!`, {
        position: 'top-center',
        autoClose: 4000,
      })
    } catch (err) {
      toast.error(`Failed to delete ${fullname}`, {
        position: 'top-center',
        autoClose: 4000,
      })
      console.error(err)
    }
  }

  // 📦 Table Columns with Highlighting
  const columns = [
    {
      key: 'fullname',
      title: 'Fullname',
      dataIndex: 'fullname',
      render: (text) => {
        // Highlight letter filter or search query
        const highlightQuery = selectedLetter || debouncedSearchQuery.trim()
        return highlightText(text, highlightQuery)
      },
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      render: (text) => highlightText(text, debouncedSearchQuery.trim()),
    },
    {
      key: 'phone',
      title: 'Phone',
      dataIndex: 'phone',
      render: (text) => highlightText(text, debouncedSearchQuery.trim()),
    },
    {
      key: 'created',
      title: 'Created',
      render: (_, record) => (
        <label>{moment(record.createdAt).format('DD MMM YYYY, hh:mm A')}</label>
      )
    },

    {
  key: 'actions',
  title: 'Actions',
  render: (_, record) => (
    <div className="space-x-3">
      <Button
        icon={<EditOutlined />}
        className="text-emerald-500! border-green-500! border-2!"
        onClick={() => {
          setEditCustomer(record);   // store the selected customer
          setEditModalOpen(true);    // open the edit modal
        }}
      />
      <Button
        onClick={() => deleteCustomer(record._id, record.fullname)}
        icon={<DeleteOutlined />}
        className="text-red-500! border-red-500! border-2!"
      />

    </div>
  ),
},

  ]


  // Add this at the top of your existing Customers.jsx component
const CustomerStats = ({ customers }) => {
  const statusCounts = customers?.reduce((acc, customer) => {
    acc[customer.status] = (acc[customer.status] || 0) + 1
    return acc
  }, {})

  const statusColors = {
    pending: 'orange',
    hot: 'red',
    cold: 'blue',
    closed: 'green',
    denied: 'red'
  }

  return (
    <Row gutter={[16, 16]} className="mb-6">
      <Col xs={24} sm={12} lg={4}>
        <Card className="text-center border-0 shadow-sm">
          <Statistic 
            title="Total Customers" 
            value={customers?.length || 0} 
            prefix={<TeamOutlined />}
          />
        </Card>
      </Col>
      {Object.entries(statusCounts || {}).map(([status, count]) => (
        <Col xs={24} sm={12} lg={4} key={status}>
          <Card className="text-center border-0 shadow-sm">
            <Statistic 
              title={status.charAt(0).toUpperCase() + status.slice(1)} 
              value={count}
              valueStyle={{ color: statusColors[status] }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  )
}


  // ➕ Add Customer Function
  const addCustomer = async (values) => {
    try {
      const { data } = await axios.post('/customer', values)

      toast.success(`${values.fullname} - added successfully!`, {
        position: 'top-center',
        autoClose: 4000,
      })

      setOpen(false)
      
      // Refresh the appropriate endpoint
      if (shouldFetchAll) {
        mutate('/customer?page=1&limit=10000')
      } else {
        mutate(`/customer?page=${page}&limit=${limit}`)
      }
      
      console.log(data)
    } catch (err) {
      toast.error(err.message, {
        position: 'top-center',
        autoClose: 4000,
      })
    }
  }

  const updateCustomer = async (values) => {
  try {
    await axios.put(`/customer/${editCustomer._id}`, values); // send updated data

    toast.success(`${values.fullname} - updated successfully!`, {
      position: 'top-center',
      autoClose: 4000,
    });

    setEditModalOpen(false);
    setEditCustomer(null);

    // Refresh the table
    if (shouldFetchAll) {
      mutate('/customer?page=1&limit=10000');
    } else {
      mutate(`/customer?page=${page}&limit=${limit}`);
    }
  } catch (err) {
    toast.error('Failed to update customer: ' + err.message, {
      position: 'top-center',
      autoClose: 4000,
    });
    console.error(err);
  }
};


  const onPaginate = (pageNo, pageSize) => {
    setPage(pageNo)
    setLimit(pageSize)
  }


  // 🔍 Handle Search Input with Debounce
  const onSearch = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    debouncedSearch(value)
    // Clear letter filter when searching
    if (value) {
      setSelectedLetter('')
    }
  }

  // Clear Search
  const clearSearch = () => {
    setSearchQuery('')
    setDebouncedSearchQuery('')
    debouncedSearch.cancel()
    setPage(1)
  }

  // 🔤 Handle Letter Click
  const onLetterClick = (letter) => {
    if (selectedLetter === letter) {
      // Toggle off if same letter clicked
      setSelectedLetter('')
    } else {
      setSelectedLetter(letter)
      // Clear search when letter is selected
      setSearchQuery('')
      setDebouncedSearchQuery('')
      debouncedSearch.cancel()
    }
    setPage(1)
  }

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedLetter('')
    setSearchQuery('')
    setDebouncedSearchQuery('')
    debouncedSearch.cancel()
    setPage(1)
  }


  const downloadSample = () => {
      const a = document.createElement("a");
      a.href = "/sample.xls";
      a.download = "sample.xls";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      a.remove();
  }

  const importXlsFile = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // Ensure it's an Excel file
  const allowedTypes = [
    'application/vnd.ms-excel', // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' // .xlsx
  ];

  if (!allowedTypes.includes(file.type) && !file.name.match(/\.(xls|xlsx)$/i)) {
    toast.error('Please upload a valid Excel file (.xls or .xlsx)');
    return;
  }

  const reader = new FileReader();
  
  reader.onload = (event) => {
    try {
      const data = new Uint8Array(event.target.result);
      const workbook = XLS.read(data, { type: 'array' });

      // Get the first worksheet
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Convert to JSON
      const jsonData = XLS.utils.sheet_to_json(worksheet, { defval: '' });

      console.log('Parsed Excel Data:', jsonData);

      if (jsonData.length === 0) {
        toast.warn('Excel file is empty!');
        return;
      }

      // Optional: send to backend API
      axios.post('/customer/import', jsonData)
        .then(() => {
          toast.success('Customers imported successfully!');
          setImportModel(false);

          // Refresh data
          mutate('/customer?page=1&limit=10000');
        })
        .catch((err) => {
          toast.error('Error importing customers: ' + err.message);
        });

    } catch (error) {
      toast.error('Failed to read the Excel file.');
      console.error(error);
    }
  };

  reader.readAsArrayBuffer(file);
};


  if (error) return <p style={{ color: 'red' }}>Failed to load customers.</p>
  if (isLoading) return <Skeleton active />

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Input
          size="large"
          placeholder="Search by name, email or phone..."
          prefix={<SearchOutlined className="text-gray-400!" />}
          className="w-[350px]!"
          value={searchQuery}
          onChange={onSearch}
          allowClear
          onClear={clearSearch}
        />

       <div className='space-x-4'>
         <Button
          icon={<ImportOutlined />}
          onClick={() => setImportModel(true)}
          size="large"
          className='hover:text-emerald-400! hover:border-emerald-400! hover:
          bg-black! text-white!'
        >
          Import Customer
        </Button>

        <Button
          icon={<UserAddOutlined />}
          onClick={() => setOpen(true)}
          size="large"
          type="primary"
          className="bg-[#1677FF]! hover:bg-[#001529]!"
        >
          Add Customer
        </Button>
       </div>

      </div>

       {/* ➕ Customer Stats */}
    <CustomerStats customers={data?.customers} />

      <Divider className="my-4!" />

      {/* 🔤 A-Z Alphabet Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-700">Filter by Name:</h3>
          {(selectedLetter || debouncedSearchQuery) && (
            <Button 
              size="small" 
              onClick={clearAllFilters}
              className="text-red-500! font-bold!"
            >
              Clear Filters
            </Button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {alphabet.map((letter) => (
            <Button
              key={letter}
              size="small"
              onClick={() => onLetterClick(letter)}
              className={`font-semibold ${
                selectedLetter === letter
                  ? 'bg-blue-500! text-white! border-blue-500!'
                  : 'hover:bg-blue-50! hover:border-blue-300!'
              }`}
              style={{
                minWidth: '36px',
                height: '36px',
              }}
            >
              {letter}
            </Button>
          ))}
        </div>
      </div>

      <Divider className="my-4!" />

      {/* Show result count when filtering */}
      {(debouncedSearchQuery || selectedLetter) && (
        <div className="text-gray-600 text-sm flex items-center gap-2">
          <span>
            Found {filteredCustomers.length} result{filteredCustomers.length !== 1 ? 's' : ''}
          </span>
          {selectedLetter && (
            <Tag color="blue" className="m-0!">
              Letter: {selectedLetter}
            </Tag>
          )}
          {debouncedSearchQuery && (
            <Tag color="green" className="m-0!">
              Search: "{debouncedSearchQuery}"
            </Tag>
          )}
        </div>
      )}

      <Table 
        columns={columns} 
        dataSource={filteredCustomers} 
        rowKey="_id" 
        pagination={false}
        locale={{
          emptyText: (debouncedSearchQuery || selectedLetter) ? (
            <Empty description={
              selectedLetter 
                ? `No customers found starting with "${selectedLetter}"`
                : `No customers found matching "${debouncedSearchQuery}"`
            } />
          ) : (
            <Empty description="No customers available" />
          )
        }}
      />

      <div className='flex justify-end'>
        <Pagination 
          total={totalFilteredRecords}
          onChange={onPaginate}
          current={page}
          pageSize={limit}
          hideOnSinglePage={true}
          showSizeChanger={false}
          showQuickJumper={false}
          disabled={!!(debouncedSearchQuery || selectedLetter)}
        />
      </div>

      {/* 🧾 Add Customer Modal */}
      <Modal
        open={open}
        footer={null}
        title="Add Customer"
        onCancel={() => setOpen(false)}
        maskClosable={false}
      >
        <Divider />
        <Form layout="vertical" onFinish={addCustomer}>
          <Form.Item
            label="Customer's name"
            name="fullname"
            rules={[{ required: true, message: "Please enter the customer's name" }]}
          >
            <Input size="large" placeholder="Enter the name..." />
          </Form.Item>

          <Form.Item
            label="Customer's email"
            name="email"
            rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}
          >
            <Input size="large" placeholder="Enter the email..." />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone"
            rules={[{ required: true, message: 'Please enter a phone number' }]}
          >
            <PhoneInput
              country={'in'}
              containerClass="w-full!"
              inputClass="w-full!"
            />
          </Form.Item>

          <Form.Item>
            <Button
              icon={<UserAddOutlined />}
              type="primary"
              htmlType="submit"
              size="large"
            >
              Add now
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
  open={editModalOpen}
  footer={null}
  title="Edit Customer"
  onCancel={() => setEditModalOpen(false)}
  maskClosable={false}
>
  <Divider />
  <Form
    layout="vertical"
    onFinish={updateCustomer}
    initialValues={{
      fullname: editCustomer?.fullname,
      email: editCustomer?.email,
      phone: editCustomer?.phone,
    }}
  >
    <Form.Item
      label="Customer's name"
      name="fullname"
      rules={[{ required: true, message: "Please enter the customer's name" }]}
    >
      <Input size="large" placeholder="Enter the name..." />
    </Form.Item>

    <Form.Item
      label="Customer's email"
      name="email"
      rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}
    >
      <Input size="large" placeholder="Enter the email..." />
    </Form.Item>

    <Form.Item
      name="phone"
      label="Phone"
      rules={[{ required: true, message: 'Please enter a phone number' }]}
    >
      <PhoneInput
        country={'in'}
        containerClass="w-full!"
        inputClass="w-full!"
      />
    </Form.Item>

    <Form.Item>
      <Button
        type="primary"
        htmlType="submit"
        size="large"
        className="bg-[#1677FF]! hover:bg-[#001529]!"
      >
        Update Customer
      </Button>
    </Form.Item>
  </Form>
</Modal>

   <Modal open={importModel} footer={null} title="Import Customers Record"  onCancel={() => setImportModel(false)}
      maskClosable={false}>
           <Divider />
     <div className='grid grid-cols-2'>

         <div className='space-y-4 border-r! border-gray-300!'>
           <h1 className='text-xl font-semibold'>Sample XLS File Format</h1>
   <Button icon={<DownloadOutlined />} size='large' onClick={downloadSample}>Download Sample</Button>
         </div>

   <div className='flex justify-center'>
    <Button className=' w-[100px]! h-[100px]! flex flex-col text-gray-500! relative'>
      <UploadOutlined className='text-3xl' />
      Upload XLS
      <input type="file" accept='.xls' className='w-full h-full absolute top-0 left-0 opacity-0 cursor-pointer' onChange={importXlsFile} />
    </Button>
   </div>
     </div>
   </Modal>

    </div>
  )
}



export default Customers













