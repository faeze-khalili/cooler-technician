import React from 'react';
import { FaBan } from 'react-icons/fa';

const ForbiddenPage = () => {
  return (
    <div style={styles.container}>
      <FaBan size={100} color="#e74c3c" />
      <h1>403 - دسترسی غیرمجاز</h1>
      <p>شما اجازه ورود به این صفحه را ندارید.</p>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '80px',
    color: '#333'
  }
};

export default ForbiddenPage;
