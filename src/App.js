import React, { useState } from 'react';
import './index.css';

function App() {
  const [folderPath, setFolderPath] = useState('');
  const [searchTarget, setSearchTarget] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!folderPath.trim() || !searchTarget.trim()) {
      alert('請輸入資料夾路徑和搜尋目標');
      return;
    }

    setIsSearching(true);
    setSearchResult(null);

    try {
      const targetPath = folderPath.endsWith('\\') || folderPath.endsWith('/') 
        ? folderPath + searchTarget 
        : folderPath + '\\' + searchTarget;

      const result = await window.electronAPI.checkFileExists(targetPath);
      setSearchResult(result);
    } catch (error) {
      console.error('搜尋失敗:', error);
      setSearchResult({ exists: false, error: '搜尋過程中發生錯誤' });
    } finally {
      setIsSearching(false);
    }
  };

  const handleOpenLocation = async () => {
    if (searchResult && searchResult.exists && searchResult.fullPath) {
      try {
        await window.electronAPI.openFileLocation(searchResult.fullPath);
      } catch (error) {
        console.error('開啟位置失敗:', error);
        alert('無法開啟檔案位置');
      }
    }
  };

  return (
    <div className="app">
      <div className="title-bar">
        <span className="icon">📁</span>
        檔案檢查工具
      </div>
      
      <div className="main-content">
        <div className="search-header">
          <span className="icon">📂</span>
          檔案系統檢查器
        </div>

        <div className="form-group">
          <label className="form-label">資料夾路徑</label>
          <input
            type="text"
            className="form-input"
            placeholder="C:\Users\Documents"
            value={folderPath}
            onChange={(e) => setFolderPath(e.target.value)}
          />
          <div className="examples">
            範例路徑: C:\Users\Documents, C:\Program Files, D:\Projects, C:\Windows\System32
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">要搜尋的檔案或資料夾名稱</label>
          <input
            type="text"
            className="form-input"
            placeholder="report.docx"
            value={searchTarget}
            onChange={(e) => setSearchTarget(e.target.value)}
          />
        </div>

        <button 
          className="search-button" 
          onClick={handleSearch}
          disabled={isSearching}
        >
          <span>📄</span>
          {isSearching ? '檢查中...' : '檢查檔案/資料夾是否存在'}
        </button>

        {searchResult && (
          <div className={`result-section ${searchResult.exists ? 'result-found' : 'result-not-found'}`}>
            {searchResult.exists ? (
              <>
                <div className="result-header">
                  <span>✅</span>
                  檔案存在
                </div>
                <div className="result-path">
                  路徑: {searchResult.fullPath}
                </div>
                <button className="open-button" onClick={handleOpenLocation}>
                  <span>📂</span>
                  開啟位置
                </button>
              </>
            ) : (
              <div className="result-header">
                <span>❌</span>
                檔案或資料夾 "{searchTarget}" 不存在於指定路徑中
              </div>
            )}
          </div>
        )}

        <div className="usage-section">
          <div className="usage-title">使用說明:</div>
          <ul className="usage-list">
            <li>輸入完整的資料夾路徑（例如: C:\Users\Documents）</li>
            <li>輸入要搜尋的檔案或資料夾名稱</li>
            <li>點擊檢查按鈕查看結果</li>
            <li>如果檔案存在，可以點擊按鈕打開其位置</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;