import { Switch } from 'antd';
import { useAppContext } from '@/context/AppContext';

export default function ThemeToggle() {
  const { theme, setTheme } = useAppContext();
  return (
    <div>
      <span style={{ marginRight: 8, color: theme === 'dark' ? '#fff' : '#000' }}>Dark Mode</span>
      <Switch
        checked={theme === 'dark'}
        onChange={(checked) => setTheme(checked ? 'dark' : 'light')}
      />
    </div>
  );
}
