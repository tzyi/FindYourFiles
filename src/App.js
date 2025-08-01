import React, { useState } from 'react';
import './index.css';

function App() {
  const [folderPath, setFolderPath] = useState('');
  const [searchTarget, setSearchTarget] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!folderPath.trim() || !searchTarget.trim()) {
      alert('請輸入資料夾路徑和搜尋目標');
      return;
    }

    setIsSearching(true);
    setSearchResults(null);

    try {
      const result = await window.electronAPI.fuzzySearch(folderPath.trim(), searchTarget.trim());
      setSearchResults(result);
    } catch (error) {
      console.error('搜尋失敗:', error);
      setSearchResults({ success: false, error: '搜尋過程中發生錯誤', results: [] });
    } finally {
      setIsSearching(false);
    }
  };

  const handleOpenLocation = async (filePath) => {
    try {
      await window.electronAPI.openFileLocation(filePath);
    } catch (error) {
      console.error('開啟位置失敗:', error);
      alert('無法開啟檔案位置');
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
          <label className="form-label">要搜尋的檔案或資料夾名稱（支援模糊搜尋）</label>
          <input
            type="text"
            className="form-input"
            placeholder="例如：report、.docx、temp"
            value={searchTarget}
            onChange={(e) => setSearchTarget(e.target.value)}
          />
        </div>

        <button 
          className="search-button" 
          onClick={handleSearch}
          disabled={isSearching}
        >
          <span>🔍</span>
          {isSearching ? '搜尋中...' : '模糊搜尋檔案/資料夾'}
        </button>

        {searchResults && (
          <div className="results-container">
            {searchResults.success ? (
              searchResults.results.length > 0 ? (
                <>
                  <div className="results-header">
                    <span>✅</span>
                    找到 {searchResults.totalFound} 個符合的項目
                  </div>
                  <div className="results-list">
                    {searchResults.results.map((item, index) => (
                      <div key={index} className="result-item">
                        <div className="result-info">
                          <div className="result-name">
                            <span className="result-icon">
                              {item.isDirectory ? '📁' : '📄'}
                            </span>
                            {item.name}
                            <span className="result-type">
                              {item.isDirectory ? '資料夾' : '檔案'}
                            </span>
                          </div>
                          <div className="result-path">
                            {item.fullPath}
                          </div>
                        </div>
                        <button 
                          className="open-button"
                          onClick={() => handleOpenLocation(item.fullPath)}
                        >
                          <span>📂</span>
                          開啟位置
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="no-results">
                  <span>❌</span>
                  在 "{folderPath}" 中沒有找到包含 "{searchTarget}" 的檔案或資料夾
                </div>
              )
            ) : (
              <div className="error-message">
                <span>⚠️</span>
                搜尋錯誤: {searchResults.error}
              </div>
            )}
          </div>
        )}

        <div className="usage-section">
          <div className="usage-title">使用說明:</div>
          <ul className="usage-list">
            <li>輸入完整的資料夾路徑（例如: C:\Users\Documents）</li>
            <li>輸入要搜尋的關鍵字，支援模糊搜尋（例如: report、.docx、temp）</li>
            <li>點擊搜尋按鈕查看所有符合的檔案和資料夾</li>
            <li>每個結果都有獨立的「開啟位置」按鈕</li>
            <li>搜尋結果會按照資料夾在前、檔案在後的順序排列</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;