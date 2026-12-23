import type { ReactNode } from "react";

type Guide = { index?: number; title?: string; answer?: string; content: ReactNode };

function Comparison({ rows }: { rows: string[][] }) {
  return <table style={{width:"100%",tableLayout:"fixed",fontSize:16,lineHeight:1.55,margin:"18px 0",overflowWrap:"anywhere"}}>
    <tbody>{rows.map((row,i) => <tr key={i}>{row.map((cell,j) => {
      const Tag = i && j ? "td" : "th";
      return <Tag key={j} scope={i && j ? undefined : i ? "row" : "col"}
        style={{verticalAlign:"top",textAlign:"left",padding:"9px 5px",borderBottom:"1px solid #cbbba6",
          ...(i && j ? {} : {background:"#ede6dc",color:"#44362c",fontWeight:500})}}>{cell}</Tag>;
    })}</tr>)}</tbody>
  </table>;
}

export function consultationGuide(locale: string, slug: string): Guide | undefined {
  if (locale !== "en" && locale !== "zh") return;
  switch (locale + "/" + slug) {
    case "en/chin-implant":
      return {
        index: 3, title: "What should I ask a surgeon about a chin implant in Kuala Lumpur?",
        answer: "Before deciding on an implant, ask your surgeon to explain what you want to change in your profile, what an implant could change and what it would leave unchanged. Bring these four questions to your consultation.\nWhat would you assess about my profile and bite before discussing an implant?\nWhy this material and size, and what alternatives could I consider?\nWho performs the surgery, where, and how can I check their credentials?\nIf I have concerns after surgery, who reviews me and what costs are covered?\nChin implant expectations and risks\nBook a consultation on WhatsApp",
        content: <>Before deciding on an implant, ask your surgeon to explain what you want to change in your profile, what an implant could change and what it would leave unchanged. Bring these four questions to your consultation.<ol style={{"listStyle":"decimal","paddingLeft":"1.5em","margin":"1em 0"}}><li style={{"marginBottom":"10px"}}>What would you assess about my profile and bite before discussing an implant?</li><li style={{"marginBottom":"10px"}}>Why this material and size, and what alternatives could I consider?</li><li style={{"marginBottom":"10px"}}>Who performs the surgery, where, and how can I check their credentials?</li><li style={{"marginBottom":"10px"}}>If I have concerns after surgery, who reviews me and what costs are covered?</li></ol><a style={{"textDecoration":"underline"}} href="/magazine/chin-implant-what-to-expect-and-what-can-go-wrong/">Chin implant expectations and risks</a><br /><a style={{"textDecoration":"underline"}} href="https://wa.me/60109118518?text=I%E2%80%99d%20like%20to%20book%20a%20chin%20contour%20consultation.%20What%20should%20I%20prepare%3F">Book a consultation on WhatsApp</a></>,
      };
    case "en/rhinoplasty":
      return {
        content: <>Plan your return around your first review and what your job involves. Ask your surgeon for separate dates for desk work, meeting clients and physical duties. Bring your work schedule so you can discuss which dates may need to change.<Comparison rows={[["Work","Before booking leave","At review"],["Home or desk","When is my first review?","Can I focus for a full shift?"],["Clients or filming","When might the splint come off?","Will swelling or bruising still show?"],["Physical duties","Can I avoid bending and lifting?","Which tasks has my surgeon cleared?"]]} /><a className="text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold" href="/magazine/rhinoplasty-splint-removal-kuala-lumpur/">What happens at the splint review</a> and your return to work are separate decisions. Splint removal alone does not clear you for all duties.</>,
      };
    case "en/pico-laser":
      return {
        content: <><h2 style={{"fontSize":"1.25em"}}>Choosing a pico laser clinic in KL?</h2>Ask who will operate the laser, which model they propose and why.<br />Dark spots — What type of pigmentation is this?<br />Melasma — Could it darken? What alternatives do I have?<br />Acne marks — Is this pigment or a dent? How will we track change?<br />What aftercare is included? When is review and does it cost extra?</>,
      };
    case "en/hair-removal":
      return {
        index: 3, title: "Laser hair removal in KL: what does a quote include?",
        answer: "Match the areas first, then divide each package price by the number of visits.\nArea\tEdges\tTerms\tExtra fees?\nBoth underarms\tBoth sides? Where do you stop?\tSingle or course? Visits and expiry?\tConsult or top-ups?\nFull legs\tBoth legs, knees and ankles?\tSingle or course? Visits and expiry?\tUpkeep or extra areas?\nCould you quote both underarms and full legs separately? For each, what areas and how many visits are included, and what costs extra?\nSessions and lasting hair reduction\nAsk reception on WhatsApp",
        content: <>Match the areas first, then divide each package price by the number of visits.<Comparison rows={[["Area","Edges","Terms","Extra fees?"],["Both underarms","Both sides? Where do you stop?","Single or course? Visits and expiry?","Consult or top-ups?"],["Full legs","Both legs, knees and ankles?","Single or course? Visits and expiry?","Upkeep or extra areas?"]]} /><blockquote style={{"userSelect":"all","marginBottom":"14px"}}>Could you quote both underarms and full legs separately? For each, what areas and how many visits are included, and what costs extra?</blockquote><a style={{"textDecoration":"underline"}} href="/magazine/laser-hair-removal-sessions-what-permanent-means/">Sessions and lasting hair reduction</a><a href="https://wa.me/60109118518" className="mt-2 block text-gold-deep underline">Ask reception on WhatsApp</a></>,
      };
    case "en/eye-treatment":
      return {
        index: 3, title: "How do buried sutures and an incisional double-eyelid procedure compare?",
        answer: "Ask about\tBuried sutures\tIncision\nAssessment\tDoes lid thickness matter?\tDoes loose skin or prior surgery matter?\nAccess\tWhere do stitches form the crease?\tWhere is the cut and what tissue is treated?\nRecovery\tCould swelling affect work?\tWhat wound care and reviews are needed?\nLimits\tCould the crease fade?\tWhat about scars or uneven folds?\nIf the lid margin sits low or blocks your view, ask whether you need a ptosis assessment first.",
        content: <><Comparison rows={[["Ask about","Buried sutures","Incision"],["Assessment","Does lid thickness matter?","Does loose skin or prior surgery matter?"],["Access","Where do stitches form the crease?","Where is the cut and what tissue is treated?"],["Recovery","Could swelling affect work?","What wound care and reviews are needed?"],["Limits","Could the crease fade?","What about scars or uneven folds?"]]} />If the lid margin sits low or blocks your view, ask whether you need a ptosis assessment first.</>,
      };
    case "en/facelift":
      return {
        index: 3, title: "Which three recovery questions should I bring to my facelift consultation?",
        answer: "1. Given my work and daily routine, when might I return to work or meet clients?\n2. How will my first review be arranged, and should I organise a lift home or someone to stay with me?\n3. Which changes need immediate medical attention, and which can wait for my scheduled review?\nReview ____ · Ride home ____ · Client meetings ____ · Travel home ____\nConfirm with the surgical team who to call for concerns after hours ____",
        content: <>1. Given my work and daily routine, when might I return to work or meet clients?{"\n"}2. How will my first review be arranged, and should I organise a lift home or someone to stay with me?{"\n"}3. Which changes need immediate medical attention, and which can wait for my scheduled review?<br />Review ____ · Ride home ____ · Client meetings ____ · Travel home ____<br />Confirm with the surgical team who to call for concerns after hours ____</>,
      };
    case "en/breast-implant":
      return {
        index: 3, title: "What follow-up should I clarify before breast implant surgery?",
        answer: "Early review\tLong-term follow-up\nWho sees me first? Who handles concerns? Can I get a card with the maker, model and serial or lot number for each side?\tHow do my history and implant type affect monitoring? Which scans cost extra? Who can follow up elsewhere and receive my records?",
        content: <><Comparison rows={[["Early review","Long-term follow-up"],["Who sees me first? Who handles concerns? Can I get a card with the maker, model and serial or lot number for each side?","How do my history and implant type affect monitoring? Which scans cost extra? Who can follow up elsewhere and receive my records?"]]} /></>,
      };
    case "en/liposuction":
      return {
        index: 3, title: "What should an abdominal liposuction quote include?",
        answer: "Please mark which areas are covered — upper abdomen, lower abdomen or flanks.\nPlease list what is included and any separate fees for the surgical team, anaesthesia, facility, tests, compression garment, medicines and reviews. What else might cost extra?",
        content: <>Please mark which areas are covered — upper abdomen, lower abdomen or flanks.<br /><span style={{"userSelect":"all"}}>Please list what is included and any separate fees for the surgical team, anaesthesia, facility, tests, compression garment, medicines and reviews. What else might cost extra?</span></>,
      };
    case "en/body-sculpting":
      return {
        index: 1, title: "How does body sculpting differ from weight loss and liposuction?",
        answer: "Weight loss aims to reduce overall body weight; contouring focuses on local shape. Liposuction removes fat surgically, while non-surgical methods do not suction it out through incisions. Their effects, risks and recovery differ; non-surgical treatment cannot promise the same result as liposuction.\nNon-surgical — Is pricing per area or visit? When do we review progress?\nLiposuction — What are the separate surgery, anaesthesia, facility and follow-up fees?",
        content: <>Weight loss aims to reduce overall body weight; contouring focuses on local shape. Liposuction removes fat surgically, while non-surgical methods do not suction it out through incisions. Their effects, risks and recovery differ; non-surgical treatment cannot promise the same result as liposuction.{"\n"}Non-surgical — Is pricing per area or visit? When do we review progress?{"\n"}Liposuction — What are the separate surgery, anaesthesia, facility and follow-up fees?</>,
      };
    case "en/cell-light-therapy":
      return {
        index: 3, title: "What is LED light therapy, and what should I ask before booking?",
        answer: "LED therapy exposes skin to light from light-emitting diodes. Ask which device the clinic would use for your particular skin concern, what change to look for and when to reassess whether it is worth continuing. Tell the clinician about recent medicines, light sensitivity and active skin problems before deciding. Bring your medical history and ask what eye protection you need.\nHow LED therapy works",
        content: <>LED therapy exposes skin to light from light-emitting diodes. Ask which device the clinic would use for your particular skin concern, what change to look for and when to reassess whether it is worth continuing. Tell the clinician about recent medicines, light sensitivity and active skin problems before deciding. Bring your medical history and ask what eye protection you need.<br /><a style={{"textDecoration":"underline"}} href="/magazine/what-led-light-therapy-does-for-skin/">How LED therapy works</a></>,
      };
    case "zh/chin-implant":
      return {
        index: 3, title: "吉隆坡垫下巴面诊，先问医生哪四件事？",
        answer: "面诊时，先指出你在正面或侧面最在意的地方。请医生说明假体能改变什么、哪些问题需要另外评估，再谈尺寸和费用。\n我的侧脸比例和咬合需要怎样评估？\n为什么建议这个材质和尺寸？还有哪些选择？\n谁负责手术？在哪里进行？如何核对资历？\n术后有疑问找谁复查？报价包括哪些复查或调整费用？\n垫下巴的效果与风险\n通过 WhatsApp 预约面诊",
        content: <>面诊时，先指出你在正面或侧面最在意的地方。请医生说明假体能改变什么、哪些问题需要另外评估，再谈尺寸和费用。<ol style={{"listStyle":"decimal","paddingLeft":"1.5em","margin":"1em 0"}}><li style={{"marginBottom":"10px"}}>我的侧脸比例和咬合需要怎样评估？</li><li style={{"marginBottom":"10px"}}>为什么建议这个材质和尺寸？还有哪些选择？</li><li style={{"marginBottom":"10px"}}>谁负责手术？在哪里进行？如何核对资历？</li><li style={{"marginBottom":"10px"}}>术后有疑问找谁复查？报价包括哪些复查或调整费用？</li></ol><a style={{"textDecoration":"underline"}} href="/zh/magazine/chin-implant-what-to-expect-and-what-can-go-wrong/">垫下巴的效果与风险</a><br /><a style={{"textDecoration":"underline"}} href="https://wa.me/60109118518?text=%E6%88%91%E6%83%B3%E9%A2%84%E7%BA%A6%E4%B8%8B%E5%B7%B4%E8%BD%AE%E5%BB%93%E9%9D%A2%E8%AF%8A%EF%BC%8C%E8%AF%B7%E9%97%AE%E9%9C%80%E8%A6%81%E5%87%86%E5%A4%87%E4%BB%80%E4%B9%88%EF%BC%9F">通过 WhatsApp 预约面诊</a></>,
      };
    case "zh/rhinoplasty":
      return {
        content: <>请假前，先把第一次复诊、回去上班和需要见客户的日期分开安排。面诊时告诉医生你平时坐办公室、要见客，还是需要搬重物，请医生分别评估。<Comparison rows={[["工作情况","请假前要确认","复诊时再确认"],["居家或办公室","首次复诊要预留多久？","能否专注工作一整天？"],["见客或拍摄","预计何时拆夹板？","瘀青或肿胀是否影响上镜？"],["体力工作","能否暂免弯腰、搬重物？","医生允许恢复哪些动作？"]]} /><a className="text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold" href="/zh/magazine/rhinoplasty-splint-removal-kuala-lumpur/">拆鼻夹板当天的复诊过程</a>和复工是两件事。拆掉夹板不代表可以恢复所有工作。</>,
      };
    case "zh/pico-laser":
      return {
        content: <><h2 style={{"fontSize":"1.25em"}}>在吉隆坡选皮秒诊所，先确认什么？</h2>先问谁实际操作、用哪款设备、为什么适合你。<br />色斑：怎样判断是哪种斑？<br />黄褐斑：我有反黑风险吗？还有哪些选择？<br />痘印：是色素还是凹陷？怎么评估改善？<br />报价包含哪些护理？何时复诊，另收费吗？</>,
      };
    case "zh/hair-removal":
      return {
        index: 3, title: "吉隆坡激光脱毛，怎样比较腋下和全腿报价？",
        answer: "先对齐治疗范围，再用配套总价除以次数，比较每次费用。\n部位\t范围\t价格与期限\t另收费？\n双侧腋下\t两边都包？边缘到哪里？\t单次还是配套？几次？何时到期？\t初诊和补做呢？\n全腿\t双腿含膝周和脚踝吗？\t单次还是配套？几次？何时到期？\t维护和额外部位呢？\n请问双侧腋下和全腿能分别报价吗？每项包括几次、哪些部位和额外费用？\n脱毛次数与维持效果\n通过 WhatsApp 向前台询价",
        content: <>先对齐治疗范围，再用配套总价除以次数，比较每次费用。<Comparison rows={[["部位","范围","价格与期限","另收费？"],["双侧腋下","两边都包？边缘到哪里？","单次还是配套？几次？何时到期？","初诊和补做呢？"],["全腿","双腿含膝周和脚踝吗？","单次还是配套？几次？何时到期？","维护和额外部位呢？"]]} /><blockquote style={{"userSelect":"all","marginBottom":"14px"}}>请问双侧腋下和全腿能分别报价吗？每项包括几次、哪些部位和额外费用？</blockquote><a style={{"textDecoration":"underline"}} href="/zh/magazine/laser-hair-removal-sessions-what-permanent-means/">脱毛次数与维持效果</a><a href="https://wa.me/60109118518" className="mt-2 block text-gold-deep underline">通过 WhatsApp 向前台询价</a></>,
      };
    case "zh/eye-treatment":
      return {
        index: 3, title: "第一次咨询双眼皮，埋线和切开怎样比较？",
        answer: "面诊问题\t埋线\t切开\n评估\t眼皮厚度合适吗？\t松皮或旧切口有影响吗？\n切口\t怎样放置缝线形成褶皱？\t切口在哪里？处理哪些组织？\n恢复\t肿胀会影响上班吗？\t切口护理与复诊怎么安排？\n局限\t褶皱会变浅吗？\t如何评估瘢痕与不对称风险？\n如果上眼皮边缘偏低或挡住视线，先问是否需要评估眼睑下垂。",
        content: <><Comparison rows={[["面诊问题","埋线","切开"],["评估","眼皮厚度合适吗？","松皮或旧切口有影响吗？"],["切口","怎样放置缝线形成褶皱？","切口在哪里？处理哪些组织？"],["恢复","肿胀会影响上班吗？","切口护理与复诊怎么安排？"],["局限","褶皱会变浅吗？","如何评估瘢痕与不对称风险？"]]} />如果上眼皮边缘偏低或挡住视线，先问是否需要评估眼睑下垂。</>,
      };
    case "zh/facelift":
      return {
        index: 3, title: "拉皮面诊时，恢复期要问哪三件事？",
        answer: "1. 按我的工作和日常安排，什么时候适合复工或见客？\n2. 首次复诊怎么安排？要提前安排接送或请人陪同吗？\n3. 哪些变化需要立即求医，哪些可以留到预约复诊时讨论？\n复诊 ____　接送人 ____　见客 ____　外地回程 ____\n请手术团队确认异常情况的联络人和夜间电话 ____",
        content: <>1. 按我的工作和日常安排，什么时候适合复工或见客？{"\n"}2. 首次复诊怎么安排？要提前安排接送或请人陪同吗？{"\n"}3. 哪些变化需要立即求医，哪些可以留到预约复诊时讨论？<br />复诊 ____　接送人 ____　见客 ____　外地回程 ____<br />请手术团队确认异常情况的联络人和夜间电话 ____</>,
      };
    case "zh/breast-implant":
      return {
        index: 3, title: "隆胸前要问清哪些术后复查？",
        answer: "早期复查\t长期随访\n谁负责首次复查？出现问题联系谁？如何领取两侧假体的厂家、型号及序列号或批号记录？\t按假体类型和病史，多久复查？哪些检查另收费？在外地由谁接手，怎样转交记录？",
        content: <><Comparison rows={[["早期复查","长期随访"],["谁负责首次复查？出现问题联系谁？如何领取两侧假体的厂家、型号及序列号或批号记录？","按假体类型和病史，多久复查？哪些检查另收费？在外地由谁接手，怎样转交记录？"]]} /></>,
      };
    case "zh/liposuction":
      return {
        index: 3, title: "在吉隆坡询问腹部抽脂报价，要核对哪些项目？",
        answer: "请先标明上腹、下腹和腰侧哪些在报价内。\n请逐项标明是否包含及另收费金额：手术团队、麻醉、手术场地、检查、塑身衣、药物、复诊。哪些情况还会产生额外费用？",
        content: <>请先标明上腹、下腹和腰侧哪些在报价内。<br /><span style={{"userSelect":"all"}}>请逐项标明是否包含及另收费金额：手术团队、麻醉、手术场地、检查、塑身衣、药物、复诊。哪些情况还会产生额外费用？</span></>,
      };
    case "zh/body-sculpting":
      return {
        index: 1, title: "身体塑形和减重、抽脂有什么区别？",
        answer: "减重主要减少整体体重，身体塑形主要改善局部轮廓。抽脂通过手术移除脂肪，非手术塑形则不通过切口抽出脂肪。两者的改善幅度、风险和恢复过程不同，非手术塑形不能保证达到抽脂的效果。\n非手术：按部位还是次数收费？何时复评？\n抽脂：手术、麻醉、场地及术后复查分别怎样收费？",
        content: <>减重主要减少整体体重，身体塑形主要改善局部轮廓。抽脂通过手术移除脂肪，非手术塑形则不通过切口抽出脂肪。两者的改善幅度、风险和恢复过程不同，非手术塑形不能保证达到抽脂的效果。{"\n"}非手术：按部位还是次数收费？何时复评？{"\n"}抽脂：手术、麻醉、场地及术后复查分别怎样收费？</>,
      };
    case "zh/cell-light-therapy":
      return {
        index: 3, title: "LED 光疗是什么？预约前要问什么？",
        answer: "LED 光疗利用发光二极管发出的光照射皮肤。先问具体设备、它针对你哪一种皮肤问题，以及用什么变化、在什么时候评估是否值得继续。面诊时说明近期用药、是否对光敏感，以及皮肤目前有没有发炎或破损。 请带上病史，并问治疗时需要什么眼部保护。\n了解 LED 光疗",
        content: <>LED 光疗利用发光二极管发出的光照射皮肤。先问具体设备、它针对你哪一种皮肤问题，以及用什么变化、在什么时候评估是否值得继续。面诊时说明近期用药、是否对光敏感，以及皮肤目前有没有发炎或破损。 请带上病史，并问治疗时需要什么眼部保护。<br /><a style={{"textDecoration":"underline"}} href="/zh/magazine/what-led-light-therapy-does-for-skin/">了解 LED 光疗</a></>,
      };
  }
}
