import { useMemo, useState } from 'react';
import { Table, Card, Space, Input, Select, Layout, message, notification } from 'antd';
import Link from 'next/link';
import { fetchUsers, fetchCategories } from '@/utils/api';
import { useAppContext } from '@/context/AppContext';

const { Content } = Layout;
const { Option } = Select;

export async function getServerSideProps() {
  try {
    const [usersRes, categories] = await Promise.all([fetchUsers(), fetchCategories()]);
    return {
      props: {
        users: usersRes.users || [],
        categories,
      },
    };
  } catch (e) {
    return {
      props: {
        users: [],
        categories: [],
        error: 'Failed to fetch data',
      },
    };
  }
}

export default function EmployeesPage({ users, categories, error }) {
  const { selectedDepartment } = useAppContext();
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState(selectedDepartment || 'all');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });

  if (error) {
    message.error(error);
    notification.warning({ message: 'Using empty dataset due to error.' });
  }

  const dataWithFakeDept = useMemo(() => {
    if (!users || !categories || categories.length === 0) return users || [];
    return users.map((u, idx) => ({
      ...u,
      department: categories[idx % categories.length].name,
    }));
  }, [users, categories]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return dataWithFakeDept.filter((u) => {
      const matchesSearch =
        !term ||
        `${u.firstName} ${u.lastName}`.toLowerCase().includes(term) ||
        (u.email || '').toLowerCase().includes(term);
      const matchesDept = dept === 'all' || u.department === dept;
      return matchesSearch && matchesDept;
    });
  }, [dataWithFakeDept, search, dept]);

  const columns = [
    {
      title: 'Name',
      dataIndex: 'firstName',
      key: 'name',
      render: (_, record) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Company',
      dataIndex: ['company', 'name'],
      key: 'company',
      render: (_, record) => record.company?.name || '—',
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      render: (dept) => dept || '—',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => <Link href={`/employees/${record.id}`}>View Details</Link>,
    },
  ];

  return (
    <Content>
      <Card title="Employees">
        <Space style={{ marginBottom: 16 }} wrap>
          <Input
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
          <Select value={dept} onChange={setDept} style={{ width: 220 }}>
            <Option key="all" value="all">All Departments</Option>
            {categories.map((c) => (
              <Option key={c.slug} value={c.name}>{c.name}</Option>
            ))}
          </Select>
        </Space>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          pagination={pagination}
          onChange={(p) => setPagination(p)}
        />
      </Card>
    </Content>
  );
}