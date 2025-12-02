import 'antd/dist/reset.css';
import { AppProvider } from '@/context/AppContext';
import LayoutShell from '@/components/LayoutShell';

function MyApp({ Component, pageProps }) {
  return (
    <AppProvider>
      <LayoutShell>
        <Component {...pageProps} />
      </LayoutShell>
    </AppProvider>
  );
}

export default MyApp;
