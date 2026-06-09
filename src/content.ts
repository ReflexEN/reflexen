import type { Context, Example, Phrase } from "./types";

/*
  All learning content lives here so it can be edited/expanded without touching
  any component. Each Phrase has EXACTLY 5 Examples. Some examples include an
  optional `linking` connected-speech tip.

  To add content: append a Phrase to a context's `phrases`, or add a Context to
  the exported `contexts` array. IDs must stay unique.
*/

const debates: Context = {
  id: "debates",
  title: "Debates & Disagreements",
  titleVi: "Tranh luận & Phản biện",
  phrases: [
    {
      id: "debates-1",
      phrase: "I see where you're coming from, but…",
      coreConcept:
        "You show you understand their view first, then give a different opinion. It softens the pushback.",
      vietContext:
        "Khi bạn muốn phản bác nhưng vẫn tỏ ra đã hiểu và tôn trọng quan điểm đối phương trước.",
      examples: [
        {
          id: "debates-1-1",
          lines: [
            "A: We should cut the marketing budget this quarter.",
            "B: I see where you're coming from, but that's exactly when we need visibility.",
          ],
          linking: "where-you → /ˈwɛərjə/",
        },
        {
          id: "debates-1-2",
          lines: [
            "A: Let's just go with the cheapest supplier.",
            "B: I see where you're coming from, but quality issues could cost us more later.",
          ],
        },
        {
          id: "debates-1-3",
          lines: [
            "A: We don't need a second review round.",
            "B: I see where you're coming from, but one more pass could catch big errors.",
          ],
        },
        {
          id: "debates-1-4",
          lines: [
            "A: Remote work is hurting our culture.",
            "B: I see where you're coming from, but the flexibility keeps our best people.",
          ],
        },
        {
          id: "debates-1-5",
          lines: [
            "A: We should launch in every market at once.",
            "B: I see where you're coming from, but a phased rollout lowers the risk.",
          ],
        },
      ],
    },
    {
      id: "debates-2",
      phrase: "That's a fair point, but… / Fair enough, but…",
      coreConcept:
        "You admit their idea has real value, then add your own angle. Stays friendly, not combative.",
      vietContext:
        "Khi đối phương nói điều hợp lý nhưng bạn vẫn muốn rẽ sang một hướng khác.",
      examples: [
        {
          id: "debates-2-1",
          lines: [
            "A: This feature will delay the launch by two weeks.",
            "B: That's a fair point, but shipping it broken would cost us more.",
          ],
        },
        {
          id: "debates-2-2",
          lines: [
            "A: The new hire needs more time to ramp up.",
            "B: Fair enough, but we can't pause the project for a month.",
          ],
          linking: "Fair-enough → /ˌfɛərɪˈnʌf/",
        },
        {
          id: "debates-2-3",
          lines: [
            "A: Customers keep asking for a mobile app.",
            "B: That's a fair point, but our traffic is still mostly desktop.",
          ],
        },
        {
          id: "debates-2-4",
          lines: [
            "A: We should reward the top performers with bonuses.",
            "B: Fair enough, but the whole team carried this quarter.",
          ],
        },
        {
          id: "debates-2-5",
          lines: [
            "A: Outsourcing support would save us money.",
            "B: That's a fair point, but response quality usually drops.",
          ],
        },
      ],
    },
    {
      id: "debates-3",
      phrase: "I'm not entirely sold on that.",
      coreConcept:
        "A soft 'no'. You are not convinced yet, without saying 'you're wrong'.",
      vietContext:
        "Khi bạn chưa bị thuyết phục và muốn nói nhẹ nhàng thay vì phủ nhận thẳng.",
      examples: [
        {
          id: "debates-3-1",
          lines: [
            "A: Let's rebrand the whole product line next year.",
            "B: I'm not entirely sold on that — the current name has real equity.",
          ],
        },
        {
          id: "debates-3-2",
          lines: [
            "A: We can hit the target if everyone works weekends.",
            "B: I'm not entirely sold on that. Burnout will slow us down.",
          ],
        },
        {
          id: "debates-3-3",
          lines: [
            "A: This vendor's demo looked impressive.",
            "B: I'm not entirely sold on that until we see their references.",
          ],
        },
        {
          id: "debates-3-4",
          lines: [
            "A: Discounting will win us the deal.",
            "B: I'm not entirely sold on that — it might just shrink our margin.",
          ],
        },
        {
          id: "debates-3-5",
          lines: [
            "A: The market's ready for a premium tier.",
            "B: I'm not entirely sold on that yet. Let's test it first.",
          ],
        },
      ],
    },
    {
      id: "debates-4",
      phrase: "I'd push back on that a little.",
      coreConcept:
        "A professional, controlled way to challenge an idea head-on.",
      vietContext:
        "Khi bạn muốn chủ động phản biện một ý kiến mà vẫn giữ thái độ điềm tĩnh, chuyên nghiệp.",
      examples: [
        {
          id: "debates-4-1",
          lines: [
            "A: Engineering is the bottleneck here.",
            "B: I'd push back on that a little — the specs kept changing.",
          ],
          linking: "push-back → /ˈpʊʃbæk/",
        },
        {
          id: "debates-4-2",
          lines: [
            "A: We should blame the agency for the miss.",
            "B: I'd push back on that a little. The brief was unclear from our side.",
          ],
        },
        {
          id: "debates-4-3",
          lines: [
            "A: Nobody reads long reports anyway.",
            "B: I'd push back on that a little — the board actually does.",
          ],
        },
        {
          id: "debates-4-4",
          lines: [
            "A: This pricing is final.",
            "B: I'd push back on that a little. Enterprise clients expect flexibility.",
          ],
        },
        {
          id: "debates-4-5",
          lines: [
            "A: We don't have time for user testing.",
            "B: I'd push back on that a little — skipping it is what cost us last time.",
          ],
        },
      ],
    },
    {
      id: "debates-5",
      phrase: "With all due respect…",
      coreConcept:
        "A warning flag that a strong but polite disagreement is coming. Use sparingly.",
      vietContext:
        "Khi bạn sắp phản đối mạnh một người (thường là cấp trên/đối tác) và muốn rào trước cho lịch sự.",
      examples: [
        {
          id: "debates-5-1",
          lines: [
            "A: I think marketing dropped the ball here.",
            "B: With all due respect, the leads were there — sales didn't follow up.",
          ],
        },
        {
          id: "debates-5-2",
          lines: [
            "A: We've always done it this way.",
            "B: With all due respect, the market has completely changed since then.",
          ],
        },
        {
          id: "debates-5-3",
          lines: [
            "A: My decision on this is final.",
            "B: With all due respect, I think we're missing a major risk.",
          ],
        },
        {
          id: "debates-5-4",
          lines: [
            "A: The numbers speak for themselves.",
            "B: With all due respect, the numbers don't show churn yet.",
          ],
        },
        {
          id: "debates-5-5",
          lines: [
            "A: You don't have the full picture.",
            "B: With all due respect, I've reviewed every contract personally.",
          ],
        },
      ],
    },
    {
      id: "debates-6",
      phrase: "Let's agree to disagree.",
      coreConcept:
        "You accept neither side will change their mind, and move on without friction.",
      vietContext:
        "Khi tranh luận không đi đến đâu và bạn muốn khép lại trong hòa khí.",
      examples: [
        {
          id: "debates-6-1",
          lines: [
            "A: I still think we launched too early.",
            "B: And I think we'd have lost the window. Let's agree to disagree.",
          ],
        },
        {
          id: "debates-6-2",
          lines: [
            "A: Remote-first is the only way forward.",
            "B: I lean hybrid, honestly. Let's agree to disagree and move on.",
          ],
        },
        {
          id: "debates-6-3",
          lines: [
            "A: The rebrand was a mistake.",
            "B: I'd say it paid off. Let's agree to disagree for now.",
          ],
        },
        {
          id: "debates-6-4",
          lines: [
            "A: We should've gone with the other vendor.",
            "B: Maybe, but it's done. Let's agree to disagree.",
          ],
        },
        {
          id: "debates-6-5",
          lines: [
            "A: I don't think the bonus structure is fair.",
            "B: I see it differently. Let's agree to disagree and revisit next year.",
          ],
        },
      ],
    },
    {
      id: "debates-7",
      phrase: "I hear you, but…",
      coreConcept:
        "A quick way to show you listened before giving your own view. Very conversational.",
      vietContext:
        "Khi bạn muốn ghi nhận lời người kia trong tích tắc rồi nói ngay ý mình.",
      examples: [
        {
          id: "debates-7-1",
          lines: [
            "A: We really need that deadline pushed.",
            "B: I hear you, but the client already announced the date.",
          ],
          linking: "hear-you → /ˈhɪərjə/",
        },
        {
          id: "debates-7-2",
          lines: [
            "A: The team is stretched too thin.",
            "B: I hear you, but we can't add headcount this quarter.",
          ],
        },
        {
          id: "debates-7-3",
          lines: [
            "A: This design feels too safe.",
            "B: I hear you, but safe converts better right now.",
          ],
        },
        {
          id: "debates-7-4",
          lines: [
            "A: We should pause all new features.",
            "B: I hear you, but our roadmap is what closed this deal.",
          ],
        },
        {
          id: "debates-7-5",
          lines: [
            "A: Let's wait until the economy settles.",
            "B: I hear you, but our competitors aren't waiting.",
          ],
        },
      ],
    },
    {
      id: "debates-8",
      phrase: "Where I'd differ is…",
      coreConcept:
        "You agree with most of it, then name the exact point of disagreement. Precise, not emotional.",
      vietContext:
        "Khi bạn đồng ý phần lớn nhưng muốn chỉ rõ điểm khác biệt cụ thể.",
      examples: [
        {
          id: "debates-8-1",
          lines: [
            "A: So we're aligned on cutting costs across the board.",
            "B: Mostly — where I'd differ is on the R&D budget.",
          ],
        },
        {
          id: "debates-8-2",
          lines: [
            "A: The plan looks solid to me.",
            "B: Agreed on the strategy. Where I'd differ is the timeline.",
          ],
        },
        {
          id: "debates-8-3",
          lines: [
            "A: We both want faster growth, right?",
            "B: Definitely. Where I'd differ is how much we spend to get it.",
          ],
        },
        {
          id: "debates-8-4",
          lines: [
            "A: I think we should target enterprise clients.",
            "B: I'm with you there. Where I'd differ is ignoring small business entirely.",
          ],
        },
        {
          id: "debates-8-5",
          lines: [
            "A: Quality has to be our top priority.",
            "B: Completely agree. Where I'd differ is calling speed unimportant.",
          ],
        },
      ],
    },
    {
      id: "debates-9",
      phrase: "Let's not lose sight of…",
      coreConcept:
        "You pull the group back to the main goal when the debate drifts.",
      vietContext:
        "Khi cuộc tranh luận đang sa đà và bạn muốn kéo mọi người về mục tiêu chính.",
      examples: [
        {
          id: "debates-9-1",
          lines: [
            "A: We've spent an hour on the logo color.",
            "B: Let's not lose sight of the actual launch date.",
          ],
        },
        {
          id: "debates-9-2",
          lines: [
            "A: Everyone's debating the slide design.",
            "B: Let's not lose sight of what the client actually asked for.",
          ],
        },
        {
          id: "debates-9-3",
          lines: [
            "A: This feature could be really cool.",
            "B: Let's not lose sight of whether users even want it.",
          ],
        },
        {
          id: "debates-9-4",
          lines: [
            "A: The pricing discussion is getting heated.",
            "B: Let's not lose sight of the customer's budget here.",
          ],
        },
        {
          id: "debates-9-5",
          lines: [
            "A: We keep arguing about the tooling.",
            "B: Let's not lose sight of the deadline that's three weeks out.",
          ],
        },
      ],
    },
  ],
};

const facilitating: Context = {
  id: "facilitating",
  title: "Facilitating & Moderating",
  titleVi: "Dẫn dắt & Điều phối",
  phrases: [
    {
      id: "facilitating-1",
      phrase: "Sorry to jump in, but…",
      coreConcept:
        "A polite way to interrupt and add something without sounding rude.",
      vietContext: "Khi bạn cần chen ngang đúng lúc mà vẫn giữ lịch sự.",
      examples: [
        {
          id: "facilitating-1-1",
          lines: [
            "A: …and that's why the timeline works perfectly—",
            "B: Sorry to jump in, but procurement still hasn't approved it.",
          ],
          linking: "jump-in → /ˈdʒʌmpɪn/",
        },
        {
          id: "facilitating-1-2",
          lines: [
            "A: We'll roll this out to all regions in March.",
            "B: Sorry to jump in, but Asia has a holiday freeze then.",
          ],
        },
        {
          id: "facilitating-1-3",
          lines: [
            "A: The budget covers everything we discussed.",
            "B: Sorry to jump in, but did we include the licensing fees?",
          ],
        },
        {
          id: "facilitating-1-4",
          lines: [
            "A: So everyone's clear on next steps?",
            "B: Sorry to jump in, but Linh and I have different versions.",
          ],
        },
        {
          id: "facilitating-1-5",
          lines: [
            "A: Let's wrap up and assign owners.",
            "B: Sorry to jump in, but one risk hasn't been covered yet.",
          ],
        },
      ],
    },
    {
      id: "facilitating-2",
      phrase: "Let me build on that. / Building on what Linh said…",
      coreConcept:
        "You add to someone's idea instead of replacing it. Sounds collaborative.",
      vietContext:
        "Khi bạn muốn phát triển thêm ý của người vừa nói thay vì bác bỏ.",
      examples: [
        {
          id: "facilitating-2-1",
          lines: [
            "A: I think we should survey customers first.",
            "B: Let me build on that — we could also interview the ones who left.",
          ],
        },
        {
          id: "facilitating-2-2",
          lines: [
            "A: Linh suggested a phased rollout.",
            "B: Building on what Linh said, we start with our most loyal accounts.",
          ],
        },
        {
          id: "facilitating-2-3",
          lines: [
            "A: A referral program could help growth.",
            "B: Let me build on that — pair it with an onboarding reward.",
          ],
        },
        {
          id: "facilitating-2-4",
          lines: [
            "A: We need clearer documentation.",
            "B: Building on what Linh said, a short video could do even more.",
          ],
        },
        {
          id: "facilitating-2-5",
          lines: [
            "A: Let's automate the weekly report.",
            "B: Let me build on that and have it flag anomalies too.",
          ],
        },
      ],
    },
    {
      id: "facilitating-3",
      phrase: "Let's park that for now.",
      coreConcept:
        "A topic is important but off-topic right now; you set it aside politely for later.",
      vietContext: "Khi một vấn đề hay nhưng chưa đúng lúc, bạn muốn tạm gác lại.",
      examples: [
        {
          id: "facilitating-3-1",
          lines: [
            "A: Should we also redesign the website?",
            "B: Good idea, but let's park that for now and finish the app.",
          ],
        },
        {
          id: "facilitating-3-2",
          lines: [
            "A: What about expanding to Europe next?",
            "B: Let's park that for now — one market at a time.",
          ],
        },
        {
          id: "facilitating-3-3",
          lines: [
            "A: We could rethink the whole pricing model.",
            "B: Let's park that for now and revisit after the launch.",
          ],
        },
        {
          id: "facilitating-3-4",
          lines: [
            "A: I'd love to discuss the office move.",
            "B: Let's park that for now; it's not on today's agenda.",
          ],
        },
        {
          id: "facilitating-3-5",
          lines: [
            "A: Maybe we need a new CRM too.",
            "B: Let's park that for now and stay focused on the campaign.",
          ],
        },
      ],
    },
    {
      id: "facilitating-4",
      phrase: "Can we take this offline?",
      coreConcept:
        "Discuss a side-topic privately or later, not in front of the whole group.",
      vietContext:
        "Khi một chủ đề chỉ liên quan vài người, nên bàn riêng sau cuộc họp.",
      examples: [
        {
          id: "facilitating-4-1",
          lines: [
            "A: I'm still unclear on my commission split.",
            "B: Can we take this offline? It's specific to your contract.",
          ],
        },
        {
          id: "facilitating-4-2",
          lines: [
            "A: The two of us disagree on the API design.",
            "B: Can we take this offline and bring a recommendation back?",
          ],
        },
        {
          id: "facilitating-4-3",
          lines: [
            "A: There's a personnel issue I want to raise.",
            "B: Can we take this offline rather than in the full group?",
          ],
        },
        {
          id: "facilitating-4-4",
          lines: [
            "A: My numbers don't match yours, Linh.",
            "B: Can we take this offline and reconcile them after?",
          ],
        },
        {
          id: "facilitating-4-5",
          lines: [
            "A: I have concerns about the new manager.",
            "B: Sure — can we take this offline later today?",
          ],
        },
      ],
    },
    {
      id: "facilitating-5",
      phrase: "To bring us back on track…",
      coreConcept: "You redirect the meeting to the agenda after a tangent.",
      vietContext: "Khi cuộc họp đi lạc đề và bạn cần kéo về trọng tâm.",
      examples: [
        {
          id: "facilitating-5-1",
          lines: [
            "A: …and that reminds me of the old Tokyo office—",
            "B: To bring us back on track, where are we on the budget?",
          ],
        },
        {
          id: "facilitating-5-2",
          lines: [
            "A: We've drifted into next year's plans.",
            "B: To bring us back on track, let's finalize this quarter first.",
          ],
        },
        {
          id: "facilitating-5-3",
          lines: [
            "A: This tangent is interesting but long.",
            "B: To bring us back on track, what's the decision on vendors?",
          ],
        },
        {
          id: "facilitating-5-4",
          lines: [
            "A: Everyone's sharing weekend stories.",
            "B: To bring us back on track, item three on the agenda?",
          ],
        },
        {
          id: "facilitating-5-5",
          lines: [
            "A: We keep circling the same point.",
            "B: To bring us back on track, let's just vote on it.",
          ],
        },
      ],
    },
    {
      id: "facilitating-6",
      phrase: "So, just to recap…",
      coreConcept:
        "You summarize what was said so everyone is aligned before moving on.",
      vietContext:
        "Khi bạn muốn tóm tắt nhanh trước khi chuyển sang phần tiếp theo.",
      examples: [
        {
          id: "facilitating-6-1",
          lines: [
            "A: I think we covered everything.",
            "B: So, just to recap — Linh owns design, I own the timeline.",
          ],
        },
        {
          id: "facilitating-6-2",
          lines: [
            "A: Are we done here?",
            "B: So, just to recap, we ship Friday and review Monday.",
          ],
        },
        {
          id: "facilitating-6-3",
          lines: [
            "A: That was a lot to take in.",
            "B: So, just to recap, three priorities and one hard deadline.",
          ],
        },
        {
          id: "facilitating-6-4",
          lines: [
            "A: Let's make sure we're aligned.",
            "B: So, just to recap, we agreed on option B with a smaller scope.",
          ],
        },
        {
          id: "facilitating-6-5",
          lines: [
            "A: Before everyone drops off—",
            "B: So, just to recap, follow-ups go out by end of day.",
          ],
        },
      ],
    },
    {
      id: "facilitating-7",
      phrase: "What I'm hearing is…",
      coreConcept:
        "You restate someone's point in your own words to confirm understanding and show you listened.",
      vietContext:
        "Khi bạn diễn giải lại ý người khác để xác nhận đã hiểu đúng.",
      examples: [
        {
          id: "facilitating-7-1",
          lines: [
            "A: The tool's fine, but training takes forever.",
            "B: What I'm hearing is the rollout, not the product, is the issue.",
          ],
        },
        {
          id: "facilitating-7-2",
          lines: [
            "A: I'm just not comfortable with the timeline.",
            "B: What I'm hearing is you need a buffer built in.",
          ],
        },
        {
          id: "facilitating-7-3",
          lines: [
            "A: Honestly the whole process feels heavy.",
            "B: What I'm hearing is we have too many approval steps.",
          ],
        },
        {
          id: "facilitating-7-4",
          lines: [
            "A: Clients love it but keep asking for more.",
            "B: What I'm hearing is there's demand for a premium tier.",
          ],
        },
        {
          id: "facilitating-7-5",
          lines: [
            "A: The team's motivated, just a bit lost.",
            "B: What I'm hearing is we need clearer priorities.",
          ],
        },
      ],
    },
    {
      id: "facilitating-8",
      phrase: "Let's table this.",
      coreConcept:
        "In US English, 'table it' = postpone it. (Warning: British English means the opposite — to raise it now.)",
      vietContext:
        "Khi bạn muốn hoãn một vấn đề (nghĩa Anh-Mỹ) — lưu ý nghĩa Anh-Anh ngược lại.",
      examples: [
        {
          id: "facilitating-8-1",
          lines: [
            "A: We could debate the naming for another hour.",
            "B: Let's table this and decide over email.",
          ],
        },
        {
          id: "facilitating-8-2",
          lines: [
            "A: The reorg question keeps coming up.",
            "B: Let's table this until leadership weighs in.",
          ],
        },
        {
          id: "facilitating-8-3",
          lines: [
            "A: Should we discuss the holiday schedule now?",
            "B: Let's table this — it's not urgent yet.",
          ],
        },
        {
          id: "facilitating-8-4",
          lines: [
            "A: I still have doubts about the partner deal.",
            "B: Let's table this and bring the contract next week.",
          ],
        },
        {
          id: "facilitating-8-5",
          lines: [
            "A: There's a lot to unpack on hiring.",
            "B: Let's table this for the offsite.",
          ],
        },
      ],
    },
    {
      id: "facilitating-9",
      phrase: "Linh, over to you. / Let's give Linh the floor.",
      coreConcept: "You hand the speaking turn to a specific person.",
      vietContext: "Khi bạn mời một người cụ thể phát biểu.",
      examples: [
        {
          id: "facilitating-9-1",
          lines: [
            "A: That covers the finance side.",
            "B: Great — Linh, over to you for the marketing update.",
          ],
          linking: "over-to → /ˈoʊvərtə/",
        },
        {
          id: "facilitating-9-2",
          lines: [
            "A: I think the design team has thoughts here.",
            "B: Let's give Linh the floor.",
          ],
        },
        {
          id: "facilitating-9-3",
          lines: [
            "A: We need the engineering perspective.",
            "B: Linh, over to you — walk us through the architecture.",
          ],
        },
        {
          id: "facilitating-9-4",
          lines: [
            "A: Who's presenting the customer research?",
            "B: Linh is. Linh, over to you.",
          ],
        },
        {
          id: "facilitating-9-5",
          lines: [
            "A: Anything to add before we vote?",
            "B: Let's give Linh the floor first.",
          ],
        },
      ],
    },
    {
      id: "facilitating-10",
      phrase: "Mindful of time, let's… / In the interest of time…",
      coreConcept:
        "A polite signal the meeting is running long and you need to speed up.",
      vietContext:
        "Khi cuộc họp sắp hết giờ và bạn cần thúc nhịp một cách lịch sự.",
      examples: [
        {
          id: "facilitating-10-1",
          lines: [
            "A: I could go deeper on each metric.",
            "B: Mindful of time, let's just hit the headlines.",
          ],
        },
        {
          id: "facilitating-10-2",
          lines: [
            "A: There are five options to review.",
            "B: In the interest of time, let's narrow it to two.",
          ],
        },
        {
          id: "facilitating-10-3",
          lines: [
            "A: Should we open this up for questions?",
            "B: Mindful of time, let's take them offline.",
          ],
        },
        {
          id: "facilitating-10-4",
          lines: [
            "A: I have a long update on logistics.",
            "B: In the interest of time, can you send it in writing?",
          ],
        },
        {
          id: "facilitating-10-5",
          lines: [
            "A: We still have three agenda items.",
            "B: Mindful of time, let's move quickly through them.",
          ],
        },
      ],
    },
  ],
};

const idioms: Context = {
  id: "idioms",
  title: "Strategic Idioms & Buzzwords",
  titleVi: "Ẩn dụ & Thuật ngữ chiến lược",
  phrases: [
    {
      id: "idioms-1",
      phrase: "Ballpark figure",
      coreConcept: "A rough estimate, not an exact final number.",
      vietContext: "Khi bạn cần một con số ước lượng sơ bộ, chưa chính xác.",
      examples: [
        {
          id: "idioms-1-1",
          lines: [
            "A: How much will the campaign cost?",
            "B: I can give you a ballpark figure — around fifty thousand.",
          ],
        },
        {
          id: "idioms-1-2",
          lines: [
            "A: Do we have exact numbers yet?",
            "B: Not yet, but the ballpark figure is two months of work.",
          ],
        },
        {
          id: "idioms-1-3",
          lines: [
            "A: What's the deal size looking like?",
            "B: A ballpark figure would be six figures, give or take.",
          ],
        },
        {
          id: "idioms-1-4",
          lines: [
            "A: Can you estimate the headcount we'd need?",
            "B: Ballpark figure, maybe eight to ten people.",
          ],
        },
        {
          id: "idioms-1-5",
          lines: [
            "A: I just need something to plan around.",
            "B: As a ballpark figure, call it thirty days.",
          ],
        },
      ],
    },
    {
      id: "idioms-2",
      phrase: "Touch base",
      coreConcept: "A short, quick check-in to share updates or sync up.",
      vietContext:
        "Khi bạn muốn liên lạc/trao đổi ngắn để cập nhật tình hình.",
      examples: [
        {
          id: "idioms-2-1",
          lines: [
            "A: When should we sync on the proposal?",
            "B: Let's touch base Thursday morning.",
          ],
        },
        {
          id: "idioms-2-2",
          lines: [
            "A: I haven't heard from the client in a while.",
            "B: I'll touch base with them today.",
          ],
        },
        {
          id: "idioms-2-3",
          lines: [
            "A: How do we keep this project on track?",
            "B: Let's touch base every Friday for ten minutes.",
          ],
        },
        {
          id: "idioms-2-4",
          lines: [
            "A: Are we still aligned on the launch?",
            "B: Let's touch base before the meeting to be sure.",
          ],
        },
        {
          id: "idioms-2-5",
          lines: [
            "A: I want to know how the trial's going.",
            "B: I'll touch base with the team and report back.",
          ],
        },
      ],
    },
    {
      id: "idioms-3",
      phrase: "On the same page",
      coreConcept: "Everyone shares the same understanding or agreement.",
      vietContext: "Khi mọi người đã hiểu và thống nhất với nhau.",
      examples: [
        {
          id: "idioms-3-1",
          lines: [
            "A: I want to make sure we're on the same page.",
            "B: We are — ship Friday, review Monday.",
          ],
        },
        {
          id: "idioms-3-2",
          lines: [
            "A: Does everyone understand the new policy?",
            "B: Let's confirm we're all on the same page.",
          ],
        },
        {
          id: "idioms-3-3",
          lines: [
            "A: The client and we keep miscommunicating.",
            "B: We need to get on the same page first.",
          ],
        },
        {
          id: "idioms-3-4",
          lines: [
            "A: I thought we agreed on the scope.",
            "B: Let's re-read the brief so we're on the same page.",
          ],
        },
        {
          id: "idioms-3-5",
          lines: [
            "A: Are sales and marketing aligned now?",
            "B: Finally on the same page after that meeting.",
          ],
        },
      ],
    },
    {
      id: "idioms-4",
      phrase: "Play devil's advocate",
      coreConcept:
        "You argue the opposite side on purpose to stress-test an idea, not because you believe it.",
      vietContext:
        "Khi bạn cố tình nêu ý kiến ngược lại để thử thách/kiểm chứng một ý tưởng.",
      examples: [
        {
          id: "idioms-4-1",
          lines: [
            "A: Everyone loves this idea.",
            "B: Let me play devil's advocate — what if adoption is slow?",
          ],
        },
        {
          id: "idioms-4-2",
          lines: [
            "A: The plan seems bulletproof.",
            "B: Just to play devil's advocate, what's our backup?",
          ],
        },
        {
          id: "idioms-4-3",
          lines: [
            "A: We all agree, so let's move.",
            "B: Let me play devil's advocate for a second on the cost.",
          ],
        },
        {
          id: "idioms-4-4",
          lines: [
            "A: This vendor is clearly the best.",
            "B: Playing devil's advocate, have we really checked the others?",
          ],
        },
        {
          id: "idioms-4-5",
          lines: [
            "A: Why are you arguing against your own plan?",
            "B: I'm just playing devil's advocate to test it.",
          ],
        },
      ],
    },
    {
      id: "idioms-5",
      phrase: "Move the needle",
      coreConcept:
        "To make a real, measurable difference. Small efforts often 'don't move the needle'.",
      vietContext:
        "Khi nói về việc tạo ra thay đổi/tác động thực sự đáng kể.",
      examples: [
        {
          id: "idioms-5-1",
          lines: [
            "A: Will this small discount help sales?",
            "B: Honestly, it won't move the needle much.",
          ],
        },
        {
          id: "idioms-5-2",
          lines: [
            "A: What would actually move the needle here?",
            "B: A better onboarding flow, by far.",
          ],
        },
        {
          id: "idioms-5-3",
          lines: [
            "A: We added three minor features.",
            "B: Nice, but none of them move the needle on retention.",
          ],
        },
        {
          id: "idioms-5-4",
          lines: [
            "A: Is the new ad campaign working?",
            "B: It's finally starting to move the needle.",
          ],
        },
        {
          id: "idioms-5-5",
          lines: [
            "A: We need results that move the needle this quarter.",
            "B: Then let's focus on the enterprise deals.",
          ],
        },
      ],
    },
    {
      id: "idioms-6",
      phrase: "Low-hanging fruit",
      coreConcept:
        "The easiest wins you can grab quickly with little effort; do these first.",
      vietContext:
        "Khi nói về những việc dễ làm, có kết quả nhanh, nên ưu tiên trước.",
      examples: [
        {
          id: "idioms-6-1",
          lines: [
            "A: Where do we even start with all this?",
            "B: Let's grab the low-hanging fruit first.",
          ],
        },
        {
          id: "idioms-6-2",
          lines: [
            "A: This SEO fix takes ten minutes.",
            "B: Perfect — that's low-hanging fruit, do it now.",
          ],
        },
        {
          id: "idioms-6-3",
          lines: [
            "A: The backlog is overwhelming.",
            "B: Sort it by effort and pick the low-hanging fruit.",
          ],
        },
        {
          id: "idioms-6-4",
          lines: [
            "A: We need a quick win for the board.",
            "B: The pricing page is low-hanging fruit.",
          ],
        },
        {
          id: "idioms-6-5",
          lines: [
            "A: Should we tackle the hard rewrite first?",
            "B: No, clear the low-hanging fruit and build momentum.",
          ],
        },
      ],
    },
    {
      id: "idioms-7",
      phrase: "Circle back",
      coreConcept: "To return to a topic, or to a person, later.",
      vietContext: "Khi bạn muốn quay lại bàn một vấn đề / liên hệ lại sau.",
      examples: [
        {
          id: "idioms-7-1",
          lines: [
            "A: I don't have that number on hand.",
            "B: No problem — let's circle back tomorrow.",
          ],
        },
        {
          id: "idioms-7-2",
          lines: [
            "A: We're out of time for this topic.",
            "B: Let's circle back on it next week.",
          ],
        },
        {
          id: "idioms-7-3",
          lines: [
            "A: Can you decide on the budget now?",
            "B: Let me check with finance and circle back.",
          ],
        },
        {
          id: "idioms-7-4",
          lines: [
            "A: What about the legal review?",
            "B: Still pending — I'll circle back once it's done.",
          ],
        },
        {
          id: "idioms-7-5",
          lines: [
            "A: I had one more question earlier.",
            "B: Let's circle back to it before we close.",
          ],
        },
      ],
    },
    {
      id: "idioms-8",
      phrase: "In the weeds",
      coreConcept:
        "Stuck too deep in small details, losing the big picture (also: swamped, overwhelmed).",
      vietContext:
        "Khi sa đà vào tiểu tiết mà quên mất bức tranh tổng thể.",
      examples: [
        {
          id: "idioms-8-1",
          lines: [
            "A: Why is this taking so long?",
            "B: We're a bit in the weeds on the data formatting.",
          ],
        },
        {
          id: "idioms-8-2",
          lines: [
            "A: Can you give me the summary version?",
            "B: Sure — I won't get in the weeds on the technical bits.",
          ],
        },
        {
          id: "idioms-8-3",
          lines: [
            "A: How's the team holding up?",
            "B: Totally in the weeds with support tickets right now.",
          ],
        },
        {
          id: "idioms-8-4",
          lines: [
            "A: Let's not get in the weeds on wording.",
            "B: Agreed, let's keep it high-level.",
          ],
        },
        {
          id: "idioms-8-5",
          lines: [
            "A: The meeting went off the rails.",
            "B: Yeah, we got way in the weeds on edge cases.",
          ],
        },
      ],
    },
    {
      id: "idioms-9",
      phrase: "Bandwidth",
      coreConcept:
        "The time and mental energy a person has to take on more work.",
      vietContext: "Khi nói về khả năng/quỹ thời gian để nhận thêm việc.",
      examples: [
        {
          id: "idioms-9-1",
          lines: [
            "A: Can you take on the new client?",
            "B: I don't have the bandwidth this week.",
          ],
        },
        {
          id: "idioms-9-2",
          lines: [
            "A: Does the team have bandwidth for a side project?",
            "B: Not until the launch is done.",
          ],
        },
        {
          id: "idioms-9-3",
          lines: [
            "A: I'd love your help on this.",
            "B: Happy to, once I free up some bandwidth.",
          ],
        },
        {
          id: "idioms-9-4",
          lines: [
            "A: Why is everything slipping?",
            "B: We simply don't have the bandwidth for all of it.",
          ],
        },
        {
          id: "idioms-9-5",
          lines: [
            "A: Can we add one more deliverable?",
            "B: Only if we cut something — bandwidth is tight.",
          ],
        },
      ],
    },
    {
      id: "idioms-10",
      phrase: "The elephant in the room",
      coreConcept:
        "An obvious big problem everyone notices but no one wants to mention.",
      vietContext:
        "Khi có một vấn đề lớn ai cũng thấy nhưng né tránh nhắc tới.",
      examples: [
        {
          id: "idioms-10-1",
          lines: [
            "A: The presentation looked great overall.",
            "B: But let's address the elephant in the room — the budget gap.",
          ],
        },
        {
          id: "idioms-10-2",
          lines: [
            "A: Everyone's avoiding the layoffs topic.",
            "B: Someone has to name the elephant in the room.",
          ],
        },
        {
          id: "idioms-10-3",
          lines: [
            "A: Numbers are down but morale seems fine.",
            "B: The elephant in the room is the missed target.",
          ],
        },
        {
          id: "idioms-10-4",
          lines: [
            "A: Are we going to talk about the delay?",
            "B: Yes — it's the elephant in the room right now.",
          ],
        },
        {
          id: "idioms-10-5",
          lines: [
            "A: Let's keep things positive today.",
            "B: We should still address the elephant in the room.",
          ],
        },
      ],
    },
    {
      id: "idioms-11",
      phrase: "Kick the can down the road",
      coreConcept:
        "To delay dealing with a problem instead of solving it now.",
      vietContext:
        "Khi né tránh, trì hoãn xử lý một vấn đề thay vì giải quyết ngay.",
      examples: [
        {
          id: "idioms-11-1",
          lines: [
            "A: Let's deal with the tech debt next year.",
            "B: We keep kicking the can down the road on that.",
          ],
        },
        {
          id: "idioms-11-2",
          lines: [
            "A: Can we postpone the pricing decision again?",
            "B: We can't keep kicking the can down the road.",
          ],
        },
        {
          id: "idioms-11-3",
          lines: [
            "A: Let's just patch it for now.",
            "B: That's kicking the can down the road, not fixing it.",
          ],
        },
        {
          id: "idioms-11-4",
          lines: [
            "A: The reorg can wait another quarter.",
            "B: Kicking the can down the road will only make it worse.",
          ],
        },
        {
          id: "idioms-11-5",
          lines: [
            "A: We'll renegotiate the contract later.",
            "B: Later keeps becoming never — stop kicking the can down the road.",
          ],
        },
      ],
    },
    {
      id: "idioms-12",
      phrase: "Get the ball rolling",
      coreConcept: "To start a process, to get something moving.",
      vietContext: "Khi muốn khởi động, bắt đầu triển khai một việc.",
      examples: [
        {
          id: "idioms-12-1",
          lines: [
            "A: When do we start the hiring process?",
            "B: Let's get the ball rolling this week.",
          ],
        },
        {
          id: "idioms-12-2",
          lines: [
            "A: Nothing's happened on the project yet.",
            "B: I'll send the kickoff invite to get the ball rolling.",
          ],
        },
        {
          id: "idioms-12-3",
          lines: [
            "A: We've planned enough — what now?",
            "B: Time to get the ball rolling.",
          ],
        },
        {
          id: "idioms-12-4",
          lines: [
            "A: How do we begin the partnership?",
            "B: A quick intro call to get the ball rolling.",
          ],
        },
        {
          id: "idioms-12-5",
          lines: [
            "A: The proposal's approved.",
            "B: Great — let's get the ball rolling on procurement.",
          ],
        },
      ],
    },
  ],
};

export const contexts: Context[] = [debates, facilitating, idioms];

/* ---- Lookup helpers ---- */

export const allPhrases: Phrase[] = contexts.flatMap((c) => c.phrases);

export const allExamples: { example: Example; phrase: Phrase; context: Context }[] =
  contexts.flatMap((context) =>
    context.phrases.flatMap((phrase) =>
      phrase.examples.map((example) => ({ example, phrase, context })),
    ),
  );

export function getContext(id: string): Context | undefined {
  return contexts.find((c) => c.id === id);
}

export function getPhrase(id: string): { phrase: Phrase; context: Context } | undefined {
  for (const context of contexts) {
    const phrase = context.phrases.find((p) => p.id === id);
    if (phrase) return { phrase, context };
  }
  return undefined;
}

export function getExampleMeta(exampleId: string) {
  return allExamples.find((e) => e.example.id === exampleId);
}
