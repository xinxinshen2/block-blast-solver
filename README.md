# Block Blast 解题器

纯静态网页，上传 8×8 游戏截图后自动识别并计算三个方块的放置顺序。无需账号、API Key、后端、Python 或付费服务。图片不离开浏览器。

## 使用

- 解压后直接打开 `index.html`（保留同目录的 `solver.js`）。
- 上传、拖入或粘贴截图，核对识别结果。
- 点击格子可修正棋盘与三个形状，然后点击计算。
- 按照步骤放置；图中彩色格是本步的方块，黄色描边是将清除的位置。

## 部署到 GitHub Pages

1. 在 https://github.com/new 创建公开仓库，例如 `block-blast-solver`。
2. 上传 `index.html`、`solver.js`、`README.md`、`test.js` 到仓库根目录，提交到 `main`。
3. 仓库 Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save。
4. 部署成功后访问 `https://你的用户名.github.io/block-blast-solver/`。

## 算法

识别：将截图标准化为 832×1803，按固定相对坐标采样，利用有立体边框方块的上亮下暗特征识别棋盘格。对三个方块分别枚举 1～5 格宽高并选择最佳连通形状。提供手动纠错，不依赖颜色分类。

搜索：8 行各用一个 8 位掩码。预计算每个形状的所有平移位置。DFS 穷举顺序与合法位置，每次同时消除满行和满列，使用状态记忆去重。不旋转方块。优先完整放完、消除最多行列、保留更多 3×3 空间并减少孤立空格。若无完整解，显示最长可行的部分解。

识别限制：基于提供的四张同布局竖屏截图开发，不保证适用于所有设备比例、主题、裁剪或动画中的截图。识别错误可直接点格修正。搜索仅对确认后的棋盘及当前三个方块保证穷尽合法解，不预测下一轮或保证全局最高分。

## 测试

`node test.js`（可选，运行测试需要 Node.js；网页使用不需要）。

## Copyright / 版权

© 2026 [xinxinshen2](https://github.com/xinxinshen2). All rights reserved. 允许个人非商业使用已部署的网页；未经书面许可不得复制、修改、转载、重新部署或商用源代码（法律或 GitHub 服务条款另有规定的除外）。详见 [LICENSE](LICENSE)。本项目为非官方工具。
