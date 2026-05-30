const input = document.getElementById('userinput');
const screen = document.getElementById('screen');

// ฟังก์ชันเพิ่มบรรทัดใหม่ในหน้าจอ
function addLine(text, className = '') {
  const div = document.createElement('div');
  div.className = 'line ' + className;
  div.textContent = text;
  screen.appendChild(div);

  // scroll ลงล่างอัตโนมัติ
  screen.scrollTop = screen.scrollHeight;
}

// ฟังก์ชันประมวลผลคำสั่ง
function handleCommand(cmd) {
  cmd = cmd.trim().toLowerCase();

  // ✅ เช็คว่าว่างเปล่าก่อนเลย
  if (cmd === '') return;

  // ✅ แสดงสิ่งที่ user พิมพ์ก่อน
  addLine('>>> ' + cmd, 'input');

  // ✅ แล้วค่อยเช็คคำสั่ง
  if (cmd === 'help') {
    addLine('คำสั่งที่ใช้ได้:', 'muted');
    addLine('  help - แสดงคำสั่ง', 'muted');
    addLine('  clear - ล้างหน้าจอ', 'muted');
    addLine('  hello - ทักทาย', 'muted');
    addLine('  date - แสดงวันที่', 'muted');

  } else if (cmd === 'clear') {
    screen.innerHTML = '';

  } else if (cmd === 'hello') {
    addLine('สวัสดีครับ!', 'white');

  } else if (cmd === 'date') {
    addLine(new Date().toString(), 'white');

  } else if (cmd === 'เมืองหลวงของไทยคืออะไร') {
    addLine('เมืองหลวงของไทยคือกรุงเทพมหานครครับ', 'white');

  } else if (cmd === '2+2เท่ากับเท่าไหร่') {
    addLine('2+2 เท่ากับ 4 ครับ', 'white');

  } else {
    addLine('ERROR: ไม่รู้จักคำสั่ง "' + cmd + '"', 'error');
    addLine('พิมพ์ "help" เพื่อดูคำสั่ง', 'muted');
  }
}

// รับ input เมื่อกด Enter
input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    handleCommand(input.value);
    input.value = '';  // ล้าง input
  }
});

// focus input อัตโนมัติ
input.focus();
