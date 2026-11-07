(function () {
  var STAGES = {
    "翻译家": ["求学", "留学", "译书", "质疑", "坚持", "传播", "传承"],
    "作家": ["求学", "阅读", "写作", "退稿", "坚持", "成名", "传承"],
    "学者": ["求学", "积累", "研究", "质疑", "坚持", "著书", "传承"],
    "政治家": ["立志", "挫折", "坚持", "转机", "攻坚", "胜利", "传承"],
    "军事家": ["立志", "受挫", "练兵", "奇袭", "坚持", "决胜", "传承"],
    "历史学家": ["立志", "游历", "考证", "受挫", "坚持", "成书", "传承"],
    "物理学家": ["求学", "质疑", "实验", "突破", "争议", "确立", "传承"],
    "科学家": ["求学", "观察", "积累", "质疑", "发表", "论战", "传承"]
  };
  var FIGURES = [
    { kind: "翻译家", name: "严复", msgs: [
      "少年严复家境清贫，仍坚持读书。",
      "他考入福州船政学堂，学习航海与英文。",
      "他被派往英国留学，接触西方思想。",
      "甲午战败后，他痛感中国需要启蒙。",
      "他翻译《天演论》，反复推敲字句。",
      "他的译著影响了几代中国青年。",
      "严复成为近代翻译与启蒙的先驱。"
    ] },
    { kind: "作家", name: "林语堂", msgs: [
      "林语堂少年在福建山村读书。",
      "他赴美国、德国留学，生活清苦。",
      "他用英文写作，向世界介绍中国。",
      "他的作品曾受到争议与批评。",
      "他坚持幽默、闲适的写作风格。",
      "《吾国与吾民》等作品广为流传。",
      "他成为中西文化交流的桥梁。"
    ] },
    { kind: "学者", name: "朱光潜", msgs: [
      "朱光潜少年时喜欢读诗与哲学。",
      "他赴英国、法国留学。",
      "他长期研究美学与文学理论。",
      "他的观点曾受到质疑。",
      "他坚持翻译与写作，反复修改。",
      "《谈美》《西方美学史》影响深远。",
      "他成为现代美学奠基人之一。"
    ] },
    { kind: "学者", name: "钱钟书", msgs: [
      "钱钟书少年博览群书，记忆力惊人。",
      "他考入清华，后赴牛津留学。",
      "他长期积累笔记，准备写作。",
      "战乱中他辗转各地，生活困顿。",
      "他坚持写作与学术研究。",
      "《围城》《管锥编》成为经典。",
      "他成为学贯中西的学者。"
    ] },
    { kind: "翻译家", name: "杨绛", msgs: [
      "杨绛少年时勤奋读书，热爱文学。",
      "她赴牛津、巴黎留学。",
      "她翻译《堂吉诃德》，反复推敲。",
      "她经历战乱与亲人离世。",
      "她坚持写作与翻译。",
      "《我们仨》感动无数读者。",
      "她成为坚韧与温厚的象征。"
    ] },
    { kind: "翻译家", name: "许渊冲", msgs: [
      "许渊冲少年时痴迷英文与诗歌。",
      "他赴法国留学，研究翻译。",
      "他坚持用韵文翻译中国诗词。",
      "他的译法曾受到质疑。",
      "他几十年如一日打磨译文。",
      "2014年，他获得国际翻译大奖。",
      "他成为“诗译英法唯一人”。"
    ] },
    { kind: "政治家", name: "华盛顿", msgs: [
      "1775年，华盛顿在剑桥接手缺枪少弹的民兵。",
      "长岛战败后，他保存力量，没有解散军队。",
      "圣诞夜渡特拉华河，特伦顿小胜扭转士气。",
      "萨拉托加大捷让战争迎来转折。",
      "福吉谷寒冬缺衣少食，他仍坚持训练军队。",
      "约克镇合围，他把力量集中到最后一点。",
      "1783年和约签订，1787年制宪，美国建国。"
    ] },
    { kind: "军事家", name: "孙武", msgs: [
      "孙武长期研究战争规律。",
      "他写成《孙子兵法》十三篇。",
      "他带着兵法见吴王阖闾。",
      "吴宫练兵，他坚持军令如山。",
      "他的做法一度引发争议。",
      "后来他辅佐吴国伐楚取胜。",
      "《孙子兵法》成为兵学经典。"
    ] },
    { kind: "历史学家", name: "司马迁", msgs: [
      "司马迁少年立志，要写一部贯通古今的史书。",
      "他游历各地，搜集遗闻旧事。",
      "父亲去世后，他继承遗志开始著史。",
      "因李陵事件，他遭受宫刑。",
      "他忍辱负重，把痛苦转化为写作动力。",
      "他最终完成《史记》。",
      "《史记》成为“史家之绝唱”。"
    ] },
    { kind: "物理学家", name: "居里夫人", msgs: [
      "玛丽·居里年轻时生活贫困，仍坚持求学。",
      "她在简陋棚屋里处理成吨沥青铀矿。",
      "她反复溶解、结晶、分离。",
      "1898年，她与皮埃尔发现镭。",
      "当时有人质疑女性能否做原创研究。",
      "她两次获得诺贝尔奖，用成果回应质疑。",
      "她的坚持成为科学精神的象征。"
    ] },
    { kind: "科学家", name: "达尔文", msgs: [
      "达尔文少年时喜欢收集标本。",
      "他随小猎犬号环球航行五年。",
      "他长期观察动植物变异。",
      "他迟迟不敢发表进化论。",
      "1859年，《物种起源》出版。",
      "面对论战，他用证据回应。",
      "进化论成为现代生物学的基础。"
    ] }
  ];
  var TH = [0, 18, 36, 54, 72, 86, 100];
  var refs = null;

  function pageSeed() {
    var name = (location.pathname.split("/").pop() || "").replace(/\.html?$/i, "");
    var m = /r100-(\d+)/i.exec(name);
    if (m) return parseInt(m[1], 10);
    m = /(\d{4})/.exec(name);
    if (m) return parseInt(m[1], 10);
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return h;
  }
  function questionProgress() {
    var qs = document.querySelectorAll(".q[data-qid]");
    if (!qs.length) return null;
    var store = {};
    ["kxans", "ls_ans"].forEach(function (k) {
      try {
        var v = JSON.parse(localStorage.getItem(k) || "{}") || {};
        Object.keys(v).forEach(function (id) { if (v[id] != null) store[id] = 1; });
      } catch (e) { }
    });
    var done = 0;
    Array.prototype.forEach.call(qs, function (q) {
      if (store[q.getAttribute("data-qid")]) done++;
    });
    return { done: done, total: qs.length, pct: Math.round(done * 100 / qs.length) };
  }
  function unitProgress() {
    var units = document.querySelectorAll(".unit");
    if (!units.length) return null;
    var done = 0;
    Array.prototype.forEach.call(units, function (u) { if (u.classList.contains("done")) done++; });
    return { done: done, total: units.length, pct: Math.round(done * 100 / units.length) };
  }
  function mcqProgress() {
    var boxes = document.querySelectorAll(".mcq[data-q]");
    if (!boxes.length) return null;
    var done = 0;
    Array.prototype.forEach.call(boxes, function (b) {
      if (b.querySelector(".mcb.sel,.mcb.right,.mcb.wrong")) done++;
    });
    return { done: done, total: boxes.length, pct: Math.round(done * 100 / boxes.length) };
  }
  function progress() { return questionProgress() || mcqProgress() || unitProgress(); }
  function pageTitle() {
    var h = document.querySelector("h1");
    return h ? (h.textContent || "").replace(/\s+/g, " ").trim() : document.title;
  }
  function update() {
    if (!refs) return;
    var p = progress();
    if (!p) return;
    var fig = FIGURES[pageSeed() % FIGURES.length];
    var stages = STAGES[fig.kind] || STAGES["学者"];
    var idx = 0;
    for (var i = 0; i < TH.length; i++) if (p.pct >= TH[i]) idx = i;
    var stage = stages[Math.min(idx, stages.length - 1)];
    var msg = fig.msgs[Math.min(idx, fig.msgs.length - 1)] || "";
    var full = msg + (p.pct < 100 ? " 不要放弃，下一关就在前面。" : " 你已通关，继续下一章！");
    refs.sec.textContent = pageTitle();
    refs.stage.textContent = fig.kind + " " + fig.name + " · " + stage;
    refs.pct.textContent = p.pct + "%";
    refs.bar.style.width = p.pct + "%";
    refs.msg.setAttribute("data-full", full);
    var t = refs.msg.querySelector(".em-msg-t");
    if (t) t.textContent = full; else refs.msg.textContent = full;
  }
  var raf = null;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; update(); });
  }
  function style() {
    if (document.getElementById("eng-motiv-style")) return;
    var st = document.createElement("style");
    st.id = "eng-motiv-style";
    st.textContent = '' +
      'body.has-motiv .wrap{padding-top:78px}' +
      '.em-topbar{position:fixed;top:0;left:0;right:0;z-index:999;display:flex;align-items:center;gap:10px;padding:8px 16px;box-sizing:border-box;background:rgba(255,253,248,.84);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(122,42,36,.16);box-shadow:0 4px 18px rgba(60,35,20,.08);font-size:12.5px;color:#7a2a24}' +
      '.em-flag{font-size:14px;flex-shrink:0}.em-sec{font-weight:700;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex-shrink:0}' +
      '.em-stage{background:rgba(122,42,36,.07);border:1px solid rgba(122,42,36,.2);border-radius:12px;padding:1px 8px;font-weight:700;max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex-shrink:1;min-width:0}' +
      '.em-bar{flex:1;min-width:90px;height:8px;background:#e9e0d0;border-radius:6px;overflow:hidden}.em-bar>i{display:block;height:100%;width:0;background:linear-gradient(90deg,#b8873a,#7a2a24);transition:width .3s}' +
      '.em-pct{font-weight:800;min-width:38px;text-align:right;font-variant-numeric:tabular-nums;flex-shrink:0}' +
      '.em-msg{position:relative;max-width:330px;font-size:11.5px;color:#6b5200;background:#fff8e8;border:1px solid #f0d9a8;border-radius:6px;padding:3px 7px;cursor:help;flex-shrink:1;min-width:0}' +
      '.em-msg-t{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.em-msg::after{content:attr(data-full);display:none;position:absolute;top:calc(100% + 8px);right:0;width:min(520px,78vw);padding:9px 11px;background:#fffdf5;border:1px solid #e8c979;border-radius:8px;box-shadow:0 8px 26px rgba(31,60,90,.18);color:#5b4700;font-size:12px;line-height:1.7;white-space:normal;word-break:break-word;z-index:1000;pointer-events:none}' +
      '.em-msg:hover::after{display:block}' +
      'body.has-motiv .tools,body.has-motiv .bar{top:56px}' +
      'html.theme-dark .em-topbar,html[data-theme="dark"] .em-topbar{background:rgba(21,27,36,.88);border-bottom-color:#2c3442;color:#e6c977}' +
      'html.theme-dark .em-stage,html[data-theme="dark"] .em-stage{background:#22303d;border-color:#33475a;color:#a8c6e0}' +
      'html.theme-dark .em-bar,html[data-theme="dark"] .em-bar{background:#263545}' +
      'html.theme-dark .em-msg,html[data-theme="dark"] .em-msg{background:#2a2618;border-color:#4a4326;color:#e0c060}' +
      'html.theme-dark .em-msg::after,html[data-theme="dark"] .em-msg::after{background:#322c1b;border-color:#6a5a2c;color:#f0cf70}' +
      '@media(max-width:1100px){.em-sec{max-width:190px}.em-stage{max-width:240px}.em-msg{max-width:240px}}' +
      '@media(max-width:800px){.em-topbar{padding:6px 10px;gap:7px}.em-sec{max-width:140px;font-size:12px}.em-stage{max-width:190px;font-size:11.5px}.em-msg{display:none}body.has-motiv .wrap{padding-top:66px}body.has-motiv .tools,body.has-motiv .bar{top:48px}}' +
      '@media print{.em-topbar{display:none!important}body.has-motiv .wrap{padding-top:24px!important}}';
    document.head.appendChild(st);
  }
  function create() {
    if (!progress()) return;
    style();
    var bar = document.createElement("div");
    bar.className = "em-topbar";
    bar.innerHTML = '<span class="em-flag">🚩</span><span class="em-sec">本页</span>' +
      '<span class="em-stage">历史人物 · 阶段</span><div class="em-bar"><i></i></div>' +
      '<span class="em-pct">0%</span><div class="em-msg" data-full=""><span class="em-msg-t">正在加载鼓励故事…</span></div>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add("has-motiv");
    refs = {
      sec: bar.querySelector(".em-sec"), stage: bar.querySelector(".em-stage"),
      pct: bar.querySelector(".em-pct"), bar: bar.querySelector(".em-bar>i"),
      msg: bar.querySelector(".em-msg")
    };
    document.addEventListener("click", schedule, true);
    document.addEventListener("change", schedule, true);
    window.addEventListener("load", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    setTimeout(schedule, 700);
    update();
  }
  document.addEventListener("DOMContentLoaded", create);
  window.EngMotiv = { update: update };
})();
