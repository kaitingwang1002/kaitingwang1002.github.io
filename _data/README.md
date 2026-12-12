# 首页内容维护

在 GitHub 中打开对应的文件，点铅笔编辑。列表按文件里的顺序显示。这里的改动只供首页 `/` 使用，`/kt/` 单独维护。

| 要更新的内容 | 文件 | 编辑方法 |
| --- | --- | --- |
| 学术著作 | [publications.json](publications.json) | 复制一篇论文的记录，改作者和年份、标题、期刊及 DOI。DOI 只填 `10.` 开头的编号，网页自动生成完整链接。 |
| 教育背景 | [education.json](education.json) | 分别改时间、学校、学位和研究方向。没有研究方向时保留 `"research": ""`。 |
| 荣誉及奖项 | [honors.json](honors.json) | 每项写成一个带双引号的字符串。 |
| 年代记 | [chronicle.json](chronicle.json) | 每条包含 `heading` 和 `text`。年代记默认收起，点标题展开。 |

记录之间用英文逗号隔开，最后一条后面不加逗号。内容直接写普通文字，使用 `&` 即可。正文里的英文双引号写成 `\"`。提交前在 GitHub 的修改对比中检查标点和条目顺序。

姓名、照片说明、问候语、Apple Music、联系方式和页脚日期在 [index.html](../index.html)。配色和排版在 [style.css](../style.css) 顶部及对应区块。主题偏好由 [theme.js](../theme.js) 处理，导航行为在 [script.js](../script.js)，联系图标放在 [图标目录](../_includes/icons/)。

GitHub Pages 用 Jekyll 把这些文件生成完整的静态页面。保留首页最上方的三行设置。本地预览时，在装有 Jekyll 的环境中进入仓库根目录运行 `jekyll serve`，打开终端给出的地址。直接双击源文件会看到模板标记。
