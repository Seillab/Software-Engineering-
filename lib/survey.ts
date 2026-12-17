export const INSTRUMENT_VERSION = "2026.2";
export const LEGACY_VERSION = "2026.1";
export const skills = [
  ["requirements","Analyze user needs and write clear, testable requirements","分析使用者需求並撰寫明確、可測試的需求"],
  ["design","Design a software system and explain its architecture","設計軟體系統並說明其架構"],
  ["collaboration","Use Git/GitHub to manage code and collaborate","使用 Git/GitHub 管理程式碼並協作"],
  ["implementation","Build and integrate a working software application","開發並整合可運作的軟體應用程式"],
  ["testing","Design tests, identify defects and validate requirements","設計測試、找出缺陷並驗證需求"],
  ["teamwork","Communicate, coordinate tasks and solve problems in a team","溝通、協調任務並在團隊中解決問題"],
] as const;
export const teaching = [
  ["clarity","The instructor explained software engineering concepts clearly.","老師能清楚解釋軟體工程概念。"],
  ["theoryPractice","Examples and practical activities helped me connect theory with practice.","範例與實作活動幫助我連結理論與實務。"],
  ["project","The semester project helped me address a real-world problem.","學期專題幫助我解決真實問題。"],
  ["feedback","Feedback on my work helped me improve.","作業與專題回饋幫助我改進。"],
  ["questions","I felt comfortable asking questions or expressing different opinions.","我願意提出問題或表達不同意見。"],
  ["interaction","Classroom discussions and instructor interaction supported my learning.","課堂討論及與老師的互動有助於我的學習。"],
  ["language","I could follow the language used in the course.","我能理解課程使用的語言。"],
  ["future","I feel prepared to apply software engineering in future projects or work.","我有信心在未來專題或工作中應用軟體工程。"],
  ["organization","Course topics were organized in a logical sequence.","課程主題安排有條理。"],
  ["materials","Course materials supported my independent study and practice.","教材有助於自主學習與練習。"],
  ["pace","The pace of the course was appropriate for my learning.","課程進度符合我的學習需求。"],
  ["assessmentCriteria","The criteria for assessing my assignments and projects were clear.","作業與專題的評量標準清楚。"],
  ["assessmentFairness","Assessment methods fairly reflected the course learning objectives.","評量方式能公平反映課程學習目標。"],
  ["participation","The instructor provided opportunities for active participation.","老師提供學生主動參與的機會。"],
  ["activeEngagement","I actively participated in the course learning activities.","我主動參與本課程的學習活動。"],
  ["support","I could obtain guidance from the instructor when I needed help.","需要協助時，我能獲得老師的指導。"],
  ["feedbackTiming","I received feedback in time to improve subsequent work.","我能及時獲得回饋，以改進後續作業或專題。"],
  ["milestoneReview","Project reviews helped me refine my software before final delivery.","專題階段審查幫助我在最終交付前改善軟體。"],
  ["emiCommunication","I became more comfortable explaining software engineering ideas in English.","我更有信心使用英語說明軟體工程概念。"],
  ["overall","Overall, I am satisfied with my learning experience in this course.","整體而言，我對本課程的學習體驗感到滿意。"],
] as const;
export const teachingGroups = [
  ["Course design, teaching and assessment / 課程設計、教學與評量", ["organization","clarity","materials","pace","assessmentCriteria","assessmentFairness"]],
  ["Classroom engagement and support / 課堂參與與學習支持", ["participation","activeEngagement","questions","interaction","support","feedback","feedbackTiming"]],
  ["Practical learning, innovation and EMI / 實務學習、教學創新與英語授課", ["theoryPractice","project","milestoneReview","language","emiCommunication","future","overall"]],
] as const;
export const improvementPriorities = [
  ["clarity","Clearer explanations and additional examples / 更清楚的說明與更多範例"],
  ["practice","More guided coding, debugging and testing / 更多引導式程式設計、除錯與測試"],
  ["project","More frequent project mentoring and reviews / 更頻繁的專題指導與審查"],
  ["discussion","More interactive discussion and Q&A / 更多互動討論與問答"],
  ["assessment","Clearer assessment criteria and examples / 更明確的評量標準與範例"],
  ["pace","Adjust course pace and workload / 調整課程進度與學習負荷"],
  ["materials","Better organized learning materials / 更有系統的教材"],
  ["emi","More English-language learning support / 更多英語學習支持"],
  ["team","More support for team collaboration / 更多團隊協作支持"],
  ["none","No major changes needed / 暫無重大改善需求"],
] as const;
export const activities = [
  ["lectures","Lectures and examples / 課堂講授與範例"],
  ["liveCoding","Live coding and demonstrations / 即時程式演示"],
  ["git","GitHub and collaborative development / GitHub 與協作開發"],
  ["project","Semester project and milestones / 學期專題與階段審查"],
  ["reviews","Project reviews and instructor feedback / 專題審查與教師回饋"],
  ["discussion","Class discussion and teamwork / 課堂討論與團隊合作"],
] as const;
export const notes = [
  ["impact","What is the most valuable skill or insight you gained? Give a specific example if possible.","你獲得最有價值的技能或心得是什麼？如可，請舉例。"],
  ["improve","What should the instructor change to improve future teaching and interaction?","老師未來應如何改善教學及課堂互動？"],
  ["future","What additional topics, tools or practical experiences would you like in a future course?","未來希望增加哪些主題、工具或實作經驗？"],
] as const;
