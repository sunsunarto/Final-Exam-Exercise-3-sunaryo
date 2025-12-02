import { Card, Space, Typography } from 'antd';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';

const { Title, Text } = Typography;

export default function Home() {
  const { userName, selectedDepartment } = useAppContext();
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Card>
        <Title level={3}>Welcome, {userName}.</Title>
        <Text>Your default department filter: {selectedDepartment}</Text>
      </Card>
      <Space>
        <Link href="/employees">Go to Employees</Link>
        <Link href="/dashboard">Dashboard (SSR)</Link>
        <Link href="/dashboard-ssg">Dashboard (SSG)</Link>
      </Space>
    </Space>
  );
}
