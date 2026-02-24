import React from 'react'
import { Table, Tag } from 'antd'

const DataTable = () => {
  const columns = [
    {
      title: 'User Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      filters: [
        { text: 'Admin', value: 'Admin' },
        { text: 'Editor', value: 'Editor' },
        { text: 'User', value: 'User' },
      ],
      onFilter: (value, record) => record.role === value,
    },
    {
      title: 'Usage',
      dataIndex: 'usage',
      key: 'usage',
      sorter: (a, b) => a.usage - b.usage,
      render: (usage) => `${usage}%`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'online' ? 'green' : 'volcano'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ]

  const data = [
    { key: '1', name: 'Ankit', role: 'Admin', usage: 89, status: 'online' },
    { key: '2', name: 'Rahul raj', role: 'Editor', usage: 45, status: 'offline' },
    { key: '3', name: 'Manjot singh', role: 'User', usage: 72, status: 'online' },
    { key: '4', name: 'NikilRaj', role: 'User', usage: 23, status: 'offline' },
  ]

  return <Table columns={columns} dataSource={data} pagination={{ pageSize: 4 }} />
}

export default DataTable
