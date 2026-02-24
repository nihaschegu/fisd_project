import React from 'react';
import { UserContext } from '../context/UserContext';

const useAuth = () => {
  return React.useContext(UserContext);
};

export default useAuth;
