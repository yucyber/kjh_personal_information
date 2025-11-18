# 孔江华简历（前端工程训练营作业）

## 项目简介
- 单页式前端简历，展示个人信息、教育背景、技能、项目/实习经历与自我评价
- 响应式布局，适配桌面与移动端
- 带折叠动画的章节、项目详情及右侧悬浮求职卡片

## 主要技术
- 纯 `HTML + CSS + JavaScript`
- CSS Grid/Flex 布局、渐变背景、玻璃拟态效果
- 简易交互：折叠/展开、滚动动画、滚动监听、打印/返回顶部

## 本地预览
```bash
git clone https://github.com/yucyber/kjh_personal_information.git
cd kjh_personal_information
# 使用 VSCode Live Server 或任意静态服务器
npx serve .
# 浏览器打开 http://localhost:3000/resume.html
```

- 也可直接双击 `resume.html` 用浏览器打开（推荐 Chrome/Edge）。

## 目录结构
```
├─ resume.html    # 主页面
├─ styles.css     # 样式
├─ script.js      # 交互逻辑
└─ 证件照jpg.jpg   # 个人照片
```

## 常用脚本
- `npm install serve -g`（可选）：安装静态服务器
- `serve .`：启动本地预览

## 部署建议
- GitHub Pages：仓库设置中启用 Pages，选择 `main` 分支根目录
- 其他静态托管（Vercel/Netlify）：直接导入仓库即可

## License
仅供个人学习/求职展示，禁止未经授权的商业用途。***

