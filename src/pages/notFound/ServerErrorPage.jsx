import React from 'react';
import { FaServer } from 'react-icons/fa';

const ServerErrorPage = () => {
  return (
    <div style={styles.container}>
      <FaServer size={100} color="#FF6B6B" />
      <h1>500 - خطای سرور</h1>
      <p>مشکلی در سرور رخ داده است. لطفاً بعداً دوباره تلاش کنید.</p>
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

export default ServerErrorPage;
