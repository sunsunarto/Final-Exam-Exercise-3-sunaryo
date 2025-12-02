import { Card, List, Avatar, Space, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { fetchCategories, fetchUsers } from '@/utils/api';

const { Title, Text } = Typography;

export async function getStaticProps() {
  try {
    const departments = await fetchCategories();
    return { props: { departments }, revalidate: 300 };
  } catch {
    return { props: { departments: [] }, revalidate: 300 };
  }
}

export default function DashboardSSG({ departments }) {
  const [randomEmployee, setRandomEmployee] = useState(null);
  const [totalEmployees, setTotalEmployees] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const usersRes = await fetchUsers();
        const users = usersRes.users || [];
        setTotalEmployees(usersRes.total || users.length);
        if (users.length > 0) {
          const random = users[Math.floor(Math.random() * users.length)];
          setRandomEmployee(random);
        }
      } catch {
        setTotalEmployees(0);
      }
    })();
  }, []);

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Card>
        <Title level={4}>Departments (SSG)</Title>
        <List
          bordered
          dataSource={departments}
          renderItem={(item) => (
            <List.Item>
              {item.name} {/* render the name property */}
            </List.Item>
          )}
        />
      </Card>

      <Card>
        <Title level={4}>Total Employees (Client)</Title>
        <Text>{totalEmployees ?? 'Loading...'}</Text>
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