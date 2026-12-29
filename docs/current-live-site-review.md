# Ethanli.ai 全站复核

初次检查仅产生审查记录；随后用户明确授权修订并发布，修订范围记录如下。

## 用户授权后的修订

本次后续修订已将 ACAESUSA 统一为 Grades 9–12；去除公开的 CTY Java 课程成绩但保留课程/完成情况；精简 SpeakWise 问题与评估说明、OneSource 职责和总结；移除 Zeitgeist 未经实测的性能形容；标注 14 页原幻灯片的 November 13, 2026 版本日期；为 12 个公开页面生成独立 HTML 标题、摘要、canonical 和分享元数据，并在站内导航时同步。

原始 PDF/海报/视频、研究结果、专利申请状态、论文待出版状态、活动时长、荣誉顺序及页面样式保持不变。历史指标保持其原有日期和范围。未获得完成确认的 M408D 继续标注 Registered；未推测客户数、收入、实时计数或 Phase 3 进展。下文为修改前的检查发现。

修订验证：生产构建及空白检查通过；12 页独立 HTML/客户端 metadata、84 组屏幕尺寸、Common App 关键事实、成绩隐藏、幻灯片版本日期、视频时长、SPA 返回首页元数据和五种宽度下的媒体/海报切换检查通过。生成的 CSS 文件仍为 `index-DNKG-3Fg.css`，与修订前一致。生产发布后重复上述线上检查。

## 检查范围与依据

- 实际访问线上首页、7 个项目详情、3 个经历详情、专利页，共 12 页；逐页检查 320、375、390、640、768、1024、1440px，共 84 组布局。
- 读取当前渲染文字，核对角色、时间、年级、参与时长、团队人数、成果和状态；检查站内链接、外部链接响应、已加载图片、页面异常、各页标题和摘要。
- 重新定位 Common App 原件：`C:\Users\Vivian\Downloads\Ethan Li - Student info _ Common App.pdf`，13 页，打印日期为 2026-10-31。Honors 在第 4 页，Activities 在第 5–7 页。它是预览件，不等于已核实的当前正式提交版本。
- 旧审查文档所指的 `Common App _ Common App.pdf` 当前只有 4 页，不能再按旧记录将其视作完整的活动/荣誉预览。不得仅凭旧文档的文件名认定所有信息已同步。
- SpeakWise 后续状态按用户提供的完成报告更新和已公开的会议证明记录核对，不能用十月份的旧预览倒退覆盖已完成的报告状态。

## 明确需要修正

### ACAESUSA 参与年级与较新 Common App 不一致

2026-10-31 预览第 6 页为 **9、10、11、12 年级**，1.5 hr/wk、30 wk/yr。线上为 **Grades 9–11**。

影响：首页 ActivityHub 卡片、Academic & Leadership、ActivityHub 详情的日期及参与说明。应统一为 Grades 9–12，继续单独保留“ActivityHub was built in 2026”，不能把四年的组织参与都写成四年的软件开发。

对应内容来源：`commonAppFacts.ts`、`homepageCopy.ts`、`projectEditorial.json`、`achievementOrder.ts`。历史审查记录也应注明被较新预览覆盖。

## 建议下一轮处理

1. **成绩公开范围**：首页 Education 仍有 `Introduction to Java (Grade A)`，CTY 区域还有 `Grade: A`。此前用户选择先公开活动与荣誉数据；建议保留课程和完成情况，去掉课程成绩。未发现公开 GPA 或 SAT/AP 分数。
2. **减少重复，保留个人行动与证据**：SpeakWise 对转写保留、用户选择、评估边界的解释出现在多组相邻段落；`Questions That Came Out of the Prototype` 下又有 `Questions Raised by the Prototype` 和 `Questions I Had to Think About`。OneSource Cloud 在职责、技术领域、会议参与、总结中重复模型测试、API 成本和 GenAI Week。建议合并重复解释，保留原始数据、具体贡献和一次必要的局限说明。
3. **残留旧语气**：Zeitgeist 的 Building the Backend 仍有 `for high-throughput, low-latency API performance. Docker containerization ensures:`，后面的列表已经是新的学生口吻，衔接不自然，且没有实测性能数据支撑高吞吐/低延迟表述。建议改为朴素的实现说明。
4. **独立页面元数据**：12 页目前使用相同标题 `Ethan Li | Student Researcher & Builder` 和相同描述；未设置页面独立 canonical。详情页分享、搜索结果和浏览器标签不能直接区分项目。建议各页设置对应标题和摘要，不改变页面视觉。
5. **给幻灯片标注原版日期**：新增的 14 页演示资料封面为 2026-11-13。建议在 Presentation Slides 下标注该版本日期，保留原稿，不把原稿包装成十二月份新增实验。论文正式标题中的 via 和原幻灯片标题中的 through 是原始材料措辞差异，不应擅自改写原幻灯片。
6. **更新数据需要证据**：PomeloLabs 的 200+ 文章和 21%→63% 单一 B2B 客户结果、Expressive 的 3,400+ 下载/40+ stars、Zeitgeist 的 1,000+ GSC 点击均可保留为已披露的历史结果。不能据此宣称是今天的实时数值；需要更新时应提供新的日期与后台记录。未推测付费企业数、收入或新增长幅度。
7. **课程进行状态**：M408D 仍写 Registered，注明 September 2026–March 2027。若 Ethan 已实际开始学习，可在本人确认后改为 In progress；不能自动写成完成。

## 本次未发现需纠正的核心事实

- SpeakWise 首页与详情：116.0 小时、1,738 名训练儿童、21.74% WER、69.1% 标记重复/填充词 recall 一致；这些指标不是治疗效果或十二月新增试验。
- IEEE：已完成口头报告、sole-authored/peer-reviewed、Session C2、2026-12-17、Phoenix、SP19221；proceedings / IEEE Xplore forthcoming。没有把论文写成已正式上线，也未发现旧 Paper Accepted / Presentation Scheduled 出现在当前公开文案。
- Phase 3 仍为 Planned；没有声称已完成临床合作、shadowing、临床验证或暑期 pilot。
- 两项专利均为 U.S. provisional applications / Patent Pending、first-named inventor；没有写成已授权专利或推断 sole inventor。
- PomeloLabs.ai 保留商业订阅、business users、个人技术贡献与 CrestPoint Marketing 商业部署的区分；21%→63% 限定为一位 B2B 客户。
- DreamCollege 四人团队/六周/25 小时每周；OneSource 四周/32 小时每周；VLA 五人团队/六周/第三名于 20+ 队；UT Austin 两名研究生导师/一周/32 小时每周，与较新预览相符。
- 活动/荣誉相对顺序与该预览一致，除上文 ACAESUSA 年级外，主要活动承诺数据一致。
- Linguistics、Informatics、Information Science 的方向在首页和项目反思中能对应真实工作；Expressive、机器人和硬件经历保持自身范围，无需再强行加入专业术语。

## 功能结果与检查边界

- 12 页加载正常；84 组尺寸未检出明显横向溢出或文字越界；没有捕获页面 JavaScript 异常，已加载图片无破图；站内链接请求未返回 4xx/5xx。
- 10 个去重后的外部链接本次均返回 HTTP 200，包括产品网站、GitHub 和媒体链接。HTTP 200 只证明可访问，不等于再次验证第三方文章的每个事实、登录后的功能或产品付费流程。
- 四类媒体、三阶段海报和 14 页幻灯片此前的线上切换检查已通过；保留原视频原声和 Version 1 Demo。视频没有进行完整人工试听，原声剪辑依据为时间戳转写和音频信号分析。
- 未实际提交联系表单，避免向站主发送测试信息；因此未验证真实邮件投递。未进行付费、登录后的产品测试，也不是实体手机测试。
- 无法仅从现有材料判断十二月之后是否已有新的客户数、论文 DOI、晋级或临床进展；这些均需本人或新证据确认后更新。
