// 简历模板 · 可编辑与自动保存（按页面独立存储在本机浏览器 localStorage）
(function () {
  var KEY = 'clot-resume-' + location.pathname.split('/').pop();
  var SELECTORS = 'h1, h2, .intent, .contact, .contact span, .row b, .row .t, .sub, li, .tags span, .side p, .side li, .note';
  var nodes = Array.prototype.slice.call(document.querySelectorAll(SELECTORS));
  // 去重：避免父子元素同时可编辑（如 .contact 与其 span）
  nodes = nodes.filter(function (el) {
    return !nodes.some(function (other) { return other !== el && other.contains(el); });
  });

  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  var originals = nodes.map(function (el) { return el.innerHTML; });
  nodes.forEach(function (el, i) {
    if (saved[i] != null) el.innerHTML = saved[i];
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('spellcheck', 'false');
    el.classList.add('editable');
    el.addEventListener('input', function () {
      saved[i] = el.innerHTML;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      toast('已自动保存');
    });
  });

  var style = document.createElement('style');
  style.textContent =
    '.editable { outline:none; border-radius:4px; transition:background .15s; }' +
    '.editable:hover { background:rgba(47,124,246,.08); }' +
    '.editable:focus { background:rgba(47,124,246,.13); box-shadow:0 0 0 1.5px rgba(47,124,246,.55); }' +
    '.rs-toolbar { position:fixed; right:22px; bottom:22px; display:flex; gap:10px; z-index:99; font-family:"Noto Sans SC",sans-serif; }' +
    '.rs-toolbar button { border:0; cursor:pointer; padding:12px 18px; border-radius:999px; font-size:13.5px; box-shadow:0 6px 20px rgba(10,20,50,.22); }' +
    '.rs-toolbar .print { background:#17233b; color:#fff; }' +
    '.rs-toolbar .reset { background:#fff; color:#44506a; }' +
    '.rs-hint { position:fixed; left:22px; bottom:22px; z-index:99; font-family:"Noto Sans SC",sans-serif; font-size:12.5px; color:#44506a; background:rgba(255,255,255,.92); padding:9px 14px; border-radius:999px; box-shadow:0 4px 14px rgba(10,20,50,.14); }' +
    '.rs-toast { position:fixed; left:50%; bottom:26px; transform:translateX(-50%) translateY(8px); z-index:100; font-family:"Noto Sans SC",sans-serif; font-size:12.5px; color:#fff; background:rgba(23,35,59,.92); padding:8px 16px; border-radius:999px; opacity:0; pointer-events:none; transition:all .25s; }' +
    '.rs-toast.show { opacity:1; transform:translateX(-50%) translateY(0); }' +
    '@media print { .rs-toolbar, .rs-hint, .rs-toast { display:none !important; } .editable:hover, .editable:focus { background:transparent; box-shadow:none; } }';
  document.head.appendChild(style);

  // 移除模板自带的打印按钮（由工具栏统一提供）
  document.querySelectorAll('.print-btn').forEach(function (b) { b.remove(); });

  var bar = document.createElement('div');
  bar.className = 'rs-toolbar';
  bar.innerHTML = '<button class="reset" type="button">恢复示例</button><button class="print" type="button">打印 / 保存 PDF</button>';
  document.body.appendChild(bar);
  bar.querySelector('.print').addEventListener('click', function () { window.print(); });
  bar.querySelector('.reset').addEventListener('click', function () {
    if (!confirm('恢复为示例内容？你修改的内容会被清空。')) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    nodes.forEach(function (el, i) { el.innerHTML = originals[i]; });
    saved = {};
    toast('已恢复示例');
  });

  var hint = document.createElement('div');
  hint.className = 'rs-hint';
  hint.textContent = '点击任意文字即可修改 · 自动保存到本机 · 随时回来更新';
  document.body.appendChild(hint);

  var toastEl = document.createElement('div');
  toastEl.className = 'rs-toast';
  document.body.appendChild(toastEl);
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1200);
  }
})();
