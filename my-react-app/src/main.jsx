import React from 'react';
import { createRoot } from 'react-dom/client';
import ReadingList from './reading-list/ReadingList.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(<ReadingList />);
