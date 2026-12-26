# Refined GitHub（简体中文）
[English](readme.md) · [原项目](https://github.com/refined-github/refined-github) · [隐私政策（中文）](privacy-policy.zh-CN.md)

一款精简 GitHub 界面、补充实用功能的浏览器扩展。原项目希望 GitHub 将这些改进纳入原生产品。支持 GitHub Enterprise（[启用方法](https://fregante.github.io/webext-permission-toggle/?name=Refined%20GitHub)）。GITHUB 和 REFINED GITHUB 商标归 GitHub, Inc. 所有并在授权下使用。

## 安装与语言设置

- 原版商店：[Chrome / Edge](https://chrome.google.com/webstore/detail/refined-github/hlepfoohegkhhmjieoechaddaejaokhf)、[Firefox（含 Android）](https://addons.mozilla.org/firefox/addon/refined-github-/)、[Safari（Mac、iOS、iPadOS）](https://apps.apple.com/app/id1519867270)。商店中的原版不一定包含本分支的语言功能。
- 此源码版本：Node.js 24 或更高版本，运行 `npm ci` 和 `npm run build`，在 Chrome/Edge 140+ 扩展管理页开启开发者模式，加载生成的 `distribution/` 目录。暂停原版，避免两套扩展同时运行。
- 扩展设置顶部的“显示语言”可选择跟随浏览器、简体中文或 English。语言保存在当前浏览器，独立于各域名的功能设置；非中文浏览器默认使用英文。修改后设置页重新加载，现有 GitHub 标签页刷新即可更新扩展控件。
- 浏览器管理的扩展描述跟随浏览器语言；GitHub 原生页面不由本扩展进行全站汉化。未纳入翻译的原生组件、上游既有提示和样式文字可能仍是英文。

## 操作与安全

多数 JavaScript 功能可以从扩展设置中单独关闭，也可以用自定义 CSS 覆盖样式。功能 ID、权限、存储键和 GitHub API 行为保持不变。语言搜索支持中英文和功能 ID；翻译仅在本地执行，不上传网页或令牌。

个人访问令牌不是语言切换所必需的。配置访问令牌前请确认权限范围；设置导出可能包含令牌。删除仓库、分支、修改工作流或放弃变更等原有操作仍需谨慎。

## 主要功能


### 仓库

- **`repo-header-info`**：在仓库页头显示星标数、CI、Fork 和私有状态。 [截图](https://github.com/user-attachments/assets/6b115387-962c-4cf4-b864-c750f9c8e0b1)
- **`swap-branches-on-compare`**：在分支比较页增加交换分支链接。 [截图](https://user-images.githubusercontent.com/44045911/230370539-ebc94246-864f-48f2-85fa-7318fc1f6d71.png)
- **`repo-age`**：在仓库侧栏显示创建至今的时间。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252176778-f8260312-d0dc-41b5-a4d1-ca680208d347.png)
- **`show-open-prs-of-forks`**：在 Fork 仓库列表上显示你向原仓库提出的开放 PR 数量。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252177140-94165582-628b-45b6-9a62-faf0c7fc2335.png)
- **`clean-repo-filelist-actions`**：压缩仓库文件列表中的部分按钮，为其他功能腾出空间。 [截图](https://user-images.githubusercontent.com/1402241/108955170-52d48080-7633-11eb-8979-67e0d3a53f16.png)
- **`new-repo-disable-projects-and-wikis`**：创建仓库时自动关闭 Projects 与 Wiki。 [截图](https://github.com/user-attachments/assets/2537e5a0-f537-4901-8d11-96c1f536663e)
- **`sticky-sidebar`**：仓库、Issue 和 PR 侧栏在视口能容纳时固定显示。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252179311-ea6d42dc-1525-401a-bc4d-404cf8fa1785.gif)
- **`link-to-github-io`**：在仓库中加入访问对应 github.io 网站的链接。 [截图](https://user-images.githubusercontent.com/34235681/152473104-c4723999-9239-48fd-baee-273b01c4eb87.png)
- **`github-actions-indicators`**：在工作流侧栏标记可手动触发的工作流，并显示适用的下次计划运行时间。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252181237-a1d809b1-e5d4-4747-9654-7dde5ab5c61a.png)
- **`quick-repo-deletion`**：简化仓库删除，在零星标仓库中增加删除 Fork 按钮；Shift + Alt 点击可缩短操作。 [截图](https://github.com/user-attachments/assets/9e05ec18-680d-4fbd-acbd-2b5b3505c5b5)
- **`delete-branch`**：在分支页面增加删除当前分支的按钮。 [截图](https://github.com/user-attachments/assets/02478585-0613-4070-9616-df069dbc6c38)
- **`pr-from-branch`**：在分支页面一键创建 PR。 [截图](https://github.com/user-attachments/assets/7f42664a-76e6-4518-88b2-20b69a3260f9)
- **`archive-forks-link`**：帮助查找已归档仓库的分支副本（Fork）。 [截图](https://user-images.githubusercontent.com/1402241/230362566-12493c80-bffe-4c7a-b9ba-4a11b1358ab0.png)
- **`repo-avatars`**：为公开仓库页头增加所有者头像。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/255323568-aee4d90e-844e-41e8-880a-ce466826516c.png)
- **`small-user-avatars`**：在 Issue、PR 列表及提及用户名旁显示小头像。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/271184107-24ec471e-54d1-434a-a5f2-615902d2cad9.png)
- **`action-pr-link`**：将工作流运行结果链接回触发它的 PR。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/50487467/241645264-076a0137-36a2-4fd0-a66e-735ef3b3a563.png)
- **`mobile-tabs`**：压缩手机端的仓库标签页（依赖 extensible-nav）。 [截图](https://user-images.githubusercontent.com/1402241/245446231-28f44b59-0151-4986-8cb9-05b5645592d8.png)
- **`visit-tag`**：按特定标签浏览仓库文件时提供查看该标签本身的链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/285123739-e5f4fa0a-3f48-49ef-9b87-2fd6f183c923.png)
- **`actions-run-removal`**：在工作流运行列表中更快地取消或删除运行。 [截图](https://github.com/user-attachments/assets/a054f9b4-9d56-40c0-9aac-09a8b07bbb3b)
- **`rerun-workflow`**：把重新运行任务的下拉菜单改成按钮，并支持 R、F 重试失败任务。 [截图](https://github.com/user-attachments/assets/67331112-f5b2-4a2b-af43-800d46bd6bf7)
- **`extend-repo-tabs`**：折叠不常用或没有内容的仓库标签页，并为 Projects、Wiki 增加计数。 [截图](https://github.com/user-attachments/assets/e7fa93ff-fc01-410d-b4da-f1fb96a85326)
- **`subscribe-releases`**：增加一键订阅仓库发行版的按钮。 [截图](https://github.com/user-attachments/assets/76f211ae-7f7e-4ca6-843c-38a63a364813)
- **`fork-you`**：改进 Fork 按钮，使其始终打开下拉菜单。 [截图](https://github.com/user-attachments/assets/177246ec-2776-4412-9d3b-3edde5ecb533)

### 文件管理

- **`download-folder-button`**：通过 download-directory.github.io 增加整个目录的下载入口。 [截图](https://user-images.githubusercontent.com/46634000/158347358-49234bb8-b9e6-41be-92ed-c0c0233cbad2.png)
- **`quick-file-edit`**：在仓库文件列表中增加编辑按钮。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252182890-081975f4-f041-4ba5-ae48-d52cb0796543.png)
- **`repo-wide-file-finder`**：在整个仓库中启用文件查找快捷键 T。
- **`show-associated-branch-prs-on-fork`**：在 Fork 仓库分支上显示相关 PR。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/260873542-2a7fc7a2-231f-4f2e-9c7e-272d894de4c6.png)
- **`html-preview-link`**：增加 HTML 文件的预览链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/260874191-69d386a0-7c1f-42ae-84fd-4f67f90982da.png)
- **`file-age-color`**：高亮文件列表中最近修改的项目。 [截图](https://user-images.githubusercontent.com/1402241/218314631-1442cc89-3616-40fc-abe2-9ba3d3697b6a.png)
- **`previous-version`**：一键查看文件的上一版本。 [截图](https://github.com/refined-github/refined-github/assets/1402241/bc82cc77-bde2-4683-98a6-012c87b4a319)
- **`absolute-time`**：为仓库文件列表中超过六个月的提交显示具体日期。 [截图](https://github.com/user-attachments/assets/8c2bbd77-94fc-4917-8fef-ebdbd83a2c24)

### 代码

- **`linkify-code`**：将代码中的 Issue、PR 引用及网址转换为链接。 [截图](https://cloud.githubusercontent.com/assets/170270/25370217/61718820-29b3-11e7-89c5-2959eaf8cac8.png)
- **`copy-on-y`**：增强 Y 快捷键，同时复制固定链接。 [截图](https://github.com/user-attachments/assets/2237c549-5fc8-405c-8a72-7da518d23b0e)
- **`list-prs-for-file`**：提示当前文件是否正在被开放 PR 修改。 [截图](https://user-images.githubusercontent.com/1402241/234559302-b9911ac2-a1bb-4f8a-8e88-078d631cde18.png)
- **`refined-github.css`**：在 GitHub 不遵循用户设置时将制表符宽度从 8 个空格改为 4 个。 [截图](https://cloud.githubusercontent.com/assets/170270/14170088/d3be931e-f755-11e5-8edf-c5f864336382.png)
- **`esc-to-deselect-line`**：按 Esc 取消选中的代码行。
- **`list-prs-for-branch`**：在分支提交列表中显示涉及当前分支的 PR。 [截图](https://user-images.githubusercontent.com/16872793/119760295-b8751a80-be77-11eb-87da-91d0c403bb49.png)

### 撰写评论

- **`tab-to-indent`**：评论框中启用 Tab 与 Shift + Tab 缩进。 [截图](https://user-images.githubusercontent.com/1402241/33802977-beb8497c-ddbf-11e7-899c-698d89298de4.gif)
- **`collapsible-content-button`**：在文本编辑器中增加插入可折叠内容的按钮（HTML details）。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/260875648-bd495d27-4cd1-4190-bcc5-b8b476f07d39.png)
- **`fit-textareas`**：自动调整评论文本框高度，减少内部滚动条。 [截图](https://user-images.githubusercontent.com/1402241/54336211-66fd5e00-4666-11e9-9c5e-111fccab004d.gif)
- **`quick-comment-edit`**：一键编辑评论，无需打开下拉菜单。 [截图](https://user-images.githubusercontent.com/46634000/162252055-54750c89-0ddc-487a-b4ad-cec6009d9870.png)
- **`one-key-formatting`**：按 Markdown 标记字符时包裹所选文本，而不是替换。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/261155564-e7aabd0e-b14b-4fe6-b379-62e7419c43f8.gif)
- **`clean-rich-text-editor`**：隐藏评论编辑器中不必要的提示和工具栏项目（仍可通过快捷键使用）。 [截图](https://user-images.githubusercontent.com/46634000/158201651-7364aba7-f9d0-4a51-89c4-2ced0cc34e48.png)
- **`quick-mention`**：在 Issue 和 PR 中增加 @提及用户的按钮。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/261158402-5a79cc3e-4331-475f-8063-5ed81fefcf10.gif)
- **`table-input`**：在文本编辑器中增加快捷插入简化 HTML 表格的按钮。 [截图](https://user-images.githubusercontent.com/46634000/94559114-09892c00-0261-11eb-8fb0-c5a85ea76b6f.gif)
- **`unfinished-comments`**：提醒隐藏标签页中尚未完成的评论。 [截图](https://user-images.githubusercontent.com/1402241/97792086-423d5d80-1b9f-11eb-9a3a-daf716d10b0e.gif)
- **`quick-review-comment-deletion`**：编辑评审评论时增加一键删除入口。 [截图](https://github.com/user-attachments/assets/4e56a9d8-5f6f-48f7-921a-8288c0eb5435)
- **`avoid-accidental-submissions`**：防止在提交、PR 或 Issue 标题框中误按 Enter 提交；可用 Ctrl + Enter。 [截图](https://user-images.githubusercontent.com/723651/125863341-6cf0bce0-f120-4cec-ac1f-1ce35920e7a7.gif)
- **`no-self-reference`**：警告指向自身的引用链接，减少误操作。 [截图](https://github.com/user-attachments/assets/f5f7a3da-513e-4eff-9571-1cdb72fac2bd)

### 阅读评论

- **`reactions-avatars`**：显示回应评论的用户头像。 [截图](https://user-images.githubusercontent.com/1402241/236628453-8b646178-b838-44a3-9541-0a9b5f54a84a.png)
- **`embed-gist-inline`**：内嵌评论中单独一行链接的简短 Gist。 [截图](https://user-images.githubusercontent.com/1402241/152117903-80d784d5-4f43-4786-bc4c-d4993aec5c79.png)
- **`comments-time-machine-links`**：增加链接，可按评论时的版本浏览仓库和相关文件。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252749373-9313f1d9-3d92-44a2-a1d1-2b49a29e6a5c.png)
- **`show-names`**：在用户名旁显示真实姓名。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252756294-94785dc2-423e-498c-939a-359a012036e0.png)
- **`shorten-links`**：将网址及仓库链接缩短为可读引用，如 user/repo/.file@提交哈希。 [截图](https://user-images.githubusercontent.com/1402241/27252232-8fdf8ed0-538b-11e7-8f19-12d317c9cd32.png)
- **`preview-hidden-comments`**：在原位置预览隐藏评论。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/262556553-ca04b870-9adb-4a8c-a6d0-6238863948be.png)
- **`hide-low-quality-comments`**：隐藏仅表达回应的低信息量评论（维护者除外），可重新显示。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/258220965-4743b9b9-2aef-41b3-a905-ccf8d7beb74e.png)
- **`scrollable-areas`**：限制过高的代码块和引用区高度。
- **`quick-comment-hiding`**：简化隐藏评论的操作界面。 [截图](https://user-images.githubusercontent.com/1402241/43039221-1ddc91f6-8d29-11e8-9ed4-93459191a510.gif)
- **`open-issue-to-latest-comment`**：Issue 列表的评论图标直接跳转到最新评论。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/261159396-0610574b-ab1f-42fb-813f-ee7310a1e5b6.png)
- **`expand-all-hidden-comments`**：在长讨论中 Alt 点击加载更多，一次最多加载 200 条评论，而非 60 条。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/261160123-9c4f894b-38c0-446f-af50-9beca7ff1f74.png)
- **`keyboard-navigation`**：在 Issue、PR 和文件列表中按 J/K 向下/上移动焦点，X 切换文件查看状态。 [截图](https://user-images.githubusercontent.com/1402241/86573176-48665900-bf74-11ea-8996-a5c46cb7bdfd.gif)
- **`hidden-content`**：按 Ctrl/Cmd + F 时提示页面内存在隐藏评论或文件。 [截图](https://github.com/user-attachments/assets/5437d8fc-c539-4d13-98b3-d7049d2d92e7)
- **`linkify-reactors`**：将表情回应的用户列表转换成可点击链接。 [截图](https://github.com/user-attachments/assets/aa74301c-8fad-4225-9bed-cd3e4df238b1)

### Issue 与 PR 讨论

- **`open-all-conversations`**：一次打开所有可见的 Issue 和 PR。 [截图](https://github.com/user-attachments/assets/0d890b01-d5ca-4247-8270-055dd6355606)
- **`sticky-conversation-list-toolbar`**：将 Issue 和 PR 列表筛选栏固定在顶部。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/261164103-875b70f7-5adc-4bb2-b158-8d5231d47da2.gif)
- **`conversation-authors`**：突出显示你或当前仓库协作者创建的 Issue 和 PR。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252804821-a412e05c-fb76-400b-85b5-5acbda538ab2.png)
- **`align-issue-labels`**：在 Issue 和 PR 列表中将标签对齐到标题下方左侧。 [截图](https://github.com/user-attachments/assets/dca5dc12-7283-4704-a93f-5bfe5f2b1938)
- **`last-update-sort`**：将 Issue 和 PR 默认排序改为最近更新。
- **`global-conversation-list-filters`**：在全局 PR 搜索中增加我的仓库及我评论过的筛选项。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/253048449-2f7cc331-c379-4ec0-a542-441e8b4f8d79.png)
- **`clean-conversation-sidebar`**：隐藏 Issue 和 PR 侧栏的空区域或空状态标签。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/253054419-48c38c01-b1dc-42ca-9ff6-fd63392b5921.png)
- **`clean-conversation-filters`**：没有项目时隐藏 Issue 和 PR 列表的 Projects 筛选项。 [截图](https://github.com/user-attachments/assets/b690405f-b138-413d-9779-9467c160e802)
- **`toggle-everything-with-alt`**：Alt 点击按钮或复选框，可一次切换同类项目。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/253063446-6f556e7d-2ac5-439d-92f0-0c6d719fc86f.gif)
- **`extend-conversation-status-filters`**：在搜索中切换开放、关闭和合并状态筛选。 [截图](https://user-images.githubusercontent.com/1402241/73605061-2125ed00-45cc-11ea-8cbd-41a53ae00cd3.gif)
- **`bugs-tab`**：仓库存在带 bug 标签的开放 Issue 时增加 Bugs 标签页（依赖 extensible-nav）。 [截图](https://user-images.githubusercontent.com/46634000/156766081-f2ea100b-a9f3-472b-bddc-a984a88ddcd3.png)
- **`pinned-issues-update-time`**：在置顶 Issue 中以更新时间替换创建时间。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/240707405-e416be14-5ab5-4869-b33c-f43aab7afcb6.png)
- **`mark-pinned`**：在 Issue 列表中标记置顶项目，便于识别重复行。 [截图](https://github.com/user-attachments/assets/8ca3eb03-9567-4894-ace3-98de4d453f86)
- **`mark-locked`**：在仓库列表中标记已锁定的 Issue 和 PR。 [截图](https://github.com/user-attachments/assets/4b186778-d9d5-447f-8077-d645dd5a8b17)
- **`clean-pinned-issues`**：将置顶 Issue 从并排卡片改为普通列表。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/258224321-e8ee8c70-6952-4a42-8626-6b5f31d167a3.png)
- **`clean-conversation-headers`**：减少 PR 页头中重复的合并来源、目标和提交数量信息。 [截图](https://user-images.githubusercontent.com/44045911/112314137-a34b0680-8ce3-11eb-9e0e-8afd6c8235c2.png)
- **`dim-bots`**：淡化机器人产生的提交和 PR。 [截图](https://user-images.githubusercontent.com/1402241/220607557-f8ea0863-f05b-48c8-a447-1fec42af0afd.gif)
- **`esc-to-cancel`**：按 Esc 取消编辑 PR 标题。 [截图](https://user-images.githubusercontent.com/35100156/98303086-d81d2200-1fbd-11eb-8529-70d48d889bcf.gif)
- **`no-duplicate-list-update-time`**：列表中的更新时间与打开、关闭或合并时间相同时隐藏重复时间。 [截图](https://user-images.githubusercontent.com/1402241/111357166-ac3a3900-864e-11eb-884a-d6d6da88f7e2.png)
- **`linkify-user-labels`**：将贡献者、成员、协作者标签链接至该作者的仓库提交。 [截图](https://user-images.githubusercontent.com/1402241/177033344-4d4eea63-e075-4096-b2d4-f4b879f1df31.png)
- **`jump-to-conversation-close-event`**：增加跳转至 Issue 或 PR 最近关闭事件的链接。 [截图](https://user-images.githubusercontent.com/16872793/177792713-64219754-f8df-4629-a9ec-33259307cfe7.gif)
- **`locked-issue`**：在锁定的 Issue 与 PR 中显示标记。 [截图](https://user-images.githubusercontent.com/1402241/283015579-0a04becc-9bff-4aef-8770-272d6804970b.png)
- **`easy-toggle-hidden-comments`**：点击标题栏即可展开或收起隐藏评论及已解决或过时的评审讨论。 [截图](https://github.com/user-attachments/assets/d002c991-621e-4ac2-adac-099916af107f)

### 查看 Pull Request

- **`linkify-commit-sha`**：查看 PR 提交时提供原提交的链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/261164635-b3caa3fa-3bb6-41a5-90d3-4aba84517da6.png)
- **`pr-filters`**：在 PR 列表中增加草稿 PR 下拉筛选。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/253068868-6afb4656-4ef5-4846-89c5-24dc6ee7f839.png)
- **`unclip-checks`**：展开检查面板时自动显示所有检查，无需内部滚动。 [截图](https://github.com/user-attachments/assets/785fffab-43e8-4f79-8170-7c264111df9f)
- **`pr-approvals-count`**：在 PR 列表中显示按颜色区分的评审数量。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/253125143-d10d95df-4a89-4692-b218-5eba5cd79906.png)
- **`highlight-non-default-base-branch`**：在 PR 列表中突出非默认目标分支。 [截图](https://user-images.githubusercontent.com/1402241/88480306-39f4d700-cf4d-11ea-9e40-2b36d92d41aa.png)
- **`hide-inactive-deployments`**：隐藏 PR 中不活动或失败的部署。
- **`previous-next-commit-buttons`**：在提交标签页底部增加上一条、下一条提交按钮。 [截图](https://user-images.githubusercontent.com/24777/41755271-741773de-75a4-11e8-9181-fcc1c73df633.png)
- **`conflict-marker`**：在 PR 列表中标记存在合并冲突的 PR。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/253128438-d67c8f49-44f1-4e15-9363-a717109fef39.png)
- **`pr-commit-lines-changed`**：在 PR 提交中显示新增、删除行数。 [截图](https://github.com/user-attachments/assets/eb0f5e6e-9870-4daf-8c00-f1f23f61ef0f)
- **`cross-deleted-pr-branches`**：为 PR 中已删除的分支加删除线。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/256963526-646ac7d0-3e7f-40c6-ba39-014b49bc0063.png)
- **`batch-mark-files-as-viewed`**：在 PR 文件页按住 Shift 点击两个复选框，批量切换中间文件的已查看状态。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257009611-17249bee-d2e2-42ac-bdf0-ebc90029544e.gif)
- **`closing-remarks`**：显示已合并 PR 首次进入的 Git 标签；尚未发布时提示创建发行版。 [截图](https://user-images.githubusercontent.com/1402241/169497171-85d4a97f-413a-41b4-84ba-885dca2b51cf.png)
- **`pr-jump-to-first-non-viewed-file`**：点击 PR 进度条时跳转至首个未查看文件。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257011208-764f509d-fed9-424b-84e9-c01cf2fd428b.gif)
- **`view-last-pr-deployment`**：在 PR 页头增加打开最近部署的链接。 [截图](https://github.com/user-attachments/assets/90d2498d-ef65-45b9-96eb-07e7988bea61)
- **`no-unnecessary-split-diff-view`**：对不适合分栏的文件始终使用统一差异视图。 [截图](https://user-images.githubusercontent.com/46634000/121495005-89af8600-c9d9-11eb-822d-77e0b987e3b1.png)
- **`emphasize-draft-pr-label`**：让列表中的草稿 PR 更容易区别。 [截图](https://user-images.githubusercontent.com/1402241/218252438-062a1ab3-4437-436d-9140-87bee23aaefb.png)
- **`clean-checks-list`**：优先显示失败和等待中的合并检查，并完整显示检查名称。
- **`mobile-tabs-pr`**：缩小手机端 PR 标签页，减少横向滚动。
- **`dim-viewed-files`**：淡化 PR 文件树中已查看的文件，突出未审查文件。 [截图](https://github.com/user-attachments/assets/fad7e90a-900b-4d58-9d9d-c5f551848572)

### 编辑 Pull Request

- **`sync-pr-commit-title`**：默认以 PR 标题作为压缩合并提交标题，并在修改后同步。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257011579-25332762-b25f-407b-b6d2-bbfc13de2be7.png)
- **`update-pr-from-base-branch`**：为 PR 增加更新分支和 Rebase 按钮，无需逐个配置仓库同类功能。 [截图](https://github.com/user-attachments/assets/7bd2745b-c57c-4c26-bbb8-b05e9cf089db)
- **`one-click-review-submission`**：简化 PR 评审表单，一键选择通过或拒绝等评审方式。 [截图](https://user-images.githubusercontent.com/1402241/236627732-df341ff7-cd98-4cd0-a579-722d1fffa5cf.png)
- **`pull-request-hotkeys`**：使用 G + 左/右方向键，或 G + 1 至 4 切换 PR 标签页。 [截图](https://user-images.githubusercontent.com/16872793/94634958-7e7b5680-029f-11eb-82ea-1f96cd11e4cd.png)
- **`pr-branch-auto-delete`**：合并 PR 后自动删除可删除的分支；排除 develop、release/* 等长期分支。 [截图](https://user-images.githubusercontent.com/1402241/177067141-eabc7494-38a2-45b5-aef9-ac33cc0da370.png)
- **`one-click-pr-or-gist`**：一键创建草稿 PR 或公开 Gist。 [截图](https://user-images.githubusercontent.com/34235681/152473201-868ad7c1-e06f-4826-b808-d90bca7f08b3.png)
- **`clear-pr-merge-commit-message`**：简化 PR 合并提交信息，仅保留去重后的人工共同作者。 [截图](https://user-images.githubusercontent.com/1402241/79257078-62b6fc00-7e89-11ea-8798-c06f33baa94b.png)
- **`quick-review`**：在 PR 侧栏增加快速评审按钮，并聚焦评审输入框；按 V 打开评审。 [截图](https://github.com/refined-github/refined-github/assets/1402241/f11039c4-c9d1-4adc-9a65-cfe1f2027ec3)
- **`pr-first-commit-title`**：以首个提交作为新 PR 的标题与描述。 [截图](https://user-images.githubusercontent.com/16872793/87246205-ccf42400-c419-11ea-86d5-0e6570d99e6e.gif)
- **`quick-resolve-conflicts`**：将解决冲突下拉菜单改为两个普通按钮。 [截图](https://github.com/user-attachments/assets/a4920731-340d-48ec-96d9-066a1ef0564d)

### 提交记录

- **`patch-diff-links`**：为提交增加 .patch 与 .diff 文件链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257011950-51712338-ffba-4b71-ad8f-9a0f142afb85.png)
- **`more-file-links`**：为 PR 和提交中的文件增加原始内容、blame 与历史链接。 [截图](https://user-images.githubusercontent.com/46634000/145016304-aec5a8b8-4cdb-48e6-936f-b214a3fb4b49.png)
- **`one-click-diff-options`**：比较页面增加隐藏空白变化按钮；PR 与比较页可按 D、W。 [截图](https://github.com/user-attachments/assets/0b92992a-69a4-4de1-ab2a-cb6508870b4a)
- **`extend-diff-expander`**：扩大“展开差异”按钮的点击范围。 [截图](https://user-images.githubusercontent.com/1402241/152118201-f25034c7-6fae-4be0-bb3f-c217647e32b7.gif)
- **`hide-diff-signs`**：隐藏差异中的加减符号，保留颜色区分。 [截图](https://user-images.githubusercontent.com/1402241/54807718-149cec80-4cb9-11e9-869c-e265863211e3.png)
- **`suggest-commit-title-limit`**：建议提交与 PR 标题限制为 72 个字符。 [截图](https://github.com/user-attachments/assets/e0392989-9c60-4f5c-9052-27a3bb51d4e4)
- **`tags-on-commits-list`**：在提交列表中显示相关标签。 [截图](https://user-images.githubusercontent.com/1402241/285106537-3c882cb2-6847-4098-9e51-cf2951dee818.png)
- **`mark-merge-commits-in-list`**：在提交列表中标记合并提交。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/285106996-9bdbc938-69c4-4692-8d47-11e30676de62.png)
- **`deep-reblame`**：在 blame 页面 Alt 点击 Reblame，先展开相关 PR 的提交再追溯。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257035884-732ee7ff-22c5-4049-af7d-f11117d2bbe4.png)
- **`new-or-deleted-file`**：用图标表示 PR 或提交中的新增文件与删除文件。 [截图](https://user-images.githubusercontent.com/1402241/90332474-23262b00-dfb5-11ea-9a03-8fd676ea0fdd.png)
- **`easy-toggle-files`**：点击文件差异的标题栏即可展开或收起差异。 [截图](https://user-images.githubusercontent.com/47531779/99855419-be173e00-2b7e-11eb-9a55-0f6251aeb0ef.gif)
- **`same-branch-author-commits`**：查看某作者全部提交时保留当前分支和路径。 [截图](https://user-images.githubusercontent.com/44045911/148764372-ee443213-e61a-4227-9219-0ee54ed832e8.png)
- **`easy-toggle-commit-messages`**：点击提交区域即可展开或收起提交信息。 [截图](https://user-images.githubusercontent.com/1402241/152121837-ca13bf8a-9b7f-4517-8e8d-b58bb135523b.gif)
- **`link-to-compare-diff`**：在比较页面将文件变更数量链接至差异。 [截图](https://user-images.githubusercontent.com/46634000/157072587-0335357a-18c7-44c4-ae6e-237080fb36b4.png)
- **`conventional-commits`**：在提交信息前显示 Conventional Commits 类型标签。 [截图](https://github.com/user-attachments/assets/980a2d5e-13c2-4b1b-bb80-81dc94723000)

### 标签与发行版

- **`release-assets`**：显示发行版附件下载数，突出适用于当前系统的文件。 [截图](https://user-images.githubusercontent.com/1402241/197958719-1577bc1b-1f4d-44a8-98c2-2645b7b14d31.png)
- **`releases-tab`**：增加发行版标签页及 G、R 快捷键（依赖 extensible-nav）。 [截图](https://cloud.githubusercontent.com/assets/170270/13136797/16d3f0ea-d64f-11e5-8a45-d771c903038f.png)
- **`releases-dropdown`**：在发行版页加入标签下拉搜索。 [截图](https://user-images.githubusercontent.com/1402241/231678527-f0a96112-9c30-4b49-8205-efa472bd880e.png)
- **`create-release-shortcut`**：在发行版页面按 C 创建新发行版。
- **`tag-changes-link`**：为各标签及发行版增加自上次版本以来的差异链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257036739-bebafb94-cb94-4053-9768-ff97306ab862.png)
- **`convert-release-to-draft`**：增加将发行版转换成草稿的按钮。 [截图](https://user-images.githubusercontent.com/46634000/139236979-44533bfd-5c17-457d-bdc1-f9ec395f6a3a.png)
- **`confirm-release`**：发布发行版前显示确认框，避免误操作。 [截图](https://github.com/user-attachments/assets/6cff805d-3825-43c4-ac20-38c76decd858)
- **`link-to-changelog-file`**：在发行版页增加查看更新日志的按钮。 [截图](https://user-images.githubusercontent.com/46634000/139236982-a1bce2a2-f3aa-40a9-bca4-8756bc941210.png)

### 个人主页

- **`user-profile-follower-badge`**：在个人主页显示该用户是否关注你。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/263206287-c8e1b94c-ec80-4394-bbb3-1cf6fb08b807.png)
- **`user-creation-time`**：在个人主页显示用户账户创建时间。 [截图](https://github.com/user-attachments/assets/787dce9d-b0f3-4c7d-8a18-6105c0d38e72)
- **`mark-private-orgs`**：标记个人主页内的私有组织。 [截图](https://github.com/user-attachments/assets/145a7a97-7b8c-4ac4-8288-f72dcb4613ea)
- **`profile-hotkey`**：按 G、M 跳转自己的主页。
- **`show-user-top-repositories`**：增加指向用户最高星标仓库的链接。 [截图](https://user-images.githubusercontent.com/1402241/48474026-43e3ae80-e82c-11e8-93de-159ad4c6f283.png)
- **`hide-user-forks`**：个人主页默认隐藏 Fork 和归档仓库，可重新显示。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/263195425-85cf0951-c6ed-45fe-8cfc-e447e3ed2a25.png)
- **`linkify-user-location`**：将用户悬停卡片及主页的位置转换为链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/262554067-43bea584-cdb4-41c7-b0fa-f487e7ef8807.png)
- **`conversation-links-on-repo-lists`**：在个人主页的仓库列表及全局搜索中增加 Issue、PR 链接。 [截图](https://user-images.githubusercontent.com/16872793/78712349-82c54900-78e6-11ea-8328-3c2d39a78862.png)

### 通知

- **`open-all-notifications`**：通知页增加一键打开全部未读通知的按钮。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/140871606/257085496-17e5c6fa-6bad-443d-96d2-d97e73cd1a5e.png)
- **`unread-anywhere`**：全局页头增加从任意页面打开未读通知的按钮。 [截图](https://github.com/user-attachments/assets/978ac1fe-db98-40f9-9b56-7d289849aa2f)
- **`select-all-notifications-shortcut`**：按 A 选中所有可见通知。
- **`stop-redirecting-in-notification-bar`**：按住 Alt 操作通知栏时避免跳转到通知收件箱。 [截图](https://user-images.githubusercontent.com/202916/80318782-c38cef80-880c-11ea-9226-72c585f42a51.png)
- **`pr-notification-link`**：将 PR 通知指向讨论页，而非可能失效的提交页面。 [截图](https://github.com/refined-github/refined-github/assets/1402241/621f6512-655e-4565-a37b-2b159ea0ffce)
- **`sticky-notifications-actions`**：固定通知操作栏。 [截图](https://github.com/refined-github/refined-github/assets/1402241/5b370430-2319-4c78-88e7-c2c06cd1c30f)
- **`clean-notifications`**：在按仓库分组时压缩通知列表。
- **`notifications-ui`**：精简通知页页头（尤其是移动端）。 [截图](https://github.com/user-attachments/assets/88b96125-83a1-4550-bf2d-ec1bac264783)

### 全站功能

- **`useful-not-found-page`**：404 页面中提供可能相关的页面和替代选择。 [截图](https://user-images.githubusercontent.com/1402241/46402857-7bdada80-c733-11e8-91a1-856573078ff5.png)
- **`selection-in-new-tab`**：使用 J、K 导航时，按 Shift + O 在新标签页打开选中项。
- **`close-out-of-view-modals`**：下拉菜单离开可见区域时自动关闭。 [截图](https://user-images.githubusercontent.com/1402241/37022353-531c676e-2155-11e8-96cc-80d934bb22e0.gif)
- **`parse-backticks`**：在 GitHub 漏掉格式的地方将反引号包裹文本显示为代码。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/262555091-df31aa17-e7a2-4c16-91ca-fb077ba6134a.png)
- **`action-used-by-link`**：查看 Marketplace 中其他项目如何使用当前 Action。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/258552390-7d2cd013-c167-4fe5-9731-33622b8607e9.png)
- **`improve-shortcut-help`**：在快捷键帮助窗口（?）中展示 Refined GitHub 新增快捷键。 [截图](https://user-images.githubusercontent.com/29176678/36999174-9f07d33e-20bf-11e8-83e3-b3a9908a4b5f.png)
- **`clean-footer`**：弱化页脚，减少视觉干扰。
- **`night-not-found`**：为全局 404 页面适配深色模式。
- **`monospace-textareas`**：在提交信息、描述、发行版正文等文本框使用等宽字体。

### 协作礼仪

- **`netiquette`**：为较久前关闭的 Issue、高活跃讨论与草稿 PR 等提供轻量礼仪提示。 [截图](https://github.com/user-attachments/assets/8646d663-7458-4e6d-888a-68d38110fcda)
- **`warn-pr-from-master`**：从默认分支创建 PR 时提供不推荐该做法的提醒。 [截图](https://user-images.githubusercontent.com/1402241/52543516-3ca94e00-2de5-11e9-9f80-ff8f9fe8bdc4.png)
- **`warning-for-disallow-edits`**：取消允许维护者编辑时提示这一做法可能不利于协作。 [截图](https://user-images.githubusercontent.com/1402241/53151888-24101380-35ef-11e9-8d30-d6315ad97325.gif)

### GitHub 界面修复

- **`github-bugs`**：对 GitHub 页面应用多项 CSS 修复。
- **`hide-navigation-hover-highlight`**：移除仓库文件浏览器的悬停高亮。
- **`clean-repo-sidebar`**：减少仓库侧栏里的冗余信息。 [截图](https://user-images.githubusercontent.com/46634000/107955448-18694480-6f9e-11eb-8bc6-80cc90d910bc.png)
- **`linkify-branch-references`**：在快速 PR 页面将分支引用转换为链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/258553554-e1711be0-d5ce-4edc-aaf8-72d659c881bc.png)
- **`actionable-pr-view-file`**：PR 中的“查看文件”链接指向分支而非单次提交，以便编辑或删除文件。 [截图](https://user-images.githubusercontent.com/1402241/69044026-c5b17d80-0a26-11ea-86ae-c95f89d3669a.png)
- **`reload-failed-proxied-images`**：重试因 GitHub 代理限制而下载失败的图片。 [截图](https://user-images.githubusercontent.com/14858959/64068746-21991100-cc45-11e9-844e-827f5ac9b51e.png)
- **`prevent-link-loss`**：建议修复被 GitHub 错误缩短的链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/260087535-a0f19995-5f4a-44e9-87d8-cf742b9bfeed.gif)
- **`prevent-duplicate-pr-submission`**：防止重复点击创建 PR 导致重复提交。 [截图](https://user-images.githubusercontent.com/16872793/89589967-e029c200-d814-11ea-962b-3ff1f6236781.gif)
- **`prevent-comment-loss`**：撰写或编辑评论时在新标签页打开预览链接，防止丢失输入。 [截图](https://user-images.githubusercontent.com/17681399/282616531-2befcabe-5c80-4b9a-bfb5-7b9917847bb5.gif)
- **`fix-no-pr-search`**：搜索未包含 is:pr 时切换到仓库 Issue 列表。 [截图](https://user-images.githubusercontent.com/46634000/286579939-50122f02-dcfd-4510-b9e1-03d9985da2cd.gif)
- **`clean-readme-url`**：去除仓库网址中冗余的 readme-ov-file 参数。 [截图](https://github.com/refined-github/refined-github/assets/1402241/73e96411-3314-4501-a9b6-d006af6fcc47)
- **`click-outside-modal`**：点击弹层外部时关闭检查列表。
- **`linkify-line-numbers`**：补齐 GitHub 漏掉的代码行号链接。 [截图](https://github.com/refined-github/refined-github/assets/1402241/d5b67f4e-35c3-45d8-b72c-937b855168c3)
- **`sidebar-focus-file`**：自动滚动文件树至当前文件。 [截图](https://github.com/user-attachments/assets/25e1e19e-799b-4dab-ae81-59ba17ad1194)
- **`no-modals`**：禁用影响体验而非改善体验的弹窗。 [截图](https://github.com/user-attachments/assets/7b63c7db-ae31-4ee8-8510-3b9db0c11f3e)
- **`same-page-links`**：避免链接不必要地在新标签页打开，尊重用户选择。
- **`linkify-text`**：使 Issue 标题等区域的编号引用及讨论侧栏文本可点击。 [截图](https://github.com/user-attachments/assets/1d31f695-c198-477e-a3ae-cc0687417a90)
- **`new-milestone-button`**：在里程碑页面添加新建里程碑按钮。 [截图](https://github.com/user-attachments/assets/1fceb336-6d32-4733-afe0-9971989b1987)
- **`mark-private-repos`**：使用不同颜色突出列表中的私有仓库。
- **`tab-size`**：GitHub 未遵循用户设置时将代码视图中的制表符缩进调整为四格。
- **`sticky-file-header`**：滚动代码差异时固定文件标题栏。
- **`sticky-csv-header`**：CSV/TSV 预览横向滚动时固定首列。
- **`reactions-popup`**：缩小评论表情回应弹层，改善使用体验。
- **`readable-title-change-events`**：在改名时间线事件中上下排列旧标题和新标题。
- **`cmd-enter`**：修复关闭的 PR 上 Cmd + Enter 提交评论快捷键。 [截图](https://github.com/user-attachments/assets/e972239b-6a28-42a4-9bac-fd71aa5a465f)
- **`new-tab-links`**：支持 Ctrl 点击或中键点击伪链接时在新标签页打开。
- **`extensible-nav`**：允许 Refined GitHub 的其他功能扩展或调整仓库导航栏的核心功能。

### 其他功能与核心组件

- **`conversation-activity-filter`**：在 Issue 与 PR 中筛选活动，只查看评论或未解决的评论。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252116522-053bce84-5c55-477b-8cc2-42a48104fb02.png)
- **`default-branch-button`**：在文件和目录页面增加返回默认分支的链接。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/83146190/252176294-9130783c-51aa-4df9-9c35-9b87c179199a.png)
- **`pr-base-commit`**：显示 PR 分支落后多少提交及其基础提交。 [截图](https://user-images.githubusercontent.com/1402241/234492651-b54bf9ba-c218-4a30-bed4-f85a7f037297.png)
- **`restore-file`**：增加放弃 PR 中某文件所有变更的按钮。 [截图](https://user-images.githubusercontent.com/1402241/236630610-e11a64f6-5e70-4353-89b8-39aae830dd16.gif)
- **`select-notifications`**：按类型与状态选择通知。 [截图](https://user-images.githubusercontent.com/83146190/252175851-e0826d3b-1990-4bff-ba09-71892463818e.gif)
- **`show-whitespace`**：显示空白字符。 [截图](https://user-images.githubusercontent.com/1402241/61187598-f9118380-a6a5-11e9-985a-990a7f798805.png)
- **`status-subscription`**：一键订阅 Issue 或 PR 的开放与关闭事件。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/238186901-cbc98b51-d173-40c6-b21e-5f0bae3d800c.png)
- **`unreleased-commits`**：提示是否在查看最新版本以及是否存在尚未发布的提交。 [截图](https://github-production-user-asset-6210df.s3.amazonaws.com/1402241/267236196-8564c193-a3c7-4248-9735-54749c1990c7.png)

## 参与开发

GitHub 本身已吸收不少 Refined GitHub 的改进，因此部分历史功能已从扩展移除。[历史功能](https://github.com/refined-github/refined-github/pulls?q=is%3Apr+is%3Amerged+-label%3Ameta+in%3Atitle+drop+feature) · [贡献指南](https://github.com/refined-github/refined-github/wiki/Contributing)。原项目对新功能有严格要求。
维持英语原文和简体中文说明对应：现有译文集中在 `source/options/feature-descriptions.zh-CN.json`；UI 文字由 `source/helpers/locale.ts` 的双语函数选择。新增功能若未翻译则回退英文。
感谢原作者及社区贡献者；[赞助维护者](https://github.com/sponsors/fregante)。
MIT 许可证见 [license](license)。
