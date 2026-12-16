// สิ่งประดิษฐ์เปลี่ยนโลก · นักประดิษฐ์ 3 คน แต่ละคนประกอบสิ่งประดิษฐ์ 3 ชิ้นตามลำดับ
{
  // ===== ข้อมูล (แก้ข้อความได้ที่นี่) =====
  const INVENTORS = {
    edison: {
      name: 'เอดิสัน', thing: 'หลอดไฟ', model: 'bulb',
      parts: ['filament', 'glass', 'battery'],
      intro: '"ช่วยฉันประกอบหลอดไฟหน่อย!"',
      blurb: 'ก่อนมีหลอดไฟ ผู้คนใช้เทียนและตะเกียงน้ำมันซึ่งมืดและเสี่ยงไฟไหม้',
      done: '💡 แสงสว่างแห่งยุค!',
      doneExplain: 'ไฟฟ้าจากแบตเตอรี่ไหลผ่านไส้หลอดจนร้อนจัดและเปล่งแสง โดยมีกระเปาะสุญญากาศกันไม่ให้ไส้ไหม้',
      explain: {
        filament: 'ไส้หลอด: เส้นใยคาร์บอนบาง ๆ เมื่อไฟฟ้าไหลผ่านจะร้อนจัดจนเปล่งแสง',
        glass: 'กระเปาะแก้ว: สูบอากาศออกจนเกือบเป็นสุญญากาศ ไม่มีออกซิเจน ไส้หลอดจึงไม่ไหม้',
        battery: 'แบตเตอรี่: แหล่งจ่ายไฟฟ้า ทำให้กระแสไหลผ่านไส้หลอดครบวงจร',
      },
      warn: { glass: { 0: 'ใส่ไส้หลอดก่อน แล้วค่อยครอบแก้ว' },
              battery: { 0: 'ยังไม่มีไส้หลอด ไฟช็อตที่ขั้วหลอด!', 1: 'ยังไม่ได้ครอบแก้ว ไส้หลอดไหม้แล้ว!' } },
      info: { title: '💡 หลอดไฟ', meta: 'โทมัส เอดิสัน · ค.ศ. 1879 · สหรัฐอเมริกา',
              text: 'หลอดไฟไส้คาร์บอนที่ส่องสว่างได้นานหลายชั่วโมง ทำให้บ้านเรือนมีแสงสว่างจากไฟฟ้าใช้ทุกคืน',
              how: 'ไฟฟ้า → ไหลผ่านไส้คาร์บอนที่ต้านกระแสไฟ → ไส้ร้อนจัดจนเรืองแสง · กระเปาะสุญญากาศไม่มีออกซิเจน ไส้จึงไม่ลุกไหม้',
              facts: ['หลอดที่ทดสอบสำเร็จเมื่อ ต.ค. 1879 ใช้ไส้ด้ายฝ้ายเผาเป็นคาร์บอน ส่องได้ราว 13–14 ชั่วโมง',
                      'ต่อมาทีมของเอดิสันเปลี่ยนเป็นไส้ไม้ไผ่เผา ใช้งานได้นานกว่า 1,000 ชั่วโมง',
                      'ทีมทดลองวัสดุทำไส้หลอดหลายพันชนิด กว่าจะพบวัสดุที่ใช้ได้จริง'] },
      about: { title: '👨‍🔬 โทมัส เอดิสัน', meta: 'นักประดิษฐ์ชาวอเมริกัน · ค.ศ. 1847–1931',
               text: 'มีคำพูดที่มักอ้างถึงเขาว่า "อัจฉริยะคือแรงบันดาลใจ 1% และหยาดเหงื่อ 99%"',
               facts: ['จดสิทธิบัตรในสหรัฐฯ ถึง 1,093 ฉบับ',
                       'ตั้งห้องทดลองที่เมนโลพาร์ก จนได้ฉายาว่า "พ่อมดแห่งเมนโลพาร์ก"',
                       'ผลงานอื่นที่ดัง: เครื่องเล่นแผ่นเสียง (โฟโนกราฟ) และกล้องถ่ายภาพยนตร์ยุคแรก'] },
    },
    bell: {
      name: 'เบลล์', thing: 'โทรศัพท์', model: 'phone',
      parts: ['mouthpiece', 'earpiece', 'wire'],
      intro: '"ช่วยผมประกอบโทรศัพท์หน่อย!"',
      blurb: 'ก่อนมีโทรศัพท์ ส่งข่าวทางไกลได้ด้วยโทรเลข ซึ่งส่งได้แค่รหัสจุด-ขีด ไม่ใช่เสียงพูด',
      done: '☎️ กริ๊ง! โทรศัพท์ใช้ได้แล้ว',
      doneExplain: 'เสียงพูดทำให้ปากพูดสั่น กลายเป็นสัญญาณไฟฟ้าวิ่งตามสาย แล้วหูฟังเปลี่ยนกลับเป็นเสียง',
      explain: {
        mouthpiece: 'ปากพูด (ตัวส่ง): แผ่นบาง ๆ สั่นตามเสียงพูด แล้วเปลี่ยนการสั่นเป็นสัญญาณไฟฟ้า',
        earpiece: 'หูฟัง (ตัวรับ): เปลี่ยนสัญญาณไฟฟ้ากลับเป็นการสั่น เราจึงได้ยินเป็นเสียง',
        wire: 'สายไฟ: พาสัญญาณไฟฟ้าวิ่งจากปากพูดไปถึงหูฟัง',
      },
      warn: { earpiece: { 0: 'ติดปากพูดก่อน จะได้มีเสียงส่งไป' },
              wire: { 0: 'ยังไม่มีปากพูดกับหูฟัง ไฟช็อตแล้ว!', 1: 'ยังไม่มีหูฟัง ต่อสายไปไฟช็อตเปล่า ๆ!' } },
      info: { title: '☎️ โทรศัพท์', meta: 'อเล็กซานเดอร์ เกรแฮม เบลล์ · ค.ศ. 1876',
              text: 'ส่งเสียงพูดผ่านสายไฟได้เป็นครั้งแรก ทำให้คนที่อยู่ไกลกันคุยกันได้ทันที',
              how: 'เสียงพูด → แผ่นในปากพูดสั่น → กลายเป็นสัญญาณไฟฟ้า → วิ่งตามสาย → หูฟังสั่นตาม → ได้ยินเป็นเสียง',
              facts: ['เบลล์ได้รับสิทธิบัตรโทรศัพท์เมื่อ 7 มี.ค. 1876',
                      'อีก 3 วันต่อมา เขาพูดผ่านโทรศัพท์เรียกผู้ช่วยว่า "คุณวัตสัน มาที่นี่หน่อย ผมอยากพบคุณ"',
                      'ปีต่อมา (1877) มีการตั้งบริษัทโทรศัพท์เบลล์ขึ้น'] },
      about: { title: '🧔 อเล็กซานเดอร์ เกรแฮม เบลล์', meta: 'เกิดที่สกอตแลนด์ ย้ายไปอยู่อเมริกาเหนือ · ค.ศ. 1847–1922',
               text: 'เบลล์เป็นครูสอนคนหูหนวก แม่และภรรยาของเขาก็สูญเสียการได้ยิน เขาจึงสนใจเรื่องเสียงมาตลอดชีวิต',
               facts: ['เกิดปีเดียวกับเอดิสัน คือ ค.ศ. 1847',
                       'หน่วยวัดความดังของเสียง "เดซิเบล" ตั้งชื่อเป็นเกียรติแก่เบลล์'] },
    },
    wright: {
      name: 'พี่น้องไรท์', thing: 'เครื่องบิน', model: 'plane',
      parts: ['wings', 'engine', 'propeller'],
      intro: '"ช่วยเราประกอบเครื่องบินหน่อย!"',
      blurb: 'ก่อนปี 1903 คนบินได้แค่ด้วยบอลลูนหรือเครื่องร่อน ซึ่งบังคับทิศทางเองแทบไม่ได้',
      done: '✈️ บินได้แล้ว!',
      doneExplain: 'ใบพัดดันเครื่องบินไปข้างหน้า อากาศที่ไหลผ่านปีกสร้างแรงยกให้ลอยขึ้น',
      explain: {
        wings: 'ปีก: สร้างแรงยกเมื่ออากาศไหลผ่าน และบิดปลายปีกได้ (wing warping) เพื่อเอียงเลี้ยว',
        engine: 'เครื่องยนต์: เครื่องยนต์เบนซินที่สร้างเองร่วมกับช่างชาร์ลี เทย์เลอร์ แรงราว 12 แรงม้า',
        propeller: 'ใบพัด: ใบพัดคู่หมุนสวนทางกัน ผลักอากาศไปข้างหลัง ให้เครื่องบินพุ่งไปข้างหน้า',
      },
      warn: { engine: { 0: 'ต้องมีปีกก่อน เครื่องยนต์จะได้มีที่ติด' },
              propeller: { 0: 'ยังไม่มีปีกกับเครื่องยนต์ ควันขึ้นแล้ว!', 1: 'ยังไม่มีเครื่องยนต์ ใบพัดหมุนไม่ได้!' } },
      info: { title: '✈️ เครื่องบิน', meta: 'วิลเบอร์และออร์วิลล์ ไรท์ · 17 ธ.ค. 1903 · คิตตีฮอว์ก สหรัฐอเมริกา',
              text: 'บินได้ด้วยเครื่องยนต์และบังคับทิศทางได้เป็นครั้งแรก เที่ยวแรกบินนาน 12 วินาที ไกลประมาณ 37 เมตร',
              how: 'เครื่องยนต์หมุนใบพัด → ใบพัดดันเครื่องบินไปข้างหน้า → อากาศไหลผ่านปีกเกิดแรงยก → นักบินบิดปลายปีกและขยับหางเพื่อบังคับทิศ',
              facts: ['วันนั้นบินทั้งหมด 4 เที่ยว เที่ยวที่ไกลที่สุดวิลเบอร์บินได้ 59 วินาที ราว 260 เมตร',
                      'ทั้งคู่สร้างอุโมงค์ลมขนาดเล็กไว้ทดลองรูปทรงปีกราว 200 แบบ',
                      'เครื่องบินลำนี้ชื่อ "ไรท์ฟลายเออร์" (Wright Flyer)'] },
      about: { title: '👬 พี่น้องไรท์', meta: 'วิลเบอร์ (1867–1912) · ออร์วิลล์ (1871–1948) · ชาวอเมริกัน',
               text: 'ก่อนสร้างเครื่องบิน สองพี่น้องเปิดร้านขายและซ่อมจักรยาน และออร์วิลล์เป็นคนขับเที่ยวบินแรก',
               facts: ['ทั้งคู่ทดลองเครื่องร่อนอยู่หลายปีก่อนติดเครื่องยนต์',
                       'ความรู้เรื่องโซ่และเฟืองจากร้านจักรยาน ถูกนำมาใช้ขับใบพัดของเครื่องบิน'] },
    },
  };
  const PART_NAMES = {
    filament: 'ไส้หลอด', glass: 'กระเปาะแก้ว', battery: 'แบตเตอรี่',
    mouthpiece: 'ปากพูด', earpiece: 'หูฟัง', wire: 'สายไฟ',
    wings: 'ปีก', engine: 'เครื่องยนต์', propeller: 'ใบพัด',
  };
  const CONFETTI = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#ffffff'];

  const $ = s => document.querySelector(s);

  // ===== เอฟเฟกต์ตอนประกอบเสร็จ (true) / ยังไม่เสร็จ (false) =====
  const EFFECTS = {
    edison(on) {
      $('#bulb-glow').setAttribute('visible', on);
      glow($('#part-filament'), /^coil/, on ? '#ffaa22' : '#000000');   // ขดไส้หลอดเรืองแสง
      glow($('#part-glass'), /^shell/, on ? '#8a7a40' : '#000000');     // แก้วเรืองแสงอ่อน ๆ
    },
    bell(on) {
      const phone = $('#phone');
      $('#phone-ring').setAttribute('visible', on);
      if (on) phone.setAttribute('animation__ring', { property: 'rotation', from: '0 0 -3', to: '0 0 3', dur: 90, dir: 'alternate', loop: true });
      else { phone.removeAttribute('animation__ring'); phone.setAttribute('rotation', '0 0 0'); }
    },
    wright(on) {
      const plane = $('#plane');
      document.querySelectorAll('.prop').forEach(p => {
        if (on) p.setAttribute('animation__spin', { property: 'rotation', from: '0 0 0', to: '0 0 360', dur: 250, loop: true, easing: 'linear' });
        else { p.removeAttribute('animation__spin'); p.setAttribute('rotation', '0 0 0'); }
      });
      if (on) plane.setAttribute('animation__fly', { property: 'position', from: '0 0 0', to: '0 0.6 0.4', dur: 1600, dir: 'alternate', loop: true, easing: 'easeInOutSine' });
      else { plane.removeAttribute('animation__fly'); plane.setAttribute('position', '0 0 0'); }
    },
  };

  // ===== เอฟเฟกต์ตอนวางผิดลำดับ: ไฟลุก / ไฟช็อต / ควัน =====
  const TROUBLE = {
    edison(on, assembled) {   // มีไส้หลอดแล้ว → ไส้หลอดไฟลุก · ยังไม่มี → ควันที่ขั้วหลอด
      $('#fire-edison').setAttribute('visible', on && assembled >= 1);
      $('#smoke-edison').setAttribute('visible', on && assembled < 1);
    },
    bell(on) { $('#sparks-bell').setAttribute('visible', on); },
    wright(on) {
      $('#smoke-wright').setAttribute('visible', on);
      const plane = $('#plane');
      if (on) plane.setAttribute('animation__wobble', { property: 'rotation', from: '0 0 -4', to: '0 0 4', dur: 120, dir: 'alternate', loop: true });
      else { plane.removeAttribute('animation__wobble'); plane.setAttribute('rotation', '0 0 0'); }
    },
  };

  // ทำให้ชิ้นในโมเดล .glb ที่ชื่อตรงกับ pattern เรืองแสง
  function glow(el, pattern, color) {
    const apply = () => el.object3D.traverse(o => {
      if (o.isMesh && pattern.test(o.name) && o.material.emissive) o.material.emissive.set(color);
    });
    if (el.getObject3D('mesh')) apply(); else el.addEventListener('model-loaded', apply, { once: true });
  }
  // ชิ้นส่วนจาง (โมเดลเดียว หรือกลุ่มที่มีหลายโมเดลข้างใน เช่น ใบพัด 2 ใบ)
  function setFaded(part, on) {
    const el = $('#part-' + part);
    (el.hasAttribute('fade') ? [el] : el.querySelectorAll('[fade]')).forEach(e => e.setAttribute('fade', 'on', on));
  }
  function pop(part) {
    const el = $('#part-' + part), cross = $('#cross-' + part);
    el.removeAttribute('animation__pop');
    el.setAttribute('animation__pop', { property: 'scale', from: '0.3 0.3 0.3', to: '1 1 1', dur: 700, easing: 'easeOutElastic' });
    FX.burst(cross.parentNode, cross.object3D.position, cross.getAttribute('fx-cross').size * 1.6, ['#fff6a0', '#ffd166', '#ffffff'], 10);
  }

  // ===== ตัวเกม =====
  const scene = $('a-scene');
  const message = $('#message');
  const stepText = $('#step');
  const explain = $('#explain');
  const info = $('#info');

  const games = {};          // แต่ละคนมีลำดับการประกอบของตัวเอง
  const owner = {};          // ชิ้นส่วน → เจ้าของ
  const partSeen = {};       // กล้องเห็นการ์ดชิ้นส่วนไหนบ้าง
  const prev = {};           // สถานะก่อนหน้า ใช้ดูว่าเพิ่งเกิดอะไรขึ้น (เพื่อเล่นเอฟเฟกต์/เสียง)
  let active = null;         // นักประดิษฐ์ที่กำลังเล่นอยู่ (การ์ดล่าสุดที่เห็น)
  for (const [id, inv] of Object.entries(INVENTORS)) {
    games[id] = createAssembly(inv.parts);
    inv.parts.forEach(p => { owner[p] = id; partSeen[p] = false; });
    prev[id] = { assembled: 0, wrong: [], complete: false };
  }
  const inventorSeen = id => games[id].seen.inventor;

  function showInfo(card) {
    $('#info-title').textContent = card.title;
    $('#info-meta').textContent = card.meta;
    $('#info-text').textContent = card.text;
    $('#info-how').textContent = card.how || '';
    $('#info-how-title').hidden = $('#info-how').hidden = !card.how;
    const ul = $('#info-facts');
    ul.innerHTML = '';
    (card.facts || []).forEach(f => { const li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
    $('#info-facts-title').hidden = ul.hidden = !(card.facts || []).length;
    info.scrollTop = 0;
    info.classList.add('show');
  }
  info.addEventListener('click', () => info.classList.remove('show'));

  function warnText(id, part, n) {
    const inv = INVENTORS[id];
    const i = inv.parts.indexOf(part);
    const why = i === n ? 'ถึงคิว' + PART_NAMES[part] + 'แล้ว' : (inv.warn[part]?.[n] || 'วางผิดลำดับ');
    return '⚠️ ' + why + ' · เอาการ์ด' + PART_NAMES[part] + 'ออกแล้ววางใหม่';
  }

  // เล่นเอฟเฟกต์เมื่อสถานะเปลี่ยน (ประกอบเพิ่ม / วางผิด / ครบ)
  function playChanges(id) {
    const inv = INVENTORS[id], g = games[id], was = prev[id];
    if (g.assembled > was.assembled) {
      inv.parts.slice(was.assembled, g.assembled).forEach(pop);
      if (!g.complete) FX.sound('ok');
    }
    if (g.wrongParts.some(p => !was.wrong.includes(p))) FX.sound('wrong');
    if (g.complete && !was.complete) {
      const box = $('#' + inv.model);
      FX.burst(box, { x: 0, y: id === 'edison' ? 0.3 : 0.7, z: 0.1 }, id === 'edison' ? 0.25 : 0.8, CONFETTI, 24);
      FX.sound('done');
    }
    prev[id] = { assembled: g.assembled, wrong: g.wrongParts, complete: g.complete };
  }

  function render() {
    // ชิ้นส่วนที่ไม่ใช่ของคนบนโต๊ะ (เจ้าของไม่อยู่ แต่มีนักประดิษฐ์คนอื่นอยู่)
    const anyInventor = Object.keys(INVENTORS).some(inventorSeen);
    const foreign = Object.keys(partSeen).filter(p => partSeen[p] && !inventorSeen(owner[p]) && anyInventor);

    // ฉาก 3D + วงแหวนบนการ์ดชิ้นส่วน
    for (const [id, inv] of Object.entries(INVENTORS)) {
      const g = games[id], wrong = g.wrongParts;
      inv.parts.forEach((p, i) => {
        const isWrong = wrong.includes(p);
        $('#part-' + p).setAttribute('visible', i < g.assembled || isWrong);   // ชิ้นที่ผิดโผล่แบบจาง ๆ
        setFaded(p, isWrong);
        $('#cross-' + p).setAttribute('visible', isWrong);
        const bad = isWrong || foreign.includes(p);
        $('#ring-' + p).setAttribute('material', 'color', bad ? '#c62828' : '#1f9d6b');
      });
      TROUBLE[id](wrong.length > 0, g.assembled);
      if (prev[id].complete !== g.complete) {
        EFFECTS[id](g.complete);
        $('#' + id).setAttribute('cheer', 'on', g.complete);    // ยกแขนดีใจ
      }
      playChanges(id);
    }

    // เลือกคนที่แสดงในแถบด้านบน
    if (!active || !inventorSeen(active)) active = Object.keys(INVENTORS).find(inventorSeen) || null;
    const chips = $('#chips');
    message.className = '';
    explain.classList.remove('show');
    if (!active) {
      chips.textContent = '';
      const loose = Object.keys(partSeen).find(p => partSeen[p]);
      message.textContent = loose
        ? 'การ์ด' + PART_NAMES[loose] + 'เป็นของ' + INVENTORS[owner[loose]].name + ' · ส่องการ์ด' + INVENTORS[owner[loose]].name + 'ด้วย'
        : 'ส่องการ์ดนักประดิษฐ์เพื่อเริ่ม: เอดิสัน · เบลล์ · พี่น้องไรท์';
      stepText.textContent = '';
      info.classList.remove('show');
      return;
    }

    const inv = INVENTORS[active], g = games[active], n = g.assembled, wrong = g.wrongParts;
    chips.innerHTML = '';
    for (const key of ['inventor', ...inv.parts]) {
      const c = document.createElement('span');
      c.className = 'chip';
      c.textContent = key === 'inventor' ? inv.name : PART_NAMES[key];
      const seen = key === 'inventor' || partSeen[key];
      if (wrong.includes(key)) c.classList.add('bad'); else if (seen) c.classList.add('on');
      chips.appendChild(c);
    }
    const stray = foreign.find(p => owner[p] !== active);
    let note = '';
    if (stray) {
      message.className = 'warn';
      message.textContent = '⚠️ การ์ด' + PART_NAMES[stray] + 'เป็นของ' + INVENTORS[owner[stray]].name + ' ไม่ใช่ของ' + inv.name;
    } else if (wrong.length) {
      message.className = 'warn';
      message.textContent = warnText(active, wrong[0], n);
      note = '🔎 ต้องวาง' + PART_NAMES[g.next] + 'ก่อน · ' + inv.explain[g.next];
    } else if (g.complete) {
      message.className = 'done';
      message.textContent = inv.done + ' แตะ' + inv.thing + 'เพื่อดูข้อมูล';
      note = '⚙️ ' + inv.doneExplain;
    } else if (n === 0) {
      message.textContent = inv.intro + ' · วางชิ้นส่วนแรก: ' + PART_NAMES[g.next];
      note = '📜 ' + inv.blurb;
    } else {
      message.textContent = '✅ ประกอบ' + PART_NAMES[inv.parts[n - 1]] + 'แล้ว · ต่อไป: ' + PART_NAMES[g.next];
      note = '🔎 ' + inv.explain[inv.parts[n - 1]];
    }
    if (note) { explain.textContent = note; explain.classList.add('show'); }
    stepText.textContent = inv.name + ' · ขั้นที่ ' + n + ' / ' + inv.parts.length;
    if (!g.complete && info.dataset.for === active + '-info') info.classList.remove('show');
  }

  // ===== targetFound / targetLost =====
  function watch(targetId, onFound, onLost) {
    const el = document.getElementById(targetId);
    el.addEventListener('targetFound', () => { onFound(); render(); });
    el.addEventListener('targetLost', () => { onLost(); render(); });
  }
  for (const [id, inv] of Object.entries(INVENTORS)) {
    watch(id + '-target', () => { games[id].found('inventor'); active = id; }, () => games[id].lost('inventor'));
    inv.parts.forEach(p => watch(p + '-target',
      () => { partSeen[p] = true; games[id].found(p); },
      () => { partSeen[p] = false; games[id].lost(p); }));

    // แตะสิ่งประดิษฐ์ / แตะตัวละคร
    $('#' + inv.model).addEventListener('click', () => {
      if (games[id].complete) { showInfo(inv.info); info.dataset.for = id + '-info'; }
      else { message.className = ''; message.textContent = 'ประกอบ' + inv.thing + 'ให้ครบก่อน แล้วค่อยแตะดูข้อมูลนะ'; }
    });
    $('#' + id).addEventListener('click', () => { showInfo(inv.about); info.dataset.for = id + '-about'; });
  }

  scene.addEventListener('arReady', render);
  scene.addEventListener('arError', () => {
    message.textContent = 'เปิด AR ไม่ได้ · ตรวจสิทธิ์กล้องและพาธไฟล์ .mind';
  });
  if (!window.isSecureContext) {
    message.textContent = 'เปิดผ่านลิงก์ HTTPS ของ GitHub Pages เพื่อใช้กล้อง';
  }
}
