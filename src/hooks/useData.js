import React from 'react';
import { DataContext } from '../context/DataContext';

const useData = () => {
  return React.useContext(DataContext);
};

export default useData;
