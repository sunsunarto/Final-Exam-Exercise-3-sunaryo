import { useEffect, useState } from 'react';
import { Card, List, Avatar, Space, Typography } from 'antd';
import { fetchUsers, fetchCategories } from '@/utils/api';

const { Title, Text } = Typography;

export async function getServerSideProps() {
  try {
    const usersRes = await fetchUsers();
    const totalEmployees = usersRes.total || (usersRes.users?.length ?? 0);
    return { props: { totalEmployees } };
  } catch {
    return { props: { totalEmployees: 0 } };
  }
}

export default function DashboardSSR({ totalEmployees }) {
  const [departments, setDepartments] = useState([]);
  const [randomEmployee, setRandomEmployee] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const usersRes = await fetchUsers();
        const users = usersRes.users || [];
        if (users.length > 0) {
          const random = users[Math.floor(Math.random() * users.length)];
          setRandomEmployee(random);
        }
      } catch {
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const cats = await fetchCategories();
        setDepartments(cats);
      } catch {
        setDepartments([]);
      }
    })();
  }, []);

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Card>
        <Title level={4}>Total Employees (SSR)</Title>
        <Text>{totalEmployees}</Text>
      </Card>

      <Card title="Departments (Client Fetch)">
        <List
          bordered
          dataSource={departments}
          renderItem={(item) => (
            <List.Item>
              {item.name}
            </List.Item>
          )}
        />
      </Card>

      <Card title="Random Employee of the Day (Client)">
        {randomEmployee ? (
          <Space>
            <Avatar src={randomEmployee.image} />
            <div>
              <Text strong>
                {randomEmployee.firstName} {randomEmployee.lastName}
              </Text>
              <br />
              <Text>{randomEmployee.company?.name || '—'}</Text>
            </div>
          </Space>
        ) : (
          <Text>Loading...</Text>
        )}
      </Card>
    </Space>
  );
}
