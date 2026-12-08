const $ = (q,root=document)=>root.querySelector(q);
const $$ = (q,root=document)=>[...root.querySelectorAll(q)];

const photos=[
  'Học sinh thi lập trình tại FAnRoC','Đội thi cùng mentor trong phòng thi','Ban tổ chức hỗ trợ các đội thi','Học sinh lập trình trên máy tính','Các đội Robotics trước giờ thi đấu','Đội thi chào sân Robotics','Robot thi đấu trên sân','Trọng tài và đội thi trên sân Robotics','Đội thi điều khiển robot gom bóng'
];
let photoIndex=0;
function setPhoto(next){photoIndex=(next+photos.length)%photos.length;const img=$('#about-photo');img.style.opacity='.2';setTimeout(()=>{img.src=`https://fanroc.vn/img/about_${photoIndex+1}.webp`;img.alt=photos[photoIndex];$('#photo-counter').textContent=`${String(photoIndex+1).padStart(2,'0')} / 09`;img.style.opacity='1'},135)}
$('#photo-prev').addEventListener('click',()=>setPhoto(photoIndex-1));
$('#photo-next').addEventListener('click',()=>setPhoto(photoIndex+1));

// 23:59 in Vietnam = 16:59 UTC. Keep the deadline independent of visitor timezone.
const localDeadline=new Date('2026-12-25T23:59:00+07:00').getTime();
function countdown(){const delta=Math.max(0,localDeadline-Date.now());const total=Math.ceil(delta/1000);const n=[Math.floor(total/86400),Math.floor(total%86400/3600),Math.floor(total%3600/60),total%60];['days','hours','minutes','seconds'].forEach((id,i)=>{$(`#${id}`).textContent=String(n[i]).padStart(2,'0')});if(!delta)$('#deadline-label').textContent='Đã hết hạn tiếp nhận tại FSchool Quy Nhơn'}countdown();setInterval(countdown,1000);

$$('input[name="grade"]').forEach(input=>input.addEventListener('change',()=>{
  $(`input[name="school"][value="${input.value==='high'?'fpt':'other'}"]`).checked=true;
}));
$$('input[name="school"]').forEach(input=>input.addEventListener('change',()=>{
  $(`input[name="grade"][value="${input.value==='fpt'?'high':'secondary'}"]`).checked=true;
}));
$('#find-contest').addEventListener('click',()=>{
  const grade=$('input[name="grade"]:checked').value;const school=$('input[name="school"]:checked').value;
  const robotics=grade==='secondary'&&school==='other';const drone=grade==='high'&&school==='fpt';
  const result=$('#finder-results');result.hidden=false;
  const note='Bộ tìm kiếm này hiển thị hai hạng mục tiếp nhận tại FSchool Quy Nhơn. Các trường hợp khác xem bảng thi trên website chính thức.';
  result.innerHTML=`<p>${note}</p><div class="result ${robotics?'':'no'}"><h3>ROBOTICS · OPEN CATEGORY</h3><p>${robotics?'Phù hợp: học sinh THCS lớp 6–9 ngoài FPT Schools, đội 3–4 học sinh cùng trường hoặc phân hiệu.':'Tại cơ sở này, form Robotics dành cho học sinh THCS lớp 6–9 ngoài hệ thống FPT Schools.'}</p>${robotics?'<a class="text-link" href="#dang-ky">Đến form Robotics</a>':''}</div><div class="result ${drone?'':'no'}"><h3>DRONE SOCCER · FPT CATEGORY</h3><p>${drone?'Phù hợp: học sinh THPT FPT Quy Nhơn lớp 10–12, đội 3–4 học sinh.':'Tại cơ sở này, form Drone Soccer dành cho học sinh THPT FPT Quy Nhơn lớp 10–12.'}</p>${drone?'<a class="text-link" href="#dang-ky">Đến form Drone Soccer</a>':''}</div>`;
});

const stages=[
  {name:'ĐĂNG KÝ THAM GIA',date:'13/11 – 25/12/2026 · hạn tại FSchool Quy Nhơn',status:'Đang diễn ra',items:['Phát động toàn quốc, mở cổng đăng ký 13/11','FSchool Quy Nhơn tiếp nhận đăng ký đến 23:59 ngày 25/12/2026 (giờ Việt Nam)','Đào tạo trực tuyến đợt 1 từ 10/12 theo lịch Ban tổ chức']},
  {name:'VÒNG THI CƠ SỞ (DỰ KIẾN)',date:'12/2026 – 28/02/2027',status:'Sắp diễn ra',items:['Các đội tham gia thi đấu tại điểm thi cơ sở','Thực hiện nhiệm vụ theo thể lệ từng bảng thi','Tổng hợp kết quả và lựa chọn đội vào Chung kết']},
  {name:'CHUNG KẾT CƠ SỞ',date:'Dự kiến 03/03 – 25/03/2027',status:'Sắp diễn ra',items:['Các đội vượt qua vòng thi cơ sở tham gia Chung kết cơ sở theo lịch điểm thi','Tổng hợp kết quả và chọn đội đủ điều kiện vào Chung kết toàn quốc','Điểm thi thông báo lịch và hướng dẫn cụ thể cho các đội']},
  {name:'CHUNG KẾT TOÀN QUỐC',date:'Dự kiến 26–27/03/2027',status:'Sắp diễn ra',items:['Các đội tranh tài tại FPT School Bắc Giang','Trình diễn sản phẩm và hoàn thành thử thách','Tổng kết và trao giải toàn quốc']}
];
let stage=0;function renderStage(){const s=stages[stage];$('#stage-kicker').textContent=`CHẶNG ${String(stage+1).padStart(2,'0')} / 04`;$('#stage-title').textContent=s.name;$('#stage-date').textContent=s.date;$('#stage-status').textContent=s.status;$('#stage-items').innerHTML=s.items.map(x=>`<li>${x}</li>`).join('');$('#stage-prev').disabled=stage===0;$('#stage-next').disabled=stage===3;$$('.road-tab').forEach((b,i)=>{b.classList.toggle('active',stage===i);b.setAttribute('aria-selected',stage===i?'true':'false')})}
$$('.road-tab').forEach(b=>b.addEventListener('click',()=>{stage=Number(b.dataset.stage);renderStage()}));$('#stage-prev').addEventListener('click',()=>{stage=Math.max(0,stage-1);renderStage()});$('#stage-next').addEventListener('click',()=>{stage=Math.min(3,stage+1);renderStage()});

const roboticsPrizes=[
 ['GIẢI ĐẶC BIỆT','Seymour Papert Inspirer Award','1','30.000.000đ','100% học phí toàn cấp học','—'],
 ['NHẤT','FAnRoC Robotics Excellence Award','2','15.000.000đ','70% học phí toàn cấp học','50% học phí năm 2027–2028'],
 ['NHÌ','FAnRoC Robotics Outstanding Award','2','7.000.000đ','50% học phí toàn cấp học','50% học phí năm 2027–2028'],
 ['BA','FAnRoC Robotics Innovation Award','2','5.000.000đ','50% học phí toàn cấp học','50% học phí năm 2027–2028'],
 ['KHUYẾN KHÍCH','FAnRoC Robotics Rising Star Award','6','3.000.000đ','—','—'],
 ['GIẢI PHỤ','Gồm 5 hạng mục bên dưới','10','3.000.000đ','—','—']
];
const dronePrizes=[
 ['NHẤT','FAnRoC Drone Excellence Award','2','10.000.000đ','—','30% học phí năm 2027–2028'],
 ['NHÌ','FAnRoC Drone Outstanding Award','2','7.000.000đ','—','30% học phí năm 2027–2028'],
 ['BA','FAnRoC Drone Innovation Award','2','5.000.000đ','—','30% học phí năm 2027–2028'],
 ['KHUYẾN KHÍCH','FAnRoC Drone Rising Star Award','2','3.000.000đ','—','—'],
 ['GIẢI PHỤ','Gồm 2 hạng mục bên dưới','4','3.000.000đ','—','—']
];
const roboticsBonuses=[['Giải Vibe Coding','Làm việc cùng AI hiệu quả và trung thực.'],['Tài liệu kỹ thuật','Engineering Document Award'],['Thiết kế kỹ thuật','Engineering Design Award'],['Sáng tạo kỹ thuật','Engineering Innovation Award'],['Chuyên nghiệp tử tế','Gracious Professional Award']];
const droneBonuses=[['Phi công xuất sắc','Top Scorer Award · ghi nhiều bàn thắng nhất'],['Thủ môn xuất sắc','Best Keeper Award · bảo vệ khung thành tốt nhất']];
function renderPrizes(type){
 const isDrone=type==='drone';const rows=isDrone?dronePrizes:roboticsPrizes;
 $('#prize-rows').innerHTML=rows.map(r=>`<tr><td>${r[0]}<small>${r[1]}</small></td><td>${r[2]}</td><td>${r[3]}</td><td class="open-scholarship">${r[4]}</td><td>${r[5]}</td></tr>`).join('');
 $('.award-box').classList.toggle('drone-prizes',isDrone);
 $('.sub-awards-heading h4').textContent=`GIẢI PHỤ · ${isDrone?'2':'5'} HẠNG MỤC`;
 $('.bonus-grid').innerHTML=(isDrone?droneBonuses:roboticsBonuses).map(([name,description])=>`<div><span>2 giải</span><strong>${name}</strong><small>${description}</small></div>`).join('');
 $$('[data-prize]').forEach(b=>{const on=b.dataset.prize===type;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false')});
}
$$('[data-prize]').forEach(b=>b.addEventListener('click',()=>renderPrizes(b.dataset.prize)));renderPrizes('robotics');

const campuses={
  north:[['FPT School Hòa Lạc','Hà Nội','https://facebook.com/THPTFPTHN'],['FPT School Tây Hà Nội','Hà Nội','https://facebook.com/THPTFPTTayHaNoi'],['FPT School Cầu Giấy','Hà Nội','https://facebook.com/fptschools'],['FPT School Bắc Ninh','Bắc Ninh','https://facebook.com/fptschools.bacninh'],['FPT School Bắc Giang','Bắc Ninh · Đăng cai CKTQ','https://facebook.com/fptschoolbg'],['FPT School Hải Phòng','Hải Phòng','https://facebook.com/fptschoolshaiphong'],['FPT School Hà Nam','Ninh Bình','https://facebook.com/fptschools.hanam'],['FPT School Thanh Hóa','Thanh Hóa','https://facebook.com/FPTSchoolThanhHoa']],
  central:[['FPT School Vinh','Nghệ An','https://facebook.com/FPTSchoolVinh/'],['FPT School Hà Tĩnh','Hà Tĩnh','https://facebook.com/profile.php?id=61594872257290'],['FPT School Huế','Huế','https://facebook.com/FSchoolHue/'],['FPT School Đà Nẵng 1,2','Đà Nẵng','https://facebook.com/tieuhocvathcsfptdanang'],['FPT School Đà Nẵng 3','Đà Nẵng','https://facebook.com/fptschooldanang'],['FPT School Long Vân','Gia Lai','https://facebook.com/FPTSchoolLongVan/'],['FPT School Quy Nhơn 3','Gia Lai','https://facebook.com/thpt.fpt.quynhon']],
  south:[['FPT School Bình Dương','TP. Hồ Chí Minh','https://facebook.com/FSchoolBinhDuong'],['FPT School Millennia','Nam Sài Gòn','https://facebook.com/FPTSchoolMillennia'],['FPT School Cần Thơ','Cần Thơ','https://facebook.com/thpt.fptcantho'],['FPT School Hậu Giang','Cần Thơ','https://facebook.com/FSchoolHauGiang/'],['FPT School Sóc Trăng','Cần Thơ','https://facebook.com/fptschool.soctrang/']]
};
function renderCampuses(region){const list=$('#campus-list');if(campuses[region].length){list.innerHTML=campuses[region].map(c=>`<div class="campus-row"><div><strong>${c[0]}</strong><br><span>${c[1]}</span></div><a href="${c[2]}" target="_blank" rel="noopener noreferrer" aria-label="Liên hệ ${c[0]}">Liên hệ ↗</a></div>`).join('')}else{list.innerHTML='<div class="campus-row"><div><strong>Danh sách điểm thi đang được hoàn thiện trong bản dựng.</strong><br><span>Xem đầy đủ tại fanroc.vn</span></div><a href="https://fanroc.vn/" target="_blank" rel="noopener noreferrer">Trang chính thức ↗</a></div>'}$$('[data-region]').forEach(b=>{const on=b.dataset.region===region;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false')})}$$('[data-region]').forEach(b=>b.addEventListener('click',()=>renderCampuses(b.dataset.region)));renderCampuses('north');

const faqs=[
 ['Đăng ký tại FSchool Quy Nhơn gồm những hạng mục nào?','Học sinh THPT FPT Quy Nhơn lớp 10–12 đăng ký Drone Soccer thuộc FPT Category. Học sinh THCS ngoài hệ thống FPT Schools lớp 6–9 đăng ký Robotics thuộc Open Category. Hai biểu mẫu được đặt trên cùng trang này.'],
 ['Hạn tiếp nhận tại FSchool Quy Nhơn là khi nào?','Đến 23:59 ngày 25/12/2026 theo giờ Việt Nam. Đây là hạn tại cơ sở; lịch thi và thời hạn toàn quốc do Ban tổ chức FAnRoC công bố riêng.'],
 ['Học sinh trường ngoài FPT Schools có được tham gia không?','Có. Tại cổng FSchool Quy Nhơn, học sinh THCS ngoài hệ thống FPT Schools lớp 6–9 đăng ký Robotics thuộc hạng mục Mở rộng.'],
 ['Học sinh FPT Schools có giới hạn số đội không?','Không. Hạng mục Nội bộ (FPT Category) không giới hạn số đội đăng ký.'],
 ['Học sinh nhiều trường có ghép thành một đội liên kết được không?','Không. Mỗi đội gồm học sinh cùng một trường (hoặc cùng phân hiệu), cùng cấp học.'],
 ['Học sinh có thể đăng ký cả Robotics và Drone Soccer không?','Không. Mỗi học sinh chỉ tham gia một đội và một bảng thi duy nhất trong toàn bộ hành trình FAnRoC. Tại FSchool Quy Nhơn, hai bảng thi dành cho hai nhóm học sinh khác nhau.'],
 ['Đội vào Chung kết toàn quốc có được thi thêm nội dung khác trong FSchools Open STEM Day không?','Không. Thí sinh tham gia Chung kết toàn quốc chỉ được chọn một cuộc thi, một bảng thi và một hạng mục.'],
 ['Học bổng có quy đổi thành tiền mặt không?','Không. Học bổng tính theo % học phí, có thể được bảo lưu theo phê duyệt và không quy đổi thành tiền mặt.'],
 ['Video giới thiệu đội có bắt buộc không?','Không bắt buộc. Sau đào tạo đợt 1, mỗi đội Robotics có thể nộp video giới thiệu đội và ý tưởng.'],
 ['Drone Soccer có an toàn và hợp pháp cho học sinh không?','Theo hướng dẫn của Ban tổ chức, các lượt bay thiết bị thật được thực hiện trong lồng lưới kín, có khu điều khiển riêng, kính bảo hộ và người giám sát.'],
 ['Thi Drone Soccer có phải tự mua drone hay phần mềm không?','Không. Các vòng loại thi trên phần mềm mô phỏng bằng tài khoản được cấp; vòng thiết bị thật sử dụng drone do Ban tổ chức cung cấp tại sân.'],
 ['Một tài khoản mô phỏng Drone dùng cho mấy người? Muốn mua thêm thì sao?','Mỗi tài khoản dành cho một người chơi. Để mua thêm tài khoản, liên hệ điểm thi để được hướng dẫn.'],
 ['Đội Drone có được cấp drone thật riêng để tập không?','Không cấp drone riêng cho từng đội. Các đội vào chung kết cơ sở được sắp xếp lịch bay thử trên thiết bị thật với giáo viên giám sát.']
];
const half=Math.ceil(faqs.length/2);$('#faq-list').innerHTML=[faqs.slice(0,half),faqs.slice(half)].map(col=>`<div class="faq-column">${col.map(([q,a])=>`<div class="faq-item"><button type="button" aria-expanded="false">${q}<span>+</span></button><p>${a}</p></div>`).join('')}</div>`).join('');
$$('.faq-item button').forEach(b=>b.addEventListener('click',()=>{const item=b.closest('.faq-item');const open=item.classList.toggle('open');b.setAttribute('aria-expanded',open?'true':'false')}));

const menu=$('.menu-toggle');menu.addEventListener('click',()=>{const on=$('.mobile-nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(on))});$$('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('.mobile-nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}));
function openModal(id){const el=$(`#${id}`);el.hidden=false;document.body.style.overflow='hidden';$('.modal-close',el).focus()}
function closeModal(id){$(`#${id}`).hidden=true;if($$('.modal-backdrop:not([hidden])').length===0)document.body.style.overflow=''}
$$('.contest-detail').forEach(b=>b.addEventListener('click',()=>{const name=b.dataset.contest;$('#detail-title').textContent=name.toUpperCase();$('#detail-content').textContent=name==='Robotics'?'Tại FSchool Quy Nhơn, dành cho học sinh THCS lớp 6–9 ngoài FPT Schools thuộc Open Category. Các đội gồm 3–4 học sinh, tự thiết kế, chế tạo và lập trình robot thực hiện nhiệm vụ, đồng thời chuẩn bị Engineering Notebook.':'Tại FSchool Quy Nhơn, dành cho học sinh THPT FPT Quy Nhơn lớp 10–12 thuộc FPT Category. Các đội gồm 3–4 học sinh, luyện tập và điều khiển drone trên môi trường mô phỏng và thiết bị thực tế dưới sự giám sát của Ban tổ chức.';openModal('detail-modal')}));
$$('.modal-close').forEach(b=>b.addEventListener('click',()=>closeModal(b.closest('.modal-backdrop').id)));
$('.modal-close-alt').addEventListener('click',()=>closeModal('detail-modal'));
$('.modal-register').addEventListener('click',()=>closeModal('detail-modal'));
$$('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.modal-backdrop:not([hidden])').forEach(m=>closeModal(m.id))});
let toastTimer;function notify(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800)}
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('longhh15@fpt.edu.vn');notify('Đã sao chép email hỗ trợ đăng ký')}catch{notify('Email: longhh15@fpt.edu.vn')}});

const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')})},{threshold:.09});$$('.section-heading,.about-copy,.contest-card,.registration-card').forEach(el=>observer.observe(el));
