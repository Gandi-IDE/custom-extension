class StarToolbox {
  getInfo() {
    return {
      id: 'startoolbox',
      name: '星星工具箱',
      color1: '#2E6BFF',
      color2: '#1F4FD8',
      color3: '#173BA6',
      blocks: [
        { opcode: 'op01_roundToN', blockType: Scratch.BlockType.REPORTER, text: '[num] 四舍五入到第 [n] 位', arguments: { num: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3.14159 }, n: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 } } },
        { opcode: 'op02_speechSpeak', blockType: Scratch.BlockType.COMMAND, text: '朗读 [text]', arguments: { text: { type: Scratch.ArgumentType.STRING, defaultValue: '你好' } } },
        { opcode: 'op03_translateText', blockType: Scratch.BlockType.REPORTER, text: '翻译 [txt] 到 [lang]', arguments: { txt: { type: Scratch.ArgumentType.STRING, defaultValue: 'hello' }, lang: { type: Scratch.ArgumentType.STRING, defaultValue: 'zh' } } },
        { opcode: 'op04_playTone', blockType: Scratch.BlockType.COMMAND, text: '播放音调 频率[f] 时长[s]秒', arguments: { f: { type: Scratch.ArgumentType.NUMBER, defaultValue: 440 }, s: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0.3 } } },
        { opcode: 'op05_textLen', blockType: Scratch.BlockType.REPORTER, text: '文字 [t] 长度', arguments: { t: { type: Scratch.ArgumentType.STRING, defaultValue: 'abc' } } },
        { opcode: 'op06_textSub', blockType: Scratch.BlockType.REPORTER, text: '文字 [t] 截取从 [s] 到 [e]', arguments: { t: { type: Scratch.ArgumentType.STRING, defaultValue: 'hello' }, s: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, e: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 } } },
        { opcode: 'op07_textReplace', blockType: Scratch.BlockType.REPORTER, text: '文字 [t] 把 [old] 替换成 [new]', arguments: { t: { type: Scratch.ArgumentType.STRING, defaultValue: 'a b c' }, old: { type: Scratch.ArgumentType.STRING, defaultValue: 'b' }, new: { type: Scratch.ArgumentType.STRING, defaultValue: 'x' } } },
        { opcode: 'op08_textFind', blockType: Scratch.BlockType.REPORTER, text: '文字 [t] 查找 [sub] 位置', arguments: { t: { type: Scratch.ArgumentType.STRING, defaultValue: 'hello' }, sub: { type: Scratch.ArgumentType.STRING, defaultValue: 'el' } } },
        { opcode: 'op09_textUpper', blockType: Scratch.BlockType.REPORTER, text: '文字 [t] 转大写', arguments: { t: { type: Scratch.ArgumentType.STRING, defaultValue: 'abc' } } },
        { opcode: 'op10_textLower', blockType: Scratch.BlockType.REPORTER, text: '文字 [t] 转小写', arguments: { t: { type: Scratch.ArgumentType.STRING, defaultValue: 'ABC' } } },
        { opcode: 'op11_toBool', blockType: Scratch.BlockType.REPORTER, text: '转为布尔值 [val]', arguments: { val: { type: Scratch.ArgumentType.STRING, defaultValue: 'true' } } },
        { opcode: 'op12_listNew', blockType: Scratch.BlockType.REPORTER, text: '新建JSON列表 元素 [e]', arguments: { e: { type: Scratch.ArgumentType.STRING, defaultValue: '1' } } },
        { opcode: 'op13_listLen', blockType: Scratch.BlockType.REPORTER, text: 'JSON列表 [jsonArr] 长度', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3]' } } },
        { opcode: 'op14_listAppend', blockType: Scratch.BlockType.REPORTER, text: 'JSON列表 [jsonArr] 追加元素 [e]', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2]' }, e: { type: Scratch.ArgumentType.STRING, defaultValue: '99' } } },
        { opcode: 'op15_listSlice', blockType: Scratch.BlockType.REPORTER, text: 'JSON列表 [jsonArr] 切片从 [s] 到 [e]', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3,4,5]' }, s: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, e: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 } } },
        { opcode: 'op16_listDelIndex', blockType: Scratch.BlockType.REPORTER, text: 'JSON列表 [jsonArr] 删除第 [pos] 项', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3]' }, pos: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 } } },
        { opcode: 'op17_listReverse', blockType: Scratch.BlockType.REPORTER, text: '反转JSON列表 [jsonArr]', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3]' } } },
        { opcode: 'op18_listSortAsc', blockType: Scratch.BlockType.REPORTER, text: '列表升序 [jsonArr]', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,1,2]' } } },
        { opcode: 'op19_listSortDesc', blockType: Scratch.BlockType.REPORTER, text: '列表降序 [jsonArr]', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,1,2]' } } },
        { opcode: 'op20_findInArray', blockType: Scratch.BlockType.REPORTER, text: '在列表json [jsonArr] 查找 [val] 位置', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[5,2,8,1]' }, val: { type: Scratch.ArgumentType.STRING, defaultValue: '8' } } },
        { opcode: 'op21_unsortedBinarySearch', blockType: Scratch.BlockType.REPORTER, text: '乱序二分查找（先排序）列表 [jsonArr] 找 [val]', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[5,2,8,1]' }, val: { type: Scratch.ArgumentType.STRING, defaultValue: '8' } } },
        { opcode: 'op22_findAscRange', blockType: Scratch.BlockType.REPORTER, text: '列表json [jsonArr] 最长非降序范围', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,2,4,3,5,5]' } } },
        { opcode: 'op23_findDescRange', blockType: Scratch.BlockType.REPORTER, text: '列表json [jsonArr] 最长非升序范围', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[5,3,3,2,4,1]' } } },
        { opcode: 'op24_maxPlatLength', blockType: Scratch.BlockType.REPORTER, text: '列表json [jsonArr] 最长平台长度', arguments: { jsonArr: { type: Scratch.ArgumentType.STRING, defaultValue: '[2,2,3,3,3,4]' } } },
        { opcode: 'op25_vec2Create', blockType: Scratch.BlockType.REPORTER, text: '二维向量 x=[x] y=[y]', arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 } } },
        { opcode: 'op26_vec2Add', blockType: Scratch.BlockType.REPORTER, text: '二维向量相加 [v1] + [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op27_vec2Sub', blockType: Scratch.BlockType.REPORTER, text: '二维向量相减 [v1] - [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op28_vec2Dot', blockType: Scratch.BlockType.REPORTER, text: '二维向量点积 [v1] · [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op29_vec2Len', blockType: Scratch.BlockType.REPORTER, text: '二维向量长度 [v]', arguments: { v: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op30_vec3Create', blockType: Scratch.BlockType.REPORTER, text: '三维向量 x=[x] y=[y] z=[z]', arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 }, z: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 } } },
        { opcode: 'op31_vec3Add', blockType: Scratch.BlockType.REPORTER, text: '三维向量相加 [v1] + [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[4,5,6]' } } },
        { opcode: 'op32_vec3Sub', blockType: Scratch.BlockType.REPORTER, text: '三维向量相减 [v1] - [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[4,5,6]' } } },
        { opcode: 'op33_vec3Dot', blockType: Scratch.BlockType.REPORTER, text: '三维向量点积 [v1] · [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,3]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[4,5,6]' } } },
        { opcode: 'op34_vec3Len', blockType: Scratch.BlockType.REPORTER, text: '三维向量长度 [v]', arguments: { v: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2,2]' } } },
        { opcode: 'op35_vec3Cross', blockType: Scratch.BlockType.REPORTER, text: '三维向量叉乘 [v1] × [v2]', arguments: { v1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,0,0]' }, v2: { type: Scratch.ArgumentType.STRING, defaultValue: '[0,1,0]' } } },
        { opcode: 'op36_multiListGet', blockType: Scratch.BlockType.REPORTER, text: '多维列表 [ml] 路径 [path] 取值', arguments: { ml: { type: Scratch.ArgumentType.STRING, defaultValue: '[[1,2],[3,4]]' }, path: { type: Scratch.ArgumentType.STRING, defaultValue: '1,2' } } },
        { opcode: 'op37_dictNew', blockType: Scratch.BlockType.REPORTER, text: '新建字典', arguments: {} },
        { opcode: 'op38_dictSet', blockType: Scratch.BlockType.REPORTER, text: '字典 [d] 设置键 [k] 值 [v]', arguments: { d: { type: Scratch.ArgumentType.STRING, defaultValue: '{}' }, k: { type: Scratch.ArgumentType.STRING, defaultValue: 'name' }, v: { type: Scratch.ArgumentType.STRING, defaultValue: 'abc' } } },
        { opcode: 'op39_dictGet', blockType: Scratch.BlockType.REPORTER, text: '字典 [d] 获取键 [k]', arguments: { d: { type: Scratch.ArgumentType.STRING, defaultValue: '{"name":"abc"}' }, k: { type: Scratch.ArgumentType.STRING, defaultValue: 'name' } } },
        { opcode: 'op40_dictDel', blockType: Scratch.BlockType.REPORTER, text: '字典 [d] 删除键 [k]', arguments: { d: { type: Scratch.ArgumentType.STRING, defaultValue: '{"name":"abc"}' }, k: { type: Scratch.ArgumentType.STRING, defaultValue: 'name' } } },
        { opcode: 'op41_compCreate', blockType: Scratch.BlockType.REPORTER, text: '复数 实部[a] 虚部[b]', arguments: { a: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 }, b: { type: Scratch.ArgumentType.NUMBER, defaultValue: 4 } } },
        { opcode: 'op42_compAdd', blockType: Scratch.BlockType.REPORTER, text: '复数相加 [c1] + [c2]', arguments: { c1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2]' }, c2: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op43_compMul', blockType: Scratch.BlockType.REPORTER, text: '复数相乘 [c1] * [c2]', arguments: { c1: { type: Scratch.ArgumentType.STRING, defaultValue: '[1,2]' }, c2: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op44_compConj', blockType: Scratch.BlockType.REPORTER, text: '复数共轭 [c]', arguments: { c: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op45_compAbs', blockType: Scratch.BlockType.REPORTER, text: '复数模长 [c]', arguments: { c: { type: Scratch.ArgumentType.STRING, defaultValue: '[3,4]' } } },
        { opcode: 'op46_solveLinear', blockType: Scratch.BlockType.REPORTER, text: '解一元一次 ax+b=0 a=[a] b=[b]', arguments: { a: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 }, b: { type: Scratch.ArgumentType.NUMBER, defaultValue: -4 } } },
        { opcode: 'op47_solveQuadratic', blockType: Scratch.BlockType.REPORTER, text: '解一元二次 ax²+bx+c=0 a=[a] b=[b] c=[c]', arguments: { a: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, b: { type: Scratch.ArgumentType.NUMBER, defaultValue: -5 }, c: { type: Scratch.ArgumentType.NUMBER, defaultValue: 6 } } },
        { opcode: 'op48_sumGeometric', blockType: Scratch.BlockType.REPORTER, text: '等比求和 首项a=[a] 公比r=[r] 项数n=[n]', arguments: { a: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, r: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 }, n: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 } } },
        { opcode: 'op49_factorial', blockType: Scratch.BlockType.REPORTER, text: '[x] 的阶乘（向下取整）', arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 } } },
        { opcode: 'op50_permutationP', blockType: Scratch.BlockType.REPORTER, text: '排列 P(n,k) n=[n] k=[k]', arguments: { n: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 }, k: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 } } },
        { opcode: 'op51_combinationC', blockType: Scratch.BlockType.REPORTER, text: '组合 C(n,k) n=[n] k=[k]', arguments: { n: { type: Scratch.ArgumentType.NUMBER, defaultValue: 5 }, k: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 } } },
        { opcode: 'op52_simplifyExpression', blockType: Scratch.BlockType.REPORTER, text: '化简表达式 [expr]（单字母整数系数）', arguments: { expr: { type: Scratch.ArgumentType.STRING, defaultValue: '3x+2y-x' } } },
        { opcode: 'op53_multiEncrypt', blockType: Scratch.BlockType.REPORTER, text: '多层加密 原文[raw] 密钥[key] 层数[times]', arguments: { raw: { type: Scratch.ArgumentType.STRING, defaultValue: '你好' }, key: { type: Scratch.ArgumentType.STRING, defaultValue: 'key' }, times: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 } } },
        { opcode: 'op54_multiDecrypt', blockType: Scratch.BlockType.REPORTER, text: '多层解密 密文[cipher] 密钥[key] 层数[times]', arguments: { cipher: { type: Scratch.ArgumentType.STRING, defaultValue: '' }, key: { type: Scratch.ArgumentType.STRING, defaultValue: 'key' }, times: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 } } }
      ]
    };
  }

  parseJson(str) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return null;
    }
  }

  safeArr(arr) {
    if (Array.isArray(arr)) {
      return arr;
    } else {
      return [];
    }
  }

  op01_roundToN({ num, n }) {
    const numberVal = Number(num);
    const digitVal = Number(n);
    const power = Math.pow(10, digitVal);
    return Math.round(numberVal * power) / power;
  }

  op02_speechSpeak({ text }) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utter);
  }

  async op03_translateText({ txt, lang }) {
    const controller = new AbortController();
    const timeoutTimer = setTimeout(() => {
      controller.abort();
    }, 4000);
    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(txt)}&langpair=auto|${lang}`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutTimer);
      const data = await response.json();
      return data.responseData?.translatedText ?? "翻译接口无结果";
    } catch (error) {
      clearTimeout(timeoutTimer);
      return "翻译失败";
    }
  }

  op04_playTone({ f, s }) {
    try {
      if (!this._audioCtx) {
        this._audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = this._audioCtx;
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.frequency.value = Number(f);
      oscillator.type = "sine";
      gainNode.gain.value = 0.25;
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + Number(s));
    } catch (e) {
      return;
    }
  }

  op05_textLen({ t }) {
    return String(t).length;
  }

  op06_textSub({ t, s, e }) {
    const str = String(t);
    const startIndex = Math.max(0, Number(s) - 1);
    const endIndex = Number(e);
    return str.slice(startIndex, endIndex);
  }

  op07_textReplace({ t, old, new: rep }) {
    const sourceStr = String(t);
    const oldStr = String(old);
    const newStr = String(rep);
    if (oldStr === "") return sourceStr;
    return sourceStr.split(oldStr).join(newStr);
  }

  op08_textFind({ t, sub }) {
    const sourceStr = String(t);
    const subStr = String(sub);
    const index = sourceStr.indexOf(subStr);
    return index === -1 ? 0 : index + 1;
  }

  op09_textUpper({ t }) {
    return String(t).toUpperCase();
  }

  op10_textLower({ t }) {
    return String(t).toLowerCase();
  }

  op11_toBool({ val }) {
    const raw = String(val).trim().toLowerCase();
    return raw === "true" || raw === "1" || raw === "yes";
  }

  op12_listNew({ e }) {
    return JSON.stringify([e]);
  }

  op13_listLen({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    return arr.length;
  }

  op14_listAppend({ jsonArr, e }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    arr.push(e);
    return JSON.stringify(arr);
  }

  op15_listSlice({ jsonArr, s, e }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const start = Math.max(0, Number(s) - 1);
    const end = Number(e);
    return JSON.stringify(arr.slice(start, end));
  }

  op16_listDelIndex({ jsonArr, pos }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const idx = Number(pos) - 1;
    if (idx >= 0 && idx < arr.length) {
      arr.splice(idx, 1);
    }
    return JSON.stringify(arr);
  }

  op17_listReverse({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const copy = [...arr];
    copy.reverse();
    return JSON.stringify(copy);
  }

  op18_listSortAsc({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const copy = [...arr];
    copy.sort((a, b) => {
      const na = Number(a);
      const nb = Number(b);
      return (Number.isFinite(na) ? na : 0) - (Number.isFinite(nb) ? nb : 0);
    });
    return JSON.stringify(copy);
  }

  op19_listSortDesc({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const copy = [...arr];
    copy.sort((a, b) => {
      const na = Number(a);
      const nb = Number(b);
      return (Number.isFinite(nb) ? nb : 0) - (Number.isFinite(na) ? na : 0);
    });
    return JSON.stringify(copy);
  }

  op20_findInArray({ jsonArr, val }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const targetStr = String(val);
    const foundIdx = arr.findIndex((v) => String(v) === targetStr);
    return foundIdx === -1 ? 0 : foundIdx + 1;
  }

  op21_unsortedBinarySearch({ jsonArr, val }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    const targetStr = String(val);
    const indexedArray = arr.map((v, i) => ({ v: String(v), originalIndex: i }));
    indexedArray.sort((a, b) => a.v.localeCompare(b.v));
    let left = 0;
    let right = indexedArray.length - 1;
    while (left <= right) {
      const mid = (left + right) >> 1;
      const cmpResult = indexedArray[mid].v.localeCompare(targetStr);
      if (cmpResult === 0) {
        return indexedArray[mid].originalIndex + 1;
      } else if (cmpResult < 0) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return 0;
  }

  op22_findAscRange({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    if (arr.length === 0) return "[]";
    let bestL = 0;
    let bestR = 0;
    let curL = 0;
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] >= arr[i - 1]) continue;
      if (i - 1 - curL > bestR - bestL) {
        bestL = curL;
        bestR = i - 1;
      }
      curL = i;
    }
    if (arr.length - 1 - curL > bestR - bestL) {
      bestL = curL;
      bestR = arr.length - 1;
    }
    return JSON.stringify([bestL + 1, bestR + 1]);
  }

  op23_findDescRange({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    if (arr.length === 0) return "[]";
    let bestL = 0;
    let bestR = 0;
    let curL = 0;
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] <= arr[i - 1]) continue;
      if (i - 1 - curL > bestR - bestL) {
        bestL = curL;
        bestR = i - 1;
      }
      curL = i;
    }
    if (arr.length - 1 - curL > bestR - bestL) {
      bestL = curL;
      bestR = arr.length - 1;
    }
    return JSON.stringify([bestL + 1, bestR + 1]);
  }

  op24_maxPlatLength({ jsonArr }) {
    const arr = this.safeArr(this.parseJson(jsonArr));
    if (arr.length === 0) return 0;
    let maxLen = 1;
    let currentLen = 1;
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] === arr[i - 1]) {
        currentLen++;
      } else {
        currentLen = 1;
      }
      if (currentLen > maxLen) {
        maxLen = currentLen;
      }
    }
    return maxLen;
  }

  op25_vec2Create({ x, y }) {
    return JSON.stringify([Number(x), Number(y)]);
  }

  op26_vec2Add({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0];
    const b = this.parseJson(v2) ?? [0, 0];
    return JSON.stringify([a[0] + b[0], a[1] + b[1]]);
  }

  op27_vec2Sub({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0];
    const b = this.parseJson(v2) ?? [0, 0];
    return JSON.stringify([a[0] - b[0], a[1] - b[1]]);
  }

  op28_vec2Dot({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0];
    const b = this.parseJson(v2) ?? [0, 0];
    return a[0] * b[0] + a[1] * b[1];
  }

  op29_vec2Len({ v }) {
    const a = this.parseJson(v) ?? [0, 0];
    return Math.hypot(a[0], a[1]);
  }

  op30_vec3Create({ x, y, z }) {
    return JSON.stringify([Number(x), Number(y), Number(z)]);
  }

  op31_vec3Add({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0, 0];
    const b = this.parseJson(v2) ?? [0, 0, 0];
    return JSON.stringify([a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
  }

  op32_vec3Sub({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0, 0];
    const b = this.parseJson(v2) ?? [0, 0, 0];
    return JSON.stringify([a[0] - b[0], a[1] - b[1], a[2] - b[2]]);
  }

  op33_vec3Dot({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0, 0];
    const b = this.parseJson(v2) ?? [0, 0, 0];
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  op34_vec3Len({ v }) {
    const a = this.parseJson(v) ?? [0, 0, 0];
    return Math.hypot(a[0], a[1], a[2]);
  }

  op35_vec3Cross({ v1, v2 }) {
    const a = this.parseJson(v1) ?? [0, 0, 0];
    const b = this.parseJson(v2) ?? [0, 0, 0];
    const x = a[1] * b[2] - a[2] * b[1];
    const y = a[2] * b[0] - a[0] * b[2];
    const z = a[0] * b[1] - a[1] * b[0];
    return JSON.stringify([x, y, z]);
  }

  op36_multiListGet({ ml, path }) {
    let data = this.parseJson(ml);
    if (!path || String(path).trim() === "") return JSON.stringify(data);
    const pathParts = String(path).split(",").map(Number);
    for (const p of pathParts) {
      if (data === null || data === undefined) break;
      data = data[p - 1];
    }
    return JSON.stringify(data);
  }

  op37_dictNew() {
    return "{}";
  }

  op38_dictSet({ d, k, v }) {
    const obj = this.parseJson(d) ?? {};
    obj[String(k)] = v;
    return JSON.stringify(obj);
  }

  op39_dictGet({ d, k }) {
    const obj = this.parseJson(d) ?? {};
    return obj[String(k)] ?? "";
  }

  op40_dictDel({ d, k }) {
    const obj = this.parseJson(d) ?? {};
    delete obj[String(k)];
    return JSON.stringify(obj);
  }

  op41_compCreate({ a, b }) {
    return JSON.stringify([Number(a), Number(b)]);
  }

  op42_compAdd({ c1, c2 }) {
    const a = this.parseJson(c1) ?? [0, 0];
    const b = this.parseJson(c2) ?? [0, 0];
    return JSON.stringify([a[0] + b[0], a[1] + b[1]]);
  }

  op43_compMul({ c1, c2 }) {
    const a = this.parseJson(c1) ?? [0, 0];
    const b = this.parseJson(c2) ?? [0, 0];
    const re = a[0] * b[0] - a[1] * b[1];
    const im = a[0] * b[1] + a[1] * b[0];
    return JSON.stringify([re, im]);
  }

  op44_compConj({ c }) {
    const a = this.parseJson(c) ?? [0, 0];
    return JSON.stringify([a[0], -a[1]]);
  }

  op45_compAbs({ c }) {
    const a = this.parseJson(c) ?? [0, 0];
    return Math.hypot(a[0], a[1]);
  }

  op46_solveLinear({ a, b }) {
    const A = Number(a);
    const B = Number(b);
    if (A === 0) {
      if (B === 0) {
        return "无数解";
      } else {
        return "无解";
      }
    }
    return (-B / A).toString();
  }

  op47_solveQuadratic({ a, b, c }) {
    const A = Number(a);
    const B = Number(b);
    const C = Number(c);
    if (A === 0) {
      return this.op46_solveLinear({ a: B, b: C });
    }
    const delta = B * B - 4 * A * C;
    if (delta < 0) {
      return "无实数解";
    }
    const sqrtD = Math.sqrt(delta);
    const x1 = (-B - sqrtD) / (2 * A);
    const x2 = (-B + sqrtD) / (2 * A);
    if (x1 === x2) {
      return x1.toString();
    } else {
      return `${x1},${x2}`;
    }
  }

  op48_sumGeometric({ a, r, n }) {
    const A = Number(a);
    const R = Number(r);
    const N = Number(n);
    if (R === 1) {
      return A * N;
    }
    return A * (Math.pow(R, N) - 1) / (R - 1);
  }

  op49_factorial({ x }) {
    const val = Math.floor(Number(x));
    if (val < 0) {
      return "错误";
    }
    if (val > 1000) {
      return "过大";
    }
    let res = 1n;
    for (let i = 2n; i <= BigInt(val); i++) {
      res *= i;
    }
    return res.toString();
  }

  op50_permutationP({ n, k }) {
    let N = BigInt(Math.floor(Number(n)));
    let K = BigInt(Math.floor(Number(k)));
    if (K < 0n || N < 0n || K > N) {
      return "0";
    }
    if (N > 1000n || K > 1000n) {
      return "过大";
    }
    let result = 1n;
    for (let i = 0n; i < K; i++) {
      result *= N - i;
    }
    return result.toString();
  }

  op51_combinationC({ n, k }) {
    let N = BigInt(Math.floor(Number(n)));
    let K = BigInt(Math.floor(Number(k)));
    if (K < 0n || N < 0n || K > N) {
      return "0";
    }
    if (N > 1000n || K > 1000n) {
      return "过大";
    }
    if (K > N / 2n) {
      K = N - K;
    }
    let up = 1n;
    let down = 1n;
    for (let i = 1n; i <= K; i++) {
      up *= N - K + i;
      down *= i;
    }
    return (up / down).toString();
  }

  op52_simplifyExpression({ expr }) {
    try {
      const clean = expr.replace(/\s/g, "");
      const termList = clean.match(/[+-]?[^+-]+/g) || [];
      const varMap = {};
      for (const term of termList) {
        const match = term.match(/^([+-]?\d*)?([a-zA-Z])?$/);
        if (!match) return "含不支持的项";
        let coeStr = match[1];
        const varName = match[2];
        if (!varName) continue;
        if (coeStr === "" || coeStr === "+") coeStr = "1";
        if (coeStr === "-") coeStr = "-1";
        varMap[varName] = (BigInt(varMap[varName] || 0n)) + BigInt(coeStr);
      }
      const outputParts = [];
      for (const v in varMap) {
        const c = varMap[v];
        if (c === 0n) continue;
        if (c === 1n) {
          outputParts.push(v);
        } else if (c === -1n) {
          outputParts.push("-" + v);
        } else {
          outputParts.push(c + v);
        }
      }
      if (outputParts.length === 0) return "0";
      return outputParts.join("+").replace(/\+-/, "-");
    } catch (err) {
      return "化简失败";
    }
  }

  simpleXor(str, key) {
    const realKey = key || "defaultkey";
    let out = "";
    for (let i = 0; i < str.length; i++) {
      out += String.fromCharCode(str.charCodeAt(i) ^ realKey.charCodeAt(i % realKey.length));
    }
    return btoa(unescape(encodeURIComponent(out)));
  }

  simpleXorRev(str, key) {
    try {
      const raw = decodeURIComponent(escape(atob(str)));
      const realKey = key || "defaultkey";
      let out = "";
      for (let i = 0; i < raw.length; i++) {
        out += String.fromCharCode(raw.charCodeAt(i) ^ realKey.charCodeAt(i % realKey.length));
      }
      return out;
    } catch (err) {
      return "解密失败";
    }
  }

  op53_multiEncrypt({ raw, key, times }) {
    let s = raw;
    const t = Math.max(1, Math.min(100, Math.floor(Number(times)) || 1));
    for (let i = 0; i < t; i++) {
      s = this.simpleXor(s, key);
    }
    return s;
  }

  op54_multiDecrypt({ cipher, key, times }) {
    let s = cipher;
    const t = Math.max(1, Math.min(100, Math.floor(Number(times)) || 1));
    for (let i = 0; i < t; i++) {
      s = this.simpleXorRev(s, key);
    }
    return s;
  }
}

Scratch.extensions.register(new StarToolbox());
