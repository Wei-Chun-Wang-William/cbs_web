# Element Plus 集成指南

## 📦 項目分析

### 技術棧
- **Vue**: 3.5.28 (最新穩定版)
- **Vite**: 7.3.1 (快速開發構建工具)
- **TypeScript**: 5.9 (類型安全)
- **Router**: Vue Router 5.0.2 (路由管理)
- **State Management**: Pinia 3.0.4 (狀態管理)

### 項目特點
✅ 完整的 TypeScript 支持  
✅ 模塊化架構  
✅ ESLint + Prettier 代碼規範  
✅ 現代化的開發工具鏈  

---

## 🚀 Element Plus 集成完成

### 已安裝的包
```
element-plus                      (UI 組件庫)
unplugin-vue-components           (自動導入組件)
unplugin-auto-import              (自動導入 API)
```

### 配置修改

#### 1. **vite.config.ts** ✅
- 添加 `unplugin-auto-import` 插件
- 添加 `unplugin-vue-components` 插件
- 配置 Element Plus 自動導入解析器

#### 2. **src/main.ts** ✅
- 導入 Element Plus 全局樣式

#### 3. **tsconfig.app.json** ✅
- 配置 Element Plus TypeScript 全局類型

---

## 💡 使用示例

### 基本按鈕
```vue
<template>
  <el-button type="primary">Click me</el-button>
</template>
```

### 輸入框
```vue
<template>
  <el-input v-model="message" placeholder="Please input" />
</template>

<script setup>
import { ref } from 'vue'
const message = ref('')
</script>
```

### 表格
```vue
<template>
  <el-table :data="data" stripe>
    <el-table-column prop="name" label="Name" width="180" />
    <el-table-column prop="email" label="Email" />
  </el-table>
</template>
```

### 消息提示
```vue
<script setup>
import { ElMessage } from 'element-plus'

const showMessage = () => {
  ElMessage.success('Operation successful!')
}
</script>
```

---

## 📚 常用組件

### 表單相關
- `<el-form>` - 表單容器
- `<el-form-item>` - 表單項
- `<el-input>` - 輸入框
- `<el-select>` - 選擇器
- `<el-date-picker>` - 日期選擇器
- `<el-checkbox>` - 複選框
- `<el-radio>` - 單選框

### 數據展示
- `<el-table>` - 表格
- `<el-pagination>` - 分頁
- `<el-tree>` - 樹形控件
- `<el-tooltip>` - 提示文本

### 提示反饋
- `ElMessage` - 消息提示
- `ElNotification` - 通知提醒
- `ElMessageBox` - 確認框
- `<el-dialog>` - 對話框

### 導航
- `<el-menu>` - 菜單
- `<el-breadcrumb>` - 面包屑
- `<el-tabs>` - 選項卡

### 其他
- `<el-button>` - 按鈕
- `<el-icon>` - 圖標
- `<el-badge>` - 標簽
- `<el-tag>` - 標籤

---

## 🎯 自動導入功能

由於已配置了 `unplugin-auto-import` 和 `unplugin-vue-components`，您無需手動導入：

❌ **不需要這樣做**
```typescript
import { ElButton } from 'element-plus'
import ElMessage from 'element-plus'
```

✅ **自動導入，直接使用**
```vue
<template>
  <el-button>Click</el-button>
</template>

<script setup>
// ElMessage 會自動導入
ElMessage.success('Success!')
</script>
```

---

## 🎨 主題定制

### 使用 CSS 變量自定義主題

在 `src/assets/main.css` 中添加：

```css
:root {
  /* 主色調 */
  --el-color-primary: #409eff;
  
  /* 成功色 */
  --el-color-success: #67c23a;
  
  /* 警告色 */
  --el-color-warning: #e6a23c;
  
  /* 錯誤色 */
  --el-color-danger: #f56c6c;
}
```

---

## 🧪 示例組件

查看 `src/components/ElementPlusDemo.vue` 以了解更多用法示例，包括：
- 按鈕變體
- 輸入框
- 表單驗證
- 表格展示
- 消息提示
- 通知組件

---

## 📖 官方文檔

- **Element Plus 文檔**: https://element-plus.org/
- **Vue 3 文檔**: https://vuejs.org/
- **Vite 文檔**: https://vitejs.dev/

---

## 🔧 常見問題

### Q: 組件沒有被識別？
A: 確保已經運行 `npm install` 並重啟開發服務器。

### Q: TypeScript 提示不工作？
A: 檢查 `tsconfig.app.json` 中是否添加了 `"types": ["element-plus/global"]`

### Q: 樣式不正確？
A: 確保在 `src/main.ts` 中導入了 `import 'element-plus/dist/index.css'`

---

## 🚀 開發命令

```bash
# 開發模式
npm run dev

# 類型檢查
npm run type-check

# 構建項目
npm run build

# 預覽構建
npm run preview

# 代碼檢查和格式化
npm run lint
npm run format
```

---

## ✨ 下一步建議

1. **探索 Element Plus 組件庫** - 根據需要選擇合適的組件
2. **集成路由** - 在 `src/router` 中定義頁面路由
3. **狀態管理** - 在 `src/stores` 中使用 Pinia 管理應用狀態
4. **API 集成** - 創建 HTTP 客戶端集成後端 API
5. **自定義主題** - 根據品牌需求自定義 Element Plus 主題

祝您開發愉快！🎉

