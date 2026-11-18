import { BrowserRouter, Route, Routes } from 'react-router';
import { Gallery } from './gallery/Gallery';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
}
