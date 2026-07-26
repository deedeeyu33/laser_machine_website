# POLYBONDA 英文产品销售手册

这是一个无前端框架的 8 页 HTML/CSS 手册项目。默认浏览器预览为 US Letter portrait，同时可导出 US Letter 与 A4 PDF。

## 预览

在 `polybonda-brochure` 目录运行：

```bash
python3 -m http.server 4173
```

浏览器打开 `http://127.0.0.1:4173/`。也可以直接打开 `index.html`。

## 替换产品图片

将高清整机图放入 `assets/products/`，推荐 JPG 或 PNG。然后在 `index.html` 中搜索 `qx-series-source.jpg`，替换为新文件名。建议白底或透明背景，不要拉伸图片。

## 替换案例图片

将案例图放入 `assets/applications/`。在 `index.html` 中搜索对应的 `<img src="assets/applications/...">` 并修改文件名和 `alt` 说明。补充案例信息时，请同时更新工件、污染物、使用型号以及 Before / After 标签。

## 修改联系方式

在 `index.html` 搜索 `Start the conversation`，修改电话和地址。获得正式网站、企业邮箱、WhatsApp 和二维码后，可在同一区块增加；不要使用未经确认的信息。

## 增加小型检测设备

将确认销售的设备图片放入 `assets/supporting-products/`，然后在第 7 页安全提示上方新增一个简短模块。只展示已确认的产品名称、用途和参数。

## 导出 PDF

项目使用 Playwright：

```bash
 npm install
mkdir -p dist
node export-pdf.js
```

如 Chromium 不在脚本的默认位置，可在运行前设置 `CHROME_PATH` 指向本机 Chrome/Chromium 可执行文件。

输出：

- `dist/Polybonda-Laser-Cleaning-Systems-Brochure-EN.pdf`（US Letter）
- `dist/Polybonda-Laser-Cleaning-Systems-Brochure-EN-A4.pdf`（A4）

## 内容更新原则

- 不添加未经确认的技术参数、认证、案例归属、保修或销售承诺。
- 敏感或关键表面建议先做应用测试。
- 更新规格前，用铭牌、正式规格表或供应商书面确认交叉核对。
