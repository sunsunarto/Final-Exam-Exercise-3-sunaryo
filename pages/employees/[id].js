import { useRouter } from 'next/router';
import {
  Card,
  Space,
  Typography,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Skeleton,
  message,
  Avatar,
} from 'antd';
import { fetchUserById, fetchCategories, fetchUsers } from '@/utils/api';
import { useState } from 'react';

const { Title, Text } = Typography;
const { Option } = Select;

export async function getStaticPaths() {
  try {
    const usersRes = await fetchUsers();
    const firstTen = (usersRes.users || []).slice(0, 10);
    const paths = firstTen.map((u) => ({ params: { id: String(u.id) } }));
    return { paths, fallback: true };
  } catch {
    return { paths: [], fallback: true };
  }
}

export async function getStaticProps({ params }) {
  try {
    const [user, categories] = await Promise.all([
      fetchUserById(params.id),
      fetchCategories(),
    ]);
    return {
      props: {
        user,
        categories,
      },
      revalidate: 60,
    };
  } catch {
    return { notFound: true };
  }
}

export default function EmployeeDetail({ user, categories }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [deleted, setDeleted] = useState(false);
  const isFallback = router.isFallback;

  if (isFallback) {
    return (
      <Card>
        <Skeleton avatar active paragraph={{ rows: 4 }} />
      </Card>
    );
  }

  if (!user || deleted) {
    return (
      <Card>
        <Title level={4}>Employee not found</Title>
        <Button onClick={() => router.push('/employees')}>Back</Button>
      </Card>
    );
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  const onEdit = () => {
    form.setFieldsValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      department: categories[0]?.name,
    });
    setOpen(true);
  };

  const onSave = () => {
    const values = form.getFieldsValue();
    message.success(`Updated (local only): ${values.firstName} ${values.lastName}, Dept: ${values.department}`);
    setOpen(false);
  };

  const onDelete = () => {
    Modal.confirm({
      title: 'Delete Employee',
      content: 'This is local-only and will not affect the API. Continue?',
      onOk: () => {
        setDeleted(true);
        message.success('Employee removed (local only)');
      },
    });
  };

  return (
    <Card title="Employee Detail">
      <Space align="start" style={{ width: '100%' }} wrap>
        <Avatar src={user.image} size={120} style={{ borderRadius: 8 }} />
        <Space direction="vertical">
          <Title level={4} style={{ margin: 0 }}>{fullName}</Title>
          <Text><b>Email:</b> {user.email}</Text>
          <Text><b>Phone:</b> {user.phone}</Text>
          <Text><b>Age:</b> {user.age}</Text>
          <Text><b>Address:</b> {user.address?.address}, {user.address?.city}</Text>
          <Text><b>Company:</b> {user.company?.name} — {user.company?.department}</Text>
          <Text><b>Department:</b> (select in edit form)</Text>
        </Space>
      </Space>

      <Space style={{ marginTop: 16 }}>
        <Button onClick={() => router.push('/employees')}>Back</Button>
        <Button type="primary" onClick={onEdit}>Edit Employee</Button>
        <Button danger onClick={onDelete}>Delete (Local)</Button>
      </Space>

      <Modal
        title="Edit Employee"
        open={open}
        onOk={onSave}
        onCancel={() => setOpen(false)}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item label="First Name" name="firstName">
            <Input />
          </Form.Item>
          <Form.Item label="Last Name" name="lastName">
            <Input />
          </Form.Item>
          <Form.Item label="Email" name="email">
            <Input />
          </Form.Item>
          <Form.Item label="Phone" name="phone">
            <Input />
          </Form.Item>
          <Form.Item label="Department" name="department">
            <Select>
              {categories.map((c) => (
                <Option key={c.slug} value={c.name}>
                  {c.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
