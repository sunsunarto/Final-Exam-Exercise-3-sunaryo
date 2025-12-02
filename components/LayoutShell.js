import { Layout, Menu, theme as antdTheme } from 'antd';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import ThemeToggle from './ThemeToggle';

const { Header, Sider, Content, Footer } = Layout;

const items = [
  { key: 'home', label: <Link href="/">Home</Link> },
  { key: 'employees', label: <Link href="/employees">Employees</Link> },
  { key: 'dashboard', label: <Link href="/dashboard">Dashboard (SSR)</Link> },
  { key: 'dashboard-ssg', label: <Link href="/dashboard-ssg">Dashboard (SSG)</Link> },
];

export default function LayoutShell({ children }) {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <Layout style={{ minHeight: '100vh' }} className={isDark ? 'dark' : 'light'}>
      <Sider theme={isDark ? 'dark' : 'light'}>
        <div style={{ padding: 16, color: isDark ? '#fff' : '#000', fontWeight: 600 }}>
          Data App
        </div>
        <Menu theme={isDark ? 'dark' : 'light'} mode="inline" defaultSelectedKeys={['home']} items={items} />
      </Sider>
      <Layout>
        <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ color: isDark ? '#fff' : '#000' }}>Multi-Page Demo</div>
          <ThemeToggle />
        </Header>
        <Content style={{ margin: 16 }}>
          {children}
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Built with Next.js + Ant Design
        </Footer>
      </Layout>
    </Layout>
  );
}
