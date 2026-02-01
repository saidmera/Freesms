import { SmsSender } from './components/SmsSender';
import { Toaster } from '@/components/ui/toaster';
import './App.css';

function App() {
  return (
    <>
      <SmsSender />
      <Toaster />
    </>
  );
}

export default App;