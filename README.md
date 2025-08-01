# FindYourFiles 檔案檢查工具

一個基於 Electron 和 React 開發的檔案和資料夾搜尋工具，提供快速的檔案存在性檢查功能。

![](img/success.png)
![](img/error.png)


## 功能特色

- 🔍 快速檢查指定路徑下的檔案或資料夾是否存在
- 📁 支援開啟檔案或資料夾所在位置
- 🎨 美觀的使用者介面，參考現代化設計風格
- ⚡ 基於 Electron 的跨平台桌面應用程式
- 🛡️ 安全的 IPC 通信機制

## 系統需求

- Node.js 14.0 或更高版本
- npm 或 yarn 套件管理器
- Windows 10/11 (主要支援平台)

## 快速安裝（推薦給一般用戶）

### 下載並安裝執行檔

1. **下載應用程式**
   - 進入 `build` 資料夾
   - 下載整個 `Find Your Files-win32-x64` 資料夾到您的電腦

2. **安裝步驟**
   - 將下載的資料夾移動到您想要的位置（如：`C:\Program Files\Find Your Files`）
   - 雙擊 `啟動檔案檢查工具.bat` 來執行程式
   - 或直接執行 `Find Your Files-win32-x64\Find Your Files.exe`

3. **首次執行**
   - Windows 可能會顯示安全警告，請點擊「更多資訊」然後選擇「仍要執行」
   - 建議將程式資料夾加入防毒軟體的白名單

## 開發者安裝與執行

### 開發模式

1. 克隆專案到本地端
```bash
git clone https://github.com/your-username/FindYourFiles.git
cd FindYourFiles
```

2. 安裝相依套件
```bash
npm install
```

3. 啟動開發模式
```bash
npm run dev
```

### 建置發佈版本

1. 建置 React 應用程式
```bash
npm run build
```

2. 打包 Electron 應用程式為可執行檔
```bash
npx electron-packager . "Find Your Files" --platform=win32 --arch=x64 --out=build --overwrite
```

### 專案檔案結構

```
build/
├── Find Your Files-win32-x64/    # 可執行的應用程式
│   ├── Find Your Files.exe       # 主程式執行檔
│   ├── resources/                # 應用程式資源
│   └── ...                       # 其他 Electron 相關檔案
├── 啟動檔案檢查工具.bat           # 快速啟動腳本
└── 安裝說明.txt                  # 安裝指南
```

## 使用方法

1. **輸入資料夾路徑**: 在第一個輸入框中輸入要搜尋的資料夾完整路徑
   - 範例: `C:\Users\Documents`、`D:\Projects`、`C:\Program Files`

2. **輸入搜尋目標**: 在第二個輸入框中輸入要查找的檔案或資料夾名稱
   - 範例: `report.docx`、`config.json`、`images`

3. **執行搜尋**: 點擊「檢查檔案/資料夾是否存在」按鈕

4. **查看結果**: 系統會顯示檔案是否存在
   - 如果存在，會顯示完整路徑並提供「開啟位置」按鈕
   - 如果不存在，會顯示相應的提示訊息

## 專案結構

```
FindYourFiles/
├── public/
│   ├── electron.js          # Electron 主程序
│   ├── preload.js          # 預載腳本
│   └── index.html          # HTML 模板
├── src/
│   ├── App.js              # React 主元件
│   ├── index.js            # React 入口點
│   └── index.css           # 樣式檔案
├── UI/                     # UI 原型圖片
├── package.json            # 專案配置
└── README.md              # 專案說明
```

## 技術架構

- **前端**: React 18.2.0
- **桌面框架**: Electron 27.0.0
- **建置工具**: React Scripts 5.0.1
- **打包工具**: Electron Packager
- **開發工具**: Concurrently, Wait-on

## 安全性

- 使用 `contextIsolation` 和 `preload` 腳本確保安全的 IPC 通信
- 禁用 `nodeIntegration` 以防止安全漏洞
- 所有檔案系統操作都在主程序中進行，確保安全性

## 開發說明

### 主要 IPC 通道

1. `check-file-exists`: 檢查檔案或資料夾是否存在
2. `open-file-location`: 開啟檔案或資料夾位置

### customization

可以透過修改 `src/index.css` 來自訂應用程式的外觀和風格。

## 授權

MIT License

## 貢獻

歡迎提交 Issues 和 Pull Requests 來改善這個專案。

## 更新日誌

### v1.0.0
- 初始版本發布
- 基本的檔案搜尋功能
- 開啟檔案位置功能
- 現代化 UI 設計
