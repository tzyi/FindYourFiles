const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.png'),
    titleBarStyle: 'default',
    show: false
  });

  const isDev = process.env.ELECTRON_IS_DEV === 'true' || 
                process.env.NODE_ENV === 'development' || 
                !app.isPackaged;
  
  console.log('isDev:', isDev);
  console.log('ELECTRON_IS_DEV:', process.env.ELECTRON_IS_DEV);
  console.log('NODE_ENV:', process.env.NODE_ENV);
  console.log('app.isPackaged:', app.isPackaged);
  
  if (isDev) {
    console.log('Development mode - trying to load http://localhost:3000');
    
    // 等待網頁服務器準備就緒
    const loadDevURL = async () => {
      let attempts = 0;
      const maxAttempts = 30;
      
      while (attempts < maxAttempts) {
        try {
          await mainWindow.loadURL('http://localhost:3000');
          console.log('Successfully loaded development URL');
          break;
        } catch (err) {
          console.log(`Attempt ${attempts + 1}/${maxAttempts} failed:`, err.message);
          attempts++;
          
          if (attempts === maxAttempts) {
            console.log('Failed to connect to dev server, loading production build instead');
            await mainWindow.loadFile(path.join(__dirname, '../build/index.html'));
          } else {
            // 等待1秒後重試
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      }
    };
    
    loadDevURL();
    mainWindow.webContents.openDevTools();
  } else {
    console.log('Production mode - loading build files');
    const buildPath = path.join(__dirname, '../build/index.html');
    console.log('Build path:', buildPath);
    mainWindow.loadFile(buildPath);
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
};

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers
ipcMain.handle('check-file-exists', async (event, filePath) => {
  try {
    const exists = fs.existsSync(filePath);
    const stats = exists ? fs.statSync(filePath) : null;
    return {
      exists,
      isDirectory: stats ? stats.isDirectory() : false,
      isFile: stats ? stats.isFile() : false,
      fullPath: exists ? path.resolve(filePath) : null
    };
  } catch (error) {
    return {
      exists: false,
      error: error.message
    };
  }
});

ipcMain.handle('open-file-location', async (event, filePath) => {
  try {
    const fullPath = path.resolve(filePath);
    const stats = fs.statSync(fullPath);
    
    if (stats.isDirectory()) {
      shell.openPath(fullPath);
    } else {
      shell.showItemInFolder(fullPath);
    }
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// 遞迴搜尋函數
function searchRecursively(dirPath, searchPattern, results = [], maxDepth = 10, currentDepth = 0) {
  if (currentDepth > maxDepth) {
    return results;
  }

  try {
    const items = fs.readdirSync(dirPath);
    const searchLower = searchPattern.toLowerCase();

    for (const item of items) {
      const itemPath = path.join(dirPath, item);
      const itemLower = item.toLowerCase();

      try {
        const itemStats = fs.statSync(itemPath);
        
        // 檢查是否符合搜尋條件
        if (itemLower.includes(searchLower)) {
          results.push({
            name: item,
            fullPath: path.resolve(itemPath),
            isDirectory: itemStats.isDirectory(),
            isFile: itemStats.isFile(),
            size: itemStats.size,
            modifiedTime: itemStats.mtime,
            parentPath: dirPath
          });
        }

        // 如果是資料夾，遞迴搜尋
        if (itemStats.isDirectory()) {
          searchRecursively(itemPath, searchPattern, results, maxDepth, currentDepth + 1);
        }
      } catch (statError) {
        // 如果無法讀取檔案狀態或權限不足，跳過此項目
        continue;
      }
    }
  } catch (readError) {
    // 如果無法讀取目錄，跳過
    return results;
  }

  return results;
}

ipcMain.handle('fuzzy-search', async (event, folderPath, searchPattern) => {
  try {
    if (!fs.existsSync(folderPath)) {
      return { success: false, error: '指定的資料夾不存在', results: [] };
    }

    const stats = fs.statSync(folderPath);
    if (!stats.isDirectory()) {
      return { success: false, error: '指定的路徑不是資料夾', results: [] };
    }

    const results = searchRecursively(folderPath, searchPattern);

    // 按照類型和名稱排序：資料夾在前，然後是檔案，都按名稱排序
    results.sort((a, b) => {
      if (a.isDirectory && !b.isDirectory) return -1;
      if (!a.isDirectory && b.isDirectory) return 1;
      return a.name.localeCompare(b.name);
    });

    return { success: true, results, totalFound: results.length };
  } catch (error) {
    return { success: false, error: error.message, results: [] };
  }
});