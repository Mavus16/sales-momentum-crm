import { useEffect } from 'react';
import { VaultProvider } from './store/LeadContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';

function App() {
  // Setup dark mode class on html tag just in case
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <VaultProvider>
      <Layout>
        <Dashboard />
      </Layout>
    </VaultProvider>
  );
}

export default App;
