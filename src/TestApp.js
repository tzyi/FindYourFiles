import React from 'react';

function TestApp() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>測試頁面</h1>
      <p>如果您看到這個頁面，表示 React 應用程式正在正常運行。</p>
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0' }}>
        <h3>測試 Electron API</h3>
        <button onClick={() => {
          if (window.electronAPI) {
            console.log('electronAPI 可用');
            alert('electronAPI 可用');
          } else {
            console.log('electronAPI 不可用');
            alert('electronAPI 不可用');
          }
        }}>
          測試 electronAPI
        </button>
      </div>
    </div>
  );
}

export default TestApp;