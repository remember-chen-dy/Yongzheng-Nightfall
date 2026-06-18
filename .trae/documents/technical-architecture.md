# 技术架构文档：清宫风云

## 1. 架构设计

```mermaid
flowchart TB
  subgraph Frontend["前端层"]
    A["React 18 + TypeScript"]
    B["React Router DOM"]
    C["Tailwind CSS"]
    D["Zustand"]
  end
  subgraph Assets["静态资源"]
    E["人物画像（AI 生成）"]
    F["字体、纹理、图标"]
  end
  A --> B
  A --> C
  A --> D
  A --> E
  A --> F
```

## 2. 技术描述

- **前端**：React@18 + TypeScript + Vite
- **样式**：Tailwind CSS@3
- **路由**：React Router DOM
- **状态管理**：Zustand（用于当前人物、关系图交互状态）
- **图标**：lucide-react
- **人物画像**：通过 `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image` 生成并保存至 `public/portraits/`
- **关系图**：原生 SVG + 自定义力导向算法实现，无需外部图表库

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页：朝代卷轴与人物长廊 |
| `/person/:id` | 人物详情页 |
| `/relations` | 人物关系图页 |

## 4. 项目结构

```
/public
  /portraits          # 人物画像图片
  /textures           # 宣纸、水墨纹理背景
/src
  /components         # 可复用组件
  /pages              # 页面组件
  /data               # 人物与关系数据
  /store              # Zustand 状态
  /styles             # 全局样式与 CSS 变量
```
