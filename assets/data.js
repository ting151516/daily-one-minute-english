/* Daily One-minute English — content data
   B2–C1 edition: life, business, marketing, and leadership.
   One minute a day, one precise structure at a time. */
window.APP_DATA = (() => {
  const categories = {
    life:       { label: '生活', en: 'LIFE',       tone: 'mint' },
    business:   { label: '商務', en: 'WORK',       tone: 'sky' },
    marketing:  { label: '行銷', en: 'MARKETING',  tone: 'lav' },
    leadership: { label: '領導', en: 'LEADERSHIP', tone: 'yellow' }
  };

  const lessons = [
    {
      id: 1, week: 1, cat: 'life',
      theme: '旅行影片，為什麼讓人一看就上癮',
      subtitle: 'Travel & media',
      focus: 'allow sb to V；despite + N；as if 的想像語氣',
      goal: '用三個句子說明你喜歡的內容、它帶來的感受，以及一個反思。',
      sound: '連音：allow me to →「allow-me-tuh」；vicariously 重音在 -VAIR-',
      sentences: [
        { en: "I enjoy watching travel videos because they allow me to experience other cultures vicariously.",
          zh: '我喜歡看旅遊影片，因為它們讓我能夠間接體驗其他文化。',
          tip: 'allow someone to + 原形動詞；vicariously = 透過他人的經驗間接感受。' },
        { en: "Even when I can't travel, a good documentary makes me feel as if I'm actually there.",
          zh: '即使不能旅行，一部好紀錄片也會讓我覺得自己真的身歷其境。',
          tip: 'make sb feel as if + 子句；as if 後面用現在式談想像。' },
        { en: "Despite the convenience, I sometimes worry that I'm replacing real experiences with screen time.",
          zh: '儘管很方便，我有時仍擔心自己正用螢幕時間取代真實體驗。',
          tip: 'despite + 名詞；worry that + 子句；replace A with B。' }
      ],
      chunks: ['…allow me to…', 'It makes me feel as if…', 'Despite…, I sometimes worry that…'],
      task: '60 秒：你最常看什麼內容 → 它讓你間接體驗到什麼 → 一個你意識到的取捨。',
      grammar: ['g1', 'g19']
    },
    {
      id: 2, week: 1, cat: 'life',
      theme: '電影讓我們更懂別人，還是只是感動？',
      subtitle: 'Films & empathy',
      focus: '關係子句；What moves me is…；moved vs moving',
      goal: '用三個句子談一部影響你的作品，區分「被感動」與「真正理解他人」。',
      sound: '重音：exPERience、perSPECtive；empathize 重音在 EM-',
      sentences: [
        { en: "Through movies and novels, we can experience emotions and situations that we may never encounter in real life.",
          zh: '透過電影和小說，我們可以體驗現實生活中可能永遠不會遇到的情緒與情境。',
          tip: 'that 引導關係子句修飾 situations；encounter 比 meet 更正式。' },
        { en: "What moves me most is when a story helps me understand a perspective I had never considered.",
          zh: '最打動我的是，一個故事幫我理解了我從未想過的觀點。',
          tip: 'What moves me most is… 是強調句型；perspective 重音在 -SPEC-。' },
        { en: "Still, feeling moved by a character isn't the same as truly empathizing with someone in front of you.",
          zh: '不過，被角色感動，和真正同理眼前的人，並不是同一件事。',
          tip: 'be moved by = 被感動；empathize with = 同理；A isn’t the same as B。' }
      ],
      chunks: ['What moves me most is…', '…isn’t the same as…', 'It helps me understand…'],
      task: '60 秒：一部影響你的作品 → 哪一幕打動你 → 它和真實同理的差別。',
      grammar: ['g13', 'g19']
    },
    {
      id: 3, week: 1, cat: 'business',
      theme: '會議中不同意，也能說得讓人舒服',
      subtitle: 'Diplomatic disagreement',
      focus: 'I see your point, but…；Would it be fair to say…?；softening',
      goal: '先承認對方觀點，再提出有根據的保留，最後邀請對方一起驗證。',
      sound: '語調：I see your point 下降；but 前停半拍，避免聽起來太衝',
      sentences: [
        { en: "I see your point, but I'm not entirely convinced that the timeline is realistic.",
          zh: '我理解你的觀點，但我不完全確定這個時程真的可行。',
          tip: 'I see your point, but… 是先同意再保留的萬用開場。' },
        { en: "Would it be fair to say we're underestimating the resources this would require?",
          zh: '我們是不是低估了這件事需要的資源？',
          tip: 'Would it be fair to say…? 用問句包裝敏感意見，語氣更柔和。' },
        { en: "Could we test the assumption on a smaller scale before committing to the full rollout?",
          zh: '我們能不能先在較小規模驗證這個假設，再決定全面推行？',
          tip: 'commit to + N／V-ing；rollout 是名詞，指正式推出。' }
      ],
      chunks: ['I see your point, but…', 'Would it be fair to say…?', 'Could we test… before…?'],
      task: '60 秒：先肯定一個觀點 → 提出一個具體保留 → 建議一個低風險驗證。',
      grammar: ['g9', 'g16']
    },
    {
      id: 4, week: 1, cat: 'marketing',
      theme: '品牌定位：不是更好，而是不一樣',
      subtitle: 'Brand positioning',
      focus: 'rather than；What sets us apart is…；far / much + 比較級',
      goal: '用三個句子說明品牌為誰存在、和別人有什麼不同、為什麼值得記住。',
      sound: '重音：po-SI-tioning；differentiate 重音在 -EN-',
      sentences: [
        { en: "Our positioning is built around one idea: making complex tools feel genuinely simple.",
          zh: '我們的定位建立在一個核心想法上：讓複雜的工具真正感覺簡單。',
          tip: 'be built around = 以……為核心；genuinely 修飾形容詞 simple。' },
        { en: "Rather than competing on price, we differentiate through the quality of the onboarding experience.",
          zh: '我們不靠價格競爭，而是透過新手引導體驗的品質做出差異。',
          tip: 'rather than + N／V-ing；differentiate through = 透過……做出差異。' },
        { en: "What sets us apart is that we design for the person who has to use the product every day, not the one who signs the contract.",
          zh: '我們的不同之處在於，我們為每天真正使用產品的人設計，而不是為簽約的人設計。',
          tip: 'What sets us apart is that… 是定位陳述的強力句型。' }
      ],
      chunks: ['Our positioning is built around…', 'Rather than…, we…', 'What sets us apart is…'],
      task: '60 秒：為誰而做 → 不跟誰比什麼 → 我們真正不同的那一點。',
      grammar: ['g7', 'g11']
    },
    {
      id: 5, week: 1, cat: 'business',
      theme: '給回饋，不傷人又能推動改變',
      subtitle: 'Actionable feedback',
      focus: 'I noticed…；It might help to…；觀察 → 影響 → 請求',
      goal: '用「觀察 → 影響 → 請求」給出一個具體、可執行的回饋。',
      sound: '語調：I noticed 平穩；建議句尾下降，避免像責備',
      sentences: [
        { en: "I noticed that the last two updates arrived after the client had already asked for them.",
          zh: '我注意到，最近兩次更新都是在客戶已經詢問之後才送到。',
          tip: 'I noticed that + 子句，描述事實而不貼標籤；過去完成式表示更早發生。' },
        { en: "It might help to flag delays as soon as you sense them, rather than waiting until the deadline.",
          zh: '如果能一察覺延誤就提出，而不是等到截止日，可能會更有幫助。',
          tip: 'It might help to + V 是柔和的建議；as soon as 引導時間子句。' },
        { en: "What support would make it easier for you to raise issues earlier?",
          zh: '什麼樣的支持能讓你更容易提早提出問題？',
          tip: 'What support would make it easier…? 把責任轉向系統與支持。' }
      ],
      chunks: ['I noticed that…', 'It might help to…', 'What support would make it easier…?'],
      task: '60 秒：一個具體觀察 → 對團隊的影響 → 一個支持或請求。',
      grammar: ['g5', 'g8']
    },
    {
      id: 6, week: 1, cat: 'life',
      theme: '好習慣不是靠意志力，而是靠設計',
      subtitle: 'Habits & energy',
      focus: 'be used to + V-ing；the more…, the more…；protect time',
      goal: '用三個句子說明一個想建立的習慣、背後的原因，以及如何降低阻力。',
      sound: '連音：used to →「yoos-tuh」；the more 的 th 輕觸上齒',
      sentences: [
        { en: "I'm trying to get used to protecting the first hour of my day for deep work.",
          zh: '我正試著習慣把一天的第一個小時留給深度工作。',
          tip: 'be / get used to + V-ing = 習慣於；protect time for = 保留時間給……' },
        { en: "The more decisions I leave for later, the more energy I waste on small things.",
          zh: '我越是把決定留到之後，就越把精力浪費在小事上。',
          tip: 'the more…, the more… 表示同步增減；leave for later = 留待之後。' },
        { en: "What actually helps is making the good choice the easiest one, not relying on motivation.",
          zh: '真正有幫助的是讓好選擇成為最省力的選項，而不是依賴動力。',
          tip: 'What actually helps is + V-ing；not relying on… 用於對比。' }
      ],
      chunks: ["I'm trying to get used to…", 'The more…, the more…', 'What actually helps is…'],
      task: '60 秒：一個想建立的習慣 → 它為什麼重要 → 你如何讓它變容易。',
      grammar: ['g17', 'g12']
    },
    {
      id: 7, week: 1, cat: 'life',
      theme: '一週回顧：把忙碌整理成一個故事',
      subtitle: 'Weekly reflection',
      focus: 'have + p.p.；What stood out was…；looking back',
      goal: '用「學到什麼 → 什麼卡住 → 下週調整」完成 60 秒回顧。',
      sound: '語調：三個段落各停半拍；句尾下降，讓重點落地',
      sentences: [
        { en: "Looking back, I've gone through more changes this month than I expected.",
          zh: '回頭看，這個月我經歷的變化比預期多。',
          tip: 'Looking back 是分詞構句；have gone through = 已經經歷。' },
        { en: "What stood out was how much clearer things became once we narrowed the scope.",
          zh: '最明顯的是，一旦我們縮小範圍，事情就清楚多了。',
          tip: 'What stood out was… 引出回顧重點；once = 一旦。' },
        { en: "Next week, I want to spend less time reacting and more time deciding what actually matters.",
          zh: '下週我想少花時間反應，多花時間決定什麼才真正重要。',
          tip: 'spend time V-ing；less… more… 的對比要清楚。' }
      ],
      chunks: ['Looking back,…', 'What stood out was…', 'Next week, I want to spend less time…'],
      task: '60 秒：這週最大的變化 → 最清楚的一個學習 → 下週的一個調整。',
      grammar: ['g10', 'g6']
    },
    {
      id: 8, week: 2, cat: 'business',
      theme: '回客戶信：專業，但不冷冰冰',
      subtitle: 'Client communication',
      focus: 'Thank you for…；I wanted to follow up on…；by + 期限',
      goal: '用三個句子回應客戶、說明進度、給出明確下一步。',
      sound: '連音：follow up on →「follow-up-on」；appreciate 重音在 -PRE-',
      sentences: [
        { en: "Thank you for flagging this so promptly — I understand why it's a priority for your team.",
          zh: '謝謝你這麼快提出這件事，我理解為什麼這對你們團隊是優先事項。',
          tip: 'flag = 指出（問題）；so promptly 放在形容詞後強調即時。' },
        { en: "I've discussed it with our engineering lead, and we can have a fix ready by Wednesday.",
          zh: '我已經和我們的工程主管討論過，我們可以在週三前準備好修正。',
          tip: 'have + p.p. 表示已完成；have a fix ready = 讓修正就緒。' },
        { en: "I'll send a short update on Tuesday so you're not left guessing.",
          zh: '我週二會寄一封簡短更新，讓你不必猜測進度。',
          tip: 'so you’re not left guessing = 讓你不會被蒙在鼓裡；leave sb + V-ing。' }
      ],
      chunks: ['Thank you for flagging…', "I've discussed it with…", "I'll send an update so…"],
      task: '60 秒：感謝對方提出 → 說明你做了什麼 → 承諾一個更新時間。',
      grammar: ['g2', 'g10']
    },
    {
      id: 9, week: 2, cat: 'marketing',
      theme: '數據不是拿來報告，是拿來推動決定',
      subtitle: 'Data storytelling',
      focus: 'fewer vs less；What matters isn’t…, but…；so that',
      goal: '用三個句子把一組數字變成一個清楚的洞察與行動建議。',
      sound: '重音：IN-sight、con-VER-sion；numbers 的 -bers 輕讀',
      sentences: [
        { en: "The data suggests that fewer people are dropping off, but conversion is still flat.",
          zh: '數據顯示，流失的人變少了，但轉換率仍然持平。',
          tip: 'fewer + 可數複數；suggests that + 子句，用於謹慎解讀。' },
        { en: "What matters isn't the traffic itself, but whether the right people stay long enough to act.",
          zh: '重要的不是流量本身，而是對的人是否停留夠久、採取行動。',
          tip: 'What matters isn’t A, but B 是強調對比的句型。' },
        { en: "I'd recommend testing a clearer call to action so that we can tell whether the message or the offer is the problem.",
          zh: '我建議測試更清楚的行動呼籲，這樣我們才能判斷問題出在訊息還是方案。',
          tip: 'so that + 子句表示目的；tell whether = 判斷是否。' }
      ],
      chunks: ['The data suggests that…', 'What matters isn’t…, but…', "I'd recommend… so that…"],
      task: '60 秒：一個數字 → 它真正的意義 → 一個可測試的行動。',
      grammar: ['g6', 'g11']
    },
    {
      id: 10, week: 2, cat: 'business',
      theme: '協商不是讓步，是找到可交換的東西',
      subtitle: 'Negotiation',
      focus: 'If we…, would you be able to…?；trade-off；walk-away point',
      goal: '用三個句子提出條件、說明限制，並保留雙方都能接受的空間。',
      sound: '語調：條件句前半上揚，後半下降；trade-off 連讀',
      sentences: [
        { en: "If we bring the launch forward by a week, would you be able to approve the budget by Friday?",
          zh: '如果我們把上線提前一週，你有辦法在週五前批准預算嗎？',
          tip: 'First conditional 談可實現的條件；bring forward = 提前。' },
        { en: "We're flexible on the timeline, but we can't compromise on the quality checks.",
          zh: '時程上我們有彈性，但品質檢查不能妥協。',
          tip: 'be flexible on… but can’t compromise on… 清楚劃出底線。' },
        { en: "Let's look for a trade-off that works for both sides rather than forcing a yes today.",
          zh: '我們來找一個雙方都能接受的交換，而不是今天硬逼出一個「好」。',
          tip: 'trade-off = 取捨；rather than + V-ing；force a yes 很口語。' }
      ],
      chunks: ['If we…, would you be able to…?', "We're flexible on…, but…", "Let's look for a trade-off."],
      task: '60 秒：一個可讓步的條件 → 一個不能讓的底線 → 一個雙方都能接受的交換。',
      grammar: ['g12', 'g16']
    },
    {
      id: 11, week: 2, cat: 'leadership',
      theme: '好主管少給答案，多問好問題',
      subtitle: 'Coaching questions',
      focus: 'What would… look like?；What’s stopping you…?；suggest that',
      goal: '用三個問題幫對方釐清目標、卡點與下一步，而不是直接下指令。',
      sound: '語調：問句尾端上揚；What would 連音「wha-would」',
      sentences: [
        { en: "What would success look like for you in the next three months?",
          zh: '對你來說，接下來三個月的成功會是什麼樣子？',
          tip: 'What would… look like? 讓對方具體描繪成果。' },
        { en: "What's stopping you from taking the first step this week?",
          zh: '是什麼讓你這週還沒踏出第一步？',
          tip: 'What’s stopping you from + V-ing? 把焦點放在阻力，而非責備。' },
        { en: "I'd suggest that we revisit this next week, once you've had a chance to test it.",
          zh: '我建議我們下週再談一次，等你有機會測試之後。',
          tip: 'suggest that + S + (should) V；once 引導時間子句。' }
      ],
      chunks: ['What would… look like?', "What's stopping you from…?", "I'd suggest that…"],
      task: '60 秒：問一個目標問題 → 問一個阻力問題 → 給一個溫和建議。',
      grammar: ['g8', 'g17']
    },
    {
      id: 12, week: 2, cat: 'leadership',
      theme: '困難對話：把人和問題分開',
      subtitle: 'Difficult conversations',
      focus: 'I want to be direct…；When…, it affects…；What I need is…',
      goal: '用三個句子開啟一場困難對話：意圖、影響、需求。',
      sound: '語調：先放慢、降低音量；direct 的 t 不要吞掉',
      sentences: [
        { en: "I want to be direct with you because I'd rather address this now than let it grow.",
          zh: '我想直接跟你說，因為我寧願現在處理，也不願讓它擴大。',
          tip: 'would rather A than B；address = 處理（問題）。' },
        { en: "When decisions get delayed, it affects the whole team's ability to plan.",
          zh: '當決定被延誤時，會影響整個團隊規劃的能力。',
          tip: 'When + 子句, it affects… 描述行為的影響，不攻擊人格。' },
        { en: "What I need is a clear owner and a date, even if the date has to change later.",
          zh: '我需要的是明確的負責人和日期，即使日期之後還得調整。',
          tip: 'What I need is… 直接說需求；even if 引導讓步子句。' }
      ],
      chunks: ['I want to be direct…', 'When…, it affects…', 'What I need is…'],
      task: '60 秒：說明對話意圖 → 描述具體影響 → 提出一個清楚需求。',
      grammar: ['g18', 'g9']
    },
    {
      id: 13, week: 2, cat: 'marketing',
      theme: '文案不是寫得漂亮，而是讓人行動',
      subtitle: 'Message testing',
      focus: 'comparatives；What we’re really saying is…；A/B test',
      goal: '用三個句子比較兩版訊息、指出差異，並提出測試方式。',
      sound: '重音：MES-sage、CLI-ent；clearer 的 -er 輕讀',
      sentences: [
        { en: "This version is clearer, but it's also more generic than the one we tested last month.",
          zh: '這個版本比較清楚，但也比我們上個月測試的版本更籠統。',
          tip: '比較級 + than；generic = 籠統、缺乏特色。' },
        { en: "What we're really saying is that speed matters more to this audience than price.",
          zh: '我們真正想說的是，對這群受眾而言，速度比價格更重要。',
          tip: 'What we’re really saying is that… 用於收斂訊息核心。' },
        { en: "Let's run both versions with the same audience and see which one earns more clicks.",
          zh: '我們用同一群受眾跑兩個版本，看哪一個帶來更多點擊。',
          tip: 'run a test；earn clicks 比 get clicks 更有「贏得」的意味。' }
      ],
      chunks: ['This version is clearer, but…', "What we're really saying is…", "Let's run both versions…"],
      task: '60 秒：A 版的優點 → B 版真正的差異 → 一個公平的測試方式。',
      grammar: ['g11', 'g5']
    },
    {
      id: 14, week: 2, cat: 'leadership',
      theme: '一分鐘願景：讓人知道為什麼要跟你走',
      subtitle: 'Vision pitch',
      focus: 'Not only… but also…；look forward to；問題 → 未來 → 邀請',
      goal: '用 60 秒說出問題、你想創造的未來，以及一個清楚的邀請。',
      sound: '三個段落各停半拍；最後一句放慢、下降，留下行動邀請',
      sentences: [
        { en: "Not only are we solving a workflow problem, but we're also giving teams back hours they can spend on better work.",
          zh: '我們不只是在解決工作流程問題，也在把時間還給團隊，讓他們能做更好的工作。',
          tip: 'Not only 放句首要倒裝：Not only are we…；give back = 歸還。' },
        { en: "I'm looking forward to the day when this feels so natural that nobody calls it a new tool anymore.",
          zh: '我期待有一天，這件事自然到沒有人再稱它為「新工具」。',
          tip: 'look forward to + V-ing；so… that… 表示結果。' },
        { en: "If that future sounds worth building, I'd love to show you what the first version looks like.",
          zh: '如果那個未來值得打造，我很想讓你看看第一個版本長什麼樣子。',
          tip: 'If that sounds worth building… 是溫柔的行動邀請。' }
      ],
      chunks: ['Not only…, but we also…', "I'm looking forward to…", "If that sounds worth building, I'd love to…"],
      task: '60 秒：問題 → 你想創造的未來 → 一個具體邀請。目標：錄音分數 85 以上。',
      grammar: ['g18', 'g3']
    }
  ];

  const grammarCats = [
    { id: 'all',       label: '全部' },
    { id: 'verb',      label: '動詞用法' },
    { id: 'tense',     label: '時態' },
    { id: 'agreement', label: '主謂一致' },
    { id: 'prep',      label: '介系詞' },
    { id: 'word',      label: '詞義與搭配' },
    { id: 'biz',       label: '商務表達' },
    { id: 'lead',      label: '領導表達' },
    { id: 'noun',      label: '可數與不可數' },
    { id: 'comp',      label: '比較級' }
  ];

  const grammar = [
    {
      id: 'g1', cat: 'prep', tag: 'despite / although',
      wrong: 'Despite of the tight deadline, we shipped the feature on time.',
      right: 'Despite the tight deadline, we shipped the feature on time.',
      why: 'despite 直接接名詞或 V-ing，不加 of；although 才接完整子句。會寫 despite of，通常是把它和 in spite of 混在一起了。',
      tip: 'despite + N／V-ing；although + S + V；in spite of + N。',
      examples: [
        { en: 'Despite the rain, the outdoor event went ahead.', zh: '儘管下雨，戶外活動仍照常舉行。' },
        { en: 'Although it rained, the outdoor event went ahead.', zh: '雖然下雨，戶外活動仍照常舉行。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['Despite of the delay, we met the deadline.', 'Despite the delay, we met the deadline.', 'Despite the delay was long, we met the deadline.'],
        answer: 1,
        why: 'despite 後面直接接名詞 the delay，不需要 of，也不能接子句。'
      }
    },
    {
      id: 'g2', cat: 'prep', tag: 'discuss 不加 about',
      wrong: 'We discussed about the new pricing model for an hour.',
      right: 'We discussed the new pricing model for an hour.',
      why: 'discuss 是及物動詞，直接接受詞。要保留 about，得改用 talk about 或 have a discussion about。',
      tip: 'discuss + 事情；talk about + 事情；have a discussion about + 事情。',
      examples: [
        { en: "Let's discuss the roadmap before Friday.", zh: '我們週五前討論一下路線圖。' },
        { en: 'We had a long discussion about the roadmap.', zh: '我們針對路線圖討論了很久。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['We discussed about the budget.', 'We discussed the budget.', 'We discussed on the budget.'],
        answer: 1,
        why: 'discuss 直接接受詞，不加 about 或 on。'
      }
    },
    {
      id: 'g3', cat: 'verb', tag: 'look forward to + V-ing',
      wrong: 'I look forward to meet you at the workshop.',
      right: 'I look forward to meeting you at the workshop.',
      why: 'look forward to 的 to 是介系詞，後面接名詞或 V-ing，不是原形動詞。類似結構還有 be used to、object to。',
      tip: 'to 當介系詞時，後面用 V-ing：look forward to seeing you。',
      examples: [
        { en: "She's looking forward to starting the new role.", zh: '她很期待開始新職位。' },
        { en: 'We look forward to your feedback.', zh: '我們期待你的回饋。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['I look forward to meet you.', 'I look forward to meeting you.', 'I look forward to met you.'],
        answer: 1,
        why: 'to 是介系詞，後面接 V-ing meeting。'
      }
    },
    {
      id: 'g4', cat: 'word', tag: 'the reason is that',
      wrong: 'The reason is because we underestimated the demand.',
      right: 'The reason is that we underestimated the demand.',
      why: 'the reason is because 會讓因果重複一次。正式寫作與商務書寫建議用 the reason is that；口語的 because 雖常見，但測驗以 that 為準。',
      tip: 'The reason is that…；That’s why…；Because…（單獨使用）。',
      examples: [
        { en: 'The reason is that the data was incomplete.', zh: '原因是資料不完整。' },
        { en: 'That’s why we changed the plan.', zh: '這就是我們改變計畫的原因。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['The reason is because we were late.', 'The reason is that we were late.', 'The reason because we were late.'],
        answer: 1,
        why: 'the reason is 後面接 that 子句，避免 because 造成重複因果。'
      }
    },
    {
      id: 'g5', cat: 'noun', tag: 'advice 不可數',
      wrong: 'My mentor gave me some useful advices.',
      right: 'My mentor gave me some useful advice.',
      why: 'advice、information、feedback、news 都是不可數名詞，不加 -s，也不加 a / an。要計數時說 a piece of advice、two pieces of feedback。',
      tip: '不可數：advice / information / feedback / equipment / news。',
      examples: [
        { en: 'She shared some practical advice.', zh: '她分享了一些實用建議。' },
        { en: 'We received a lot of useful feedback.', zh: '我們收到很多有用的回饋。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['She gave me two advices.', 'She gave me some advice.', 'She gave me an advice.'],
        answer: 1,
        why: 'advice 不可數，不能加 -s 或 an；用 some advice 或 a piece of advice。'
      }
    },
    {
      id: 'g6', cat: 'comp', tag: 'fewer vs less',
      wrong: 'There are less qualified candidates than we expected.',
      right: 'There are fewer qualified candidates than we expected.',
      why: '可數複數名詞用 fewer（fewer candidates、fewer people）；不可數名詞用 less（less time、less traffic）。',
      tip: '數得出來 → fewer；數不出來 → less。',
      examples: [
        { en: 'We have fewer resources but more time.', zh: '我們的資源更少，但時間更多。' },
        { en: 'There is less urgency now.', zh: '現在沒那麼急迫了。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['There are less people here.', 'There are fewer people here.', 'There are fewer traffic here.'],
        answer: 1,
        why: 'people 是可數複數，用 fewer；traffic 不可數，用 less traffic。'
      }
    },
    {
      id: 'g7', cat: 'verb', tag: 'comprise 不加 of',
      wrong: 'The leadership team comprises of five directors.',
      right: 'The leadership team comprises five directors.',
      why: 'comprise 本身是「包含、由……組成」，直接接受詞，不加 of。被動形式用 be composed of 或 consist of。',
      tip: 'A comprises B；A is composed of B；A consists of B。',
      examples: [
        { en: 'The program comprises three modules.', zh: '這個課程由三個模組組成。' },
        { en: 'The committee is composed of eight members.', zh: '委員會由八位成員組成。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['The team comprises of five people.', 'The team comprises five people.', 'The team is comprise five people.'],
        answer: 1,
        why: 'comprise 直接接受詞，不加 of；要加 of 請改用 is composed of。'
      }
    },
    {
      id: 'g8', cat: 'lead', tag: 'suggest 的句型',
      wrong: 'Could you suggest me a more effective approach?',
      right: 'Could you suggest a more effective approach to me?',
      why: 'suggest 不能接「人 + 事」的雙受詞。句型是 suggest something to someone，或 suggest that + S + (should) V。',
      tip: 'suggest sth to sb；suggest that he take action（subjunctive）。',
      examples: [
        { en: 'She suggested a different angle to the team.', zh: '她向團隊建議了另一個角度。' },
        { en: 'I suggest that we revisit the budget.', zh: '我建議我們重新檢視預算。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['Could you suggest me a better title?', 'Could you suggest a better title to me?', 'Could you suggest me to a better title?'],
        answer: 1,
        why: 'suggest 不接雙受詞，要說 suggest something to someone。'
      }
    },
    {
      id: 'g9', cat: 'biz', tag: 'explain sth to sb',
      wrong: 'Could you explain me the rationale behind this decision?',
      right: 'Could you explain the rationale behind this decision to me?',
      why: 'explain、describe、suggest 都不能接「人 + 事」的雙受詞；要用 explain something to someone。',
      tip: 'explain the thing to the person，順序不能顛倒。',
      examples: [
        { en: 'He explained the process to the new hires.', zh: '他向新進同仁解釋了流程。' },
        { en: 'Can you describe the layout to me?', zh: '可以跟我描述一下版面嗎？' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['Could you explain me the process?', 'Could you explain the process to me?', 'Could you explain me to the process?'],
        answer: 1,
        why: 'explain 的句型是 explain something to someone。'
      }
    },
    {
      id: 'g10', cat: 'tense', tag: 'have + 過去分詞',
      wrong: 'I have went through the proposal twice.',
      right: 'I have gone through the proposal twice.',
      why: '現在完成式是 have / has + 過去分詞。go 的三態是 go–went–gone；have 後面要用 gone，不是 went。',
      tip: 'have / has + p.p.：been、gone、seen、done、written。',
      examples: [
        { en: 'We have gone through the feedback carefully.', zh: '我們已仔細看過回饋。' },
        { en: 'She has sent the revised draft.', zh: '她已寄出修改後的草稿。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['I have went through the report.', 'I have gone through the report.', 'I have go through the report.'],
        answer: 1,
        why: 'have 後面要接過去分詞 gone。'
      }
    },
    {
      id: 'g11', cat: 'comp', tag: '雙重比較級',
      wrong: 'This version is more clearer than the previous one.',
      right: 'This version is clearer than the previous one.',
      why: '比較級只能標記一次。clearer 已經是比較級，前面不能再加 more；best 前面也不加 most。',
      tip: 'clearer / simpler / stronger；要加強語氣用 much clearer。',
      examples: [
        { en: 'The new layout is simpler and easier to scan.', zh: '新版面更簡單，也更容易掃讀。' },
        { en: 'This headline is much stronger.', zh: '這個標題有力多了。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['This version is more clearer.', 'This version is clearer.', 'This version is most clearer.'],
        answer: 1,
        why: 'clearer 本身已是比較級，不能再加 more 或 most。'
      }
    },
    {
      id: 'g12', cat: 'tense', tag: '時間子句不未來式',
      wrong: 'I will send you the summary when I will finish the call.',
      right: 'I will send you the summary when I finish the call.',
      why: '時間或條件副詞子句（when、if、after、before、as soon as、once）談未來時，用現在式代替未來式；主要子句才用 will。',
      tip: 'when / if / once 後面不要放 will。',
      examples: [
        { en: "We'll decide once the numbers come in.", zh: '數字出來後我們就決定。' },
        { en: "If the client approves, we'll launch on Monday.", zh: '如果客戶批准，我們週一上線。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['I will call you when I will arrive.', 'I will call you when I arrive.', 'I will call you when I am arrive.'],
        answer: 1,
        why: 'when 子句談未來用現在式 arrive。'
      }
    },
    {
      id: 'g13', cat: 'word', tag: 'moved vs moving',
      wrong: 'I am boring with the current approval process.',
      right: 'I am bored with the current approval process.',
      why: '-ed 形容「人感受到的情緒」，-ing 形容「事物帶來的感覺」。自己覺得無聊是 bored；流程令人無聊是 boring。',
      tip: '人 + -ed；事 + -ing：I’m bored / the process is boring。',
      examples: [
        { en: 'The workshop was boring, so everyone felt bored.', zh: '工作坊很無聊，所以大家都覺得無聊。' },
        { en: "I'm interested in the strategy; it sounds interesting.", zh: '我對這個策略有興趣；聽起來很有趣。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['I am boring with this process.', 'I am bored with this process.', 'I am bore with this process.'],
        answer: 1,
        why: '人覺得無聊用 bored；boring 用來形容令人無聊的事物。'
      }
    },
    {
      id: 'g14', cat: 'agreement', tag: 'one of + 複數',
      wrong: 'One of my colleague is leading the rebrand.',
      right: 'One of my colleagues is leading the rebrand.',
      why: 'one of 後面接複數名詞（一群之中的一個），但主要動詞要配合主詞 one，用單數。',
      tip: 'one of + 複數名詞 + 單數動詞。',
      examples: [
        { en: 'One of the proposals stands out.', zh: '其中一個提案特別突出。' },
        { en: 'One of our clients has asked for a delay.', zh: '我們其中一位客戶要求延期。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['One of my friend lives in Tokyo.', 'One of my friends lives in Tokyo.', 'One of my friends live in Tokyo.'],
        answer: 1,
        why: 'one of 後面用複數 friends；動詞配合 one，用 lives。'
      }
    },
    {
      id: 'g15', cat: 'word', tag: 'hear vs listen',
      wrong: "Sorry, I can't listen you well on this call.",
      right: "Sorry, I can't hear you well on this call.",
      why: 'hear 是「聽見」，直接接受詞；listen 是「專心聽」，要加 to 才接對象。訊號不好時說 I can’t hear you。',
      tip: 'hear + 人／聲音；listen to + 人／聲音。',
      examples: [
        { en: "I can't hear the audio.", zh: '我聽不到音訊。' },
        { en: 'I listen to podcasts on my commute.', zh: '我通勤時聽 podcast。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ["Sorry, I can't listen you.", "Sorry, I can't hear you.", "Sorry, I can't hear to you."],
        answer: 1,
        why: 'hear 直接接受詞；listen 才需要 to。'
      }
    },
    {
      id: 'g16', cat: 'biz', tag: 'in my opinion',
      wrong: 'According to my opinion, we should delay the launch.',
      right: 'In my opinion, we should delay the launch.',
      why: 'according to 後面接資訊來源（according to the report / the data），不是自己的意見。表達自己的看法用 in my opinion 或 I think。',
      tip: 'in my opinion / I think；according to + 報告、數據、某人。',
      examples: [
        { en: 'According to the latest data, retention is improving.', zh: '根據最新數據，留存率正在改善。' },
        { en: 'In my opinion, the timing is risky.', zh: '我認為時機有風險。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['According to my opinion, we should wait.', 'In my opinion, we should wait.', 'According to me, we should wait.'],
        answer: 1,
        why: '表達自己的意見用 in my opinion。'
      }
    },
    {
      id: 'g17', cat: 'verb', tag: 'be used to + V-ing',
      wrong: 'We are used to work under tight deadlines.',
      right: 'We are used to working under tight deadlines.',
      why: 'be used to 表示「習慣於」，to 是介系詞，後面接名詞或 V-ing。used to + 原形動詞則是「以前常……」，兩者意思不同。',
      tip: 'be used to + V-ing（習慣）；used to + V（以前）。',
      examples: [
        { en: 'She is used to leading cross-functional teams.', zh: '她習慣帶領跨部門團隊。' },
        { en: 'We used to meet in person every week.', zh: '我們以前每週都實體見面。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['We are used to work late.', 'We are used to working late.', 'We are used to worked late.'],
        answer: 1,
        why: 'be used to 的 to 是介系詞，後面接 V-ing working。'
      }
    },
    {
      id: 'g18', cat: 'lead', tag: 'Not only 倒裝',
      wrong: 'Not only the campaign increased reach, but it also improved conversion.',
      right: 'Not only did the campaign increase reach, but it also improved conversion.',
      why: 'Not only 放在句首時，主要子句要倒裝：助動詞 + 主詞 + 原形動詞。這是 C1 寫作與簡報很常見的強調句型。',
      tip: 'Not only did + S + V, but S + also + V。',
      examples: [
        { en: 'Not only did she hit the target, but she also raised the bar.', zh: '她不僅達標，還把標準提高了。' },
        { en: 'Rarely do we see such a sharp turnaround.', zh: '我們很少看到這麼劇烈的轉變。' }
      ],
      quiz: {
        q: '哪一句正確？',
        options: ['Not only the team delivered on time, but it also came in under budget.', 'Not only did the team deliver on time, but it also came in under budget.', 'Not only the team did deliver on time, but it also came in under budget.'],
        answer: 1,
        why: 'Not only 放句首，主要子句用倒裝 did the team deliver。'
      }
    },
    {
      id: 'g19', cat: 'word', tag: 'vicariously vs empathetically',
      wrong: "Watching a documentary lets me empathize with the climbers' experience without leaving my sofa.",
      right: "Watching a documentary lets me experience the climbers' journey vicariously without leaving my sofa.",
      why: 'vicariously 是「透過他人的經驗間接感受」，重點在間接體驗；empathetically 是「以同理心理解並回應他人的感受」，重點在互動與回應。看影片是被動接收，不是與對方互動。',
      tip: 'vicariously = 間接體驗；empathetically = 同理並回應。',
      examples: [
        { en: 'Observing how experienced leaders navigate difficult situations allows less experienced managers to learn vicariously.', zh: '觀察資深領導者如何應對困難情境，能讓經驗較少的主管透過間接學習累積經驗。' },
        { en: "She lived vicariously through her students' successes.", zh: '她透過學生的成功間接獲得成就感。' },
        { en: 'He listened empathetically and resisted the urge to give advice.', zh: '他同理地聆聽，忍住不立刻給建議。' }
      ],
      quiz: {
        q: '哪一個字最適合放進句子？I travelled around Europe ___ through my friend’s photos.',
        options: ['empathetically', 'vicariously', 'reluctantly'],
        answer: 1,
        why: '透過朋友的照片間接旅行，是 vicariously；empathetically 強調理解並回應他人感受。'
      }
    }
  ];

  const stages = [
    {
      id: 'p0', p: 'P0', tone: 'pink',
      title: '生活：把感受說精準',
      jp: 'くらしのことば',
      why: 'B1 到 B2 的關鍵，不是背更多單字，而是把原因、比較與感受說準。這 4 天從旅行、影劇、習慣到回顧，練「一句話一個重點」。',
      outcome: '能用 3 句話說明喜歡什麼、為什麼，以及一個具體的取捨。',
      days: [1, 2, 6, 7],
      grammar: ['g1', 'g13', 'g17', 'g10']
    },
    {
      id: 'p1w', p: 'P1', tone: 'sky',
      title: '商務：把話說清楚',
      jp: 'しごとの英語',
      why: '會議、回饋、email 與協商，句型重複率很高。先學「鋪陳 → 具體 → 下一步」三個骨架，就能在壓力下仍然清楚。',
      outcome: '能溫和反對、給可執行回饋、回客戶信，並談出一個交換條件。',
      days: [3, 5, 8, 10],
      grammar: ['g9', 'g16', 'g5', 'g2']
    },
    {
      id: 'p1m', p: 'P1', tone: 'lav',
      title: '行銷：把價值說明白',
      jp: 'つたえる英語',
      why: '行銷英文的重點是定位、證據與測試。學會用比較級、讓步與數據語言，提案就不會只剩「我覺得不錯」。',
      outcome: '能說明定位、把數據變成洞察、比較兩版訊息並提出測試。',
      days: [4, 9, 13],
      grammar: ['g7', 'g6', 'g11']
    },
    {
      id: 'p2', p: 'P2', tone: 'yellow',
      title: '領導：把對話帶向行動',
      jp: 'リーダーの英語',
      why: '領導不是給答案，而是問對問題、處理張力、說清楚方向。最後 3 天把教練提問、困難對話與願景簡報串起來。',
      outcome: '能用提問帶出下一步、開啟困難對話，並完成 60 秒願景簡報。',
      days: [11, 12, 14],
      grammar: ['g8', 'g18', 'g3']
    }
  ];

  const pronTips = [
    { icon: '🔗', title: '連音', text: '子音接母音就連起來：allow me to →「allow-me-tuh」。進階句子先求節奏，再求每個字清楚。' },
    { icon: '👊', title: '重音', text: '一句話只放 1–2 個重音。內容詞重、功能詞輕；重音放錯，比發音不準更影響理解。' },
    { icon: '🎵', title: '語調', text: '陳述句尾下降，確認句尾上揚。B2 之後，語調決定你是「有把握」還是「只是在背句子」。' }
  ];

  return { categories, lessons, grammar, grammarCats, stages, pronTips };
})();
