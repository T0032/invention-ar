// กติกาการประกอบสิ่งประดิษฐ์ "ตามลำดับ" (ไม่ยุ่งกับหน้าจอ จึงทดสอบแยกได้)
// การ์ด: inventor = นักประดิษฐ์, parts = ชิ้นส่วนเรียงตามลำดับที่ต้องวาง

function createAssembly(parts) {
  const seen = { inventor: false };       // ตอนนี้กล้องเห็นการ์ดใบไหนบ้าง
  parts.forEach(p => { seen[p] = false; });
  const wrong = new Set();                 // ชิ้นที่วางผิดลำดับ ต้องเอาออกแล้ววางใหม่
  let assembled = 0;                       // ประกอบไปแล้วกี่ชิ้น (0..parts.length)

  // ประกอบชิ้นถัดไปต่อเนื่อง ถ้าการ์ดของชิ้นนั้นวางอยู่และไม่ได้ถูกทำเครื่องหมายว่าผิดลำดับ
  function catchUp() {
    if (!seen.inventor) return;
    while (assembled < parts.length && seen[parts[assembled]] && !wrong.has(parts[assembled])) {
      assembled++;
    }
  }

  function found(key) {
    seen[key] = true;
    if (key !== 'inventor') {
      const i = parts.indexOf(key);
      // มีนักประดิษฐ์แล้ว แต่ชิ้นนี้มาก่อนถึงคิว = ผิดลำดับ
      if (seen.inventor && i > assembled) wrong.add(key);
    }
    catchUp();
  }

  function lost(key) {
    seen[key] = false;
    wrong.delete(key);                     // เอาออกแล้ว วางใหม่ได้
    if (key === 'inventor') {
      assembled = 0;                       // ไม่มีนักประดิษฐ์ = ไม่มีอะไรเลย
    } else {
      const i = parts.indexOf(key);
      if (i < assembled) assembled = i;    // ชิ้นนี้และชิ้นที่ต่อจากนั้นหายไป
    }
  }

  return {
    found, lost,
    get assembled() { return assembled; },
    get complete() { return assembled === parts.length; },
    get wrongParts() { return parts.filter(p => wrong.has(p)); },
    get next() { return parts[assembled] || null; },
    get seen() { return { ...seen }; },
  };
}

if (typeof module !== 'undefined') module.exports = { createAssembly };
