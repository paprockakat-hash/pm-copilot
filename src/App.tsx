import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Gallery } from './gallery/Gallery';
import { Discovery } from './screens/Discovery/Discovery';
import { LeadWorkspace } from './screens/LeadWorkspace/LeadWorkspace';
import { Leads } from './screens/Leads/Leads';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Leads />} />
        <Route path="/leads/:leadId" element={<LeadWorkspace />} />
        <Route path="/discovery" element={<Discovery />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
