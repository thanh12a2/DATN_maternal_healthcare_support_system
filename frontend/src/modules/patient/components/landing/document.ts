import { specialtyImage } from '../../../../shared/components/portal/catalogImages';
import template from './template.html?raw';
import additions from './landing.css?raw';
import surfaceStyles from './landing-surfaces.css?raw';
import journeyStyles from './journey-ring.css?raw';
import journeyScript from './journey-ring.js?raw';
import footerStyles from '../../../../shared/components/portal/patient-footer.css?raw';

// Free Unsplash images used only when an API record has no image of its own.
// They depict care settings rather than purporting to be portraits of staff.
const stockCarePhotos = [
  'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1654931800911-7a9cfb3b7c17?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1632052999447-e542d08d4f7d?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1758691463331-2ac00e6f676f?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1758691461957-474a7686e388?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1758691462126-2ee47c8bf9e7?auto=format&fit=crop&w=1200&q=82',
] as const;

const stockPregnancyPhotos = [
  'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=82',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=82',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=82',
  'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=800&q=82',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=82',
  'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=82',
] as const;

export interface LandingDoctor {
  id: string;
  profile?: {
    fullName?: string;
    biography?: string;
    professionalTitle?: string;
    practiceStartYear?: number;
    photoUrl?: string;
  };
  fullName?: string;
  specialties?: { name: string }[];
}
export interface LandingData {
  specialties: { code?: string; slug: string; name: string; description?: string | null }[];
  services: {
    id?: string;
    slug?: string;
    name?: string;
    summary?: string;
    thumbnailUrl?: string;
    prices?: { amountMinor?: number; currency?: string; status?: string }[];
  }[];
  doctors: LandingDoctor[];
  errors: string[];
}
const esc = (s: unknown) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]!,
  );
const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');
export function buildLandingDocument(data: LandingData) {
  const doc = new DOMParser().parseFromString(template, 'text/html');
  const style = doc.createElement('style');
  // The landing iframe scales its root font with viewport width; the shared
  // footer must instead use the same root size as the surrounding application.
  const footerRem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const landingFooterStyles = footerStyles.replace(
    /(-?(?:\d+(?:\.\d+)?|\.\d+))rem\b/g,
    (_, value: string) => `${Number(value) * footerRem}px`,
  );
  style.textContent = [
    additions,
    surfaceStyles,
    journeyStyles,
    landingFooterStyles,
    'html,body{scrollbar-width:none;-ms-overflow-style:none}::-webkit-scrollbar{display:none}',
    'main>section:not(#hero)>:not(.orn){width:min(calc(100% - 40px),1340px);max-width:1340px;margin-left:auto!important;margin-right:auto!important}#lienhe>.ta-footer .ta-footer__inner{width:min(calc(100% - 40px),1340px);max-width:1340px}',
    '#about .about-intro{width:min(calc(100% - 40px),1100px);max-width:1100px;margin:0 auto 2rem;text-align:left}#about .about-intro .abh{text-transform:none;font-size:46px;line-height:1.15;margin:0 0 1rem;max-width:none}#about .about-content-stack{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(1.5rem,4vw,4rem);width:min(calc(100% - 40px),1340px);max-width:1340px;margin:0 auto}#about .avis{width:100%;margin:0;padding-bottom:2rem}#about .am{aspect-ratio:5/4}#about .about-copy{min-width:0}#about .about-copy .p{width:100%;max-width:none!important;margin:0 0 1rem!important;font-size:clamp(1rem,1.15vw,1.2rem);line-height:1.65;color:#475569!important}#about>.atx{width:min(calc(100% - 40px),1340px);max-width:1340px;margin:2rem auto 0}#about>.atx .ag4{margin-top:0}#about .ac p{font-size:16px!important;color:#475569!important;line-height:1.6!important}@media(max-width:900px){#about .about-content-stack{grid-template-columns:minmax(0,1fr)}#about .avis{width:min(100%,700px);margin-inline:auto}#about .about-intro{width:min(calc(100% - 40px),800px)}}',
  ].join('\n');
  doc.head.append(style);
  const about = doc.querySelector<HTMLElement>('#about');
  const aboutText = about?.querySelector<HTMLElement>('.atx');
  const aboutLayout = about?.querySelector<HTMLElement>('.abw');
  const aboutHeading = aboutText?.querySelector<HTMLElement>('.abh');
  if (about && aboutText && aboutLayout && aboutHeading) {
    aboutText.querySelector('.pill2')?.remove();
    const intro = doc.createElement('div');
    intro.className = 'about-intro';
    intro.append(aboutHeading);
    const contentStack = doc.createElement('div');
    contentStack.className = 'about-content-stack';
    const aboutImage = aboutLayout.querySelector('.avis');
    const copy = doc.createElement('div');
    copy.className = 'about-copy';
    const aboutParagraphs = [
      'Tâm An mở cửa năm 2011 với một căn phòng nhỏ, hai bác sĩ và một niềm tin giản dị: người đến khám nên được lắng nghe trước khi được chẩn đoán. Những ngày đầu, chúng tôi chưa có nhiều thiết bị hay không gian rộng rãi, nhưng mỗi mẹ bầu bước vào đều được ngồi xuống, được hỏi han và được kể hết câu chuyện của mình.',
      'Hơn mười lăm năm sau, chúng tôi vẫn giữ nguyên tinh thần đó, chỉ là có thêm nhiều bác sĩ, nhiều thiết bị và nhiều gia đình tin tưởng hơn. Đội ngũ bác sĩ chuyên khoa cùng điều dưỡng tận tâm luôn sẵn sàng đồng hành với mẹ qua từng giai đoạn, từ chăm sóc thai kỳ, sinh nở đến theo dõi sức khỏe cho bé những năm đầu đời.',
      'Mỗi buổi khám đều dành đủ thời gian để bạn hỏi hết những điều còn băn khoăn. Kết quả được giải thích dễ hiểu, gần gũi, và kế hoạch chăm sóc được xây dựng cùng bạn, phù hợp với hoàn cảnh và mong muốn của riêng gia đình mình.',
      'Với chúng tôi, một buổi khám tốt không chỉ là có chẩn đoán chính xác, mà còn là khi bạn rời đi với cảm giác nhẹ lòng và biết rõ bước tiếp theo cần làm.',
    ];
    const existingParagraphs = Array.from(aboutText.querySelectorAll<HTMLElement>(':scope > .p'));
    aboutParagraphs.forEach((text, index) => {
      const paragraph = existingParagraphs[index] ?? doc.createElement('p');
      paragraph.className = 'p';
      paragraph.textContent = text;
      copy.append(paragraph);
    });
    if (aboutImage) contentStack.append(aboutImage);
    contentStack.append(copy);
    aboutLayout.replaceWith(intro, contentStack);
    contentStack.after(aboutText);
  }
  const heroVideo = doc.querySelector<HTMLVideoElement>('#hero .vv');
  if (heroVideo) {
    // Pexels / MART PRODUCTION, video 7089369 (illustrative stock footage).
    heroVideo.innerHTML = '<source src="/videos/patient-home-pexels-7089369.mp4" type="video/mp4">';
    heroVideo.preload = 'metadata';
    heroVideo.insertAdjacentHTML('afterend', '<button class="landing-video-toggle" type="button" aria-label="Tạm dừng video" aria-pressed="false">Tạm dừng video</button>');
    const videoControls = doc.createElement('script');
    videoControls.textContent = `(function(){var v=document.querySelector('#hero .vv'),b=document.querySelector('.landing-video-toggle');if(!v||!b)return;function sync(){b.textContent=v.paused?'Phát video':'Tạm dừng video';b.setAttribute('aria-label',b.textContent);b.setAttribute('aria-pressed',String(v.paused))}v.addEventListener('play',sync);v.addEventListener('pause',sync);b.addEventListener('click',function(){if(v.paused){v.play().catch(sync)}else v.pause()});sync()})();`;
    doc.body.append(videoControls);
  }
  doc
    .querySelector('#hero')!
    .insertAdjacentHTML('afterend', '<div id="patient-summary"></div>');
  doc.querySelector('.vs')?.remove();
  const journeyEyebrow = doc.querySelector<HTMLElement>('#hk .eb');
  if (journeyEyebrow) {
    journeyEyebrow.textContent = 'HÀNH TRÌNH THĂM KHÁM';
    journeyEyebrow.removeAttribute('data-r');
    journeyEyebrow.remove();
  }
  doc.querySelector('#bs > .eb')?.remove();
  doc.querySelector('#bs #row + .p')?.remove();
  doc.querySelector('#bs .cap')?.insertAdjacentHTML(
    'beforeend',
    '<a class="doctor-list-link doctor-list-link--caption" href="/bac-si">Xem danh sách bác sĩ</a>',
  );
  doc.querySelector('#spec .p')!.textContent =
    'Khám phá các chuyên khoa và tìm hiểu dịch vụ chăm sóc phù hợp với bạn.';
  doc.querySelector('#bs')?.removeAttribute('data-theme-s');
  const gallery = doc.querySelector('#ag')!;
  const cards = Array.from(gallery.children, (element) => element.outerHTML);
  gallery.innerHTML =
    data.specialties
      .map((s, i) => {
        const temp = doc.createElement('div');
        temp.innerHTML = cards[i % cards.length];
        temp.querySelector('h3')!.textContent = s.name;
        temp.querySelector('small')!.textContent =
          s.description || 'Tìm hiểu chuyên khoa';
        const media = temp.querySelector<HTMLElement>('.ag-m')!;
        const cover = specialtyImage(s.code) || '/images/pregnancy-7089337.jpg';
        media.style.backgroundImage = 'url("' + cover + '"), url("/images/pregnancy-7089337.jpg")';
        media.style.backgroundPosition = 'center';
        media.style.backgroundSize = 'cover';
        media.style.backgroundRepeat = 'no-repeat';
        temp.firstElementChild!.setAttribute('aria-label', s.name);
        temp
          .querySelector('.ag-t')!
          .insertAdjacentHTML(
            'beforeend',
            `<a class="live-link" href="/chuyen-khoa/${encodeURIComponent(s.slug)}">Xem chuyên khoa →</a>`,
          );
        return temp.innerHTML;
      })
      .join('') ||
    '<p>Chưa tải được danh sách chuyên khoa. <a href="/bac-si">Xem danh bạ</a></p>';
  if (!data.specialties.length) gallery.classList.add('landing-empty');
  doc.querySelector('#dv .gr3')!.innerHTML =
    data.services
      .slice(0, 6)
      .map((s, index) => {
        const price =
          s.prices?.find((p) => p.status === 'ACTIVE') ??
          s.prices?.find((p) => !p.status);
        const label =
          price?.amountMinor != null
            ? new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: price.currency || 'VND',
              }).format(price.amountMinor)
            : 'Liên hệ để biết giá';
        const title = (s.name || '').toLocaleLowerCase('vi');
        const fallback = /sơ sinh|sinh con|sinh mổ|trẻ/.test(title) ? '/images/pregnancy-7055910.jpg'
          : '/images/pregnancy-7089337.jpg';
        const safe = s.thumbnailUrl && /^https:\/\/res\.cloudinary\.com\/[A-Za-z0-9_/-]+\.webp$/.test(s.thumbnailUrl);
        const photo = safe ? 'url(' + s.thumbnailUrl + '), url(' + fallback + ')' : 'url(' + fallback + ')';
        return `<article class="cd rv service-photo-card" style="--service-photo:${photo}">
          <span class="service-card-photo" aria-hidden="true"></span>
          <div class="service-card-content">
            <span class="service-card-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <h3>${esc(s.name)}</h3>
            <div class="service-card-reveal"><div class="service-card-details">
              <p>${esc(s.summary)}</p><b class="pr">${esc(label)}</b>
              <a class="live-link" href="/dich-vu/${encodeURIComponent(s.slug || s.id || '')}">Xem dịch vụ →</a>
            </div></div>
          </div>
        </article>`;
      })
      .join('') ||
    '<p>Chưa tải được dịch vụ. <a href="/dich-vu">Mở danh mục dịch vụ</a></p>';
  doc
    .querySelector('#dv')!
    .insertAdjacentHTML(
      'beforeend',
      '<a class="live-link" href="/dich-vu">Xem tất cả dịch vụ →</a>',
    );
  const fallbackDoctors = doc.createElement('div');
  fallbackDoctors.className = 'landing-doctor-fallback';
  fallbackDoctors.innerHTML = data.doctors
    .map(
      (d) =>
        `<article><h3>${esc(d.profile?.fullName || d.fullName || 'Bác sĩ')}</h3><p>${esc(d.specialties?.map((s) => s.name).join(', '))}</p><a href="/dat-lich">Đặt lịch khám →</a></article>`,
    )
    .join('');
  doc.querySelector('#row')!.after(fallbackDoctors);
  doc
    .querySelector('#ts .p')!
    .insertAdjacentHTML(
      'afterend',
      '<p class="landing-note"><a href="/cam-nang-thai-ky">Mở cẩm nang thai kỳ →</a></p>',
    );
  doc.querySelector('#cylCta')!.setAttribute('href', '/dat-lich');
  doc.querySelectorAll<HTMLElement>('.journey-entries article').forEach((entry, index) => {
    entry.dataset.photo = stockPregnancyPhotos[index];
  });
  // Replace About section SVG illustrations with real photos.
  const aboutMain = doc.querySelector('#about .am')!;
  aboutMain.innerHTML = `<img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80" alt="Quầy lễ tân phòng khám Tâm An" style="width:100%;height:100%;object-fit:cover;display:block">`;
  const aboutSub = doc.querySelector('#about .as')!;
  aboutSub.innerHTML = `<img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=600&q=80" alt="Khu chờ phòng khám" style="width:100%;height:100%;object-fit:cover;display:block">`;
  doc.querySelector('#vas')!.setAttribute('href', '/dat-lich');
  doc.querySelector('#vas')!.lastChild!.textContent = 'Đặt lịch khám';
  doc.querySelector('#fb .p')!.textContent =
    'Các lời chia sẻ dưới đây là nội dung minh họa của thiết kế.';
  if (data.errors.length)
    doc
      .querySelector('#about')!
      .insertAdjacentHTML(
        'beforebegin',
        `<div class="landing-note" role="status">Không tải được: ${esc(data.errors.join(', '))}. <button id="retry-public" type="button">Thử lại</button></div>`,
      );
  // Only adapt data and routing. The supplied animation algorithms and timings remain intact.
  for (const script of Array.from(doc.querySelectorAll('script:not([src])'))) {
    let code = script.textContent || '';
    code = code.replace(
      "var t=q(a.getAttribute('href'));",
      "var h=a.getAttribute('href');if(!h||h==='#')return;var t=q(h);",
    );
    code = code.replace(
      'act=2,mq=',
      `act=${Math.min(2, Math.max(0, data.specialties.length - 1))},mq=`,
    );
    code = code.replace(' acc();', data.specialties.length ? ' acc();' : '');
    code = code.replace(
      '!window.SplitText)',
      '!window.SplitText||!window.DrawSVGPlugin)',
    );
    code = code.replace(
      '{show();return}',
      "{H.setAttribute('data-animation-fallback','');show();return}",
    );
    code = code.replace(
      'function row(){',
      "function row(){document.querySelector('.landing-doctor-fallback').hidden=true;",
    );
    code = code.replace(
      /Dn=\[\[.*?\]\],N=6,G=12/,
      () =>
        `Dn=${json(data.doctors.map((d) => [d.profile?.fullName || d.fullName || 'Bác sĩ', d.specialties?.map((s) => s.name).join(', ') || '']))},N=${data.doctors.length},G=12`,
    );
    code = code.replace(
      /var DI=\[.*?\];/s,
      () =>
        `var DI=${json(data.doctors.map((d) => ({ y: d.profile?.practiceStartYear ? Math.max(0, new Date().getFullYear() - d.profile.practiceStartYear) : '', e: d.profile?.professionalTitle || '', b: d.profile?.biography || 'Thông tin đang được cập nhật.', s: d.specialties?.map((s) => esc(s.name)) || [], t: 'Xem khung giờ còn trống tại trang đặt lịch.' })))};`,
    );
    code = code.replace("d.y+'+'", "d.y===''?'—':d.y+'+'");
    // Preserve carousel transforms; use the profile image first, then a clearly
    // decorative care-scene fallback when a record has no photo.
    code = code.replace(
      'el.insertBefore(c,el.firstChild);return c',
      () =>
        `var photo=${json(data.doctors.map((d) => d.profile?.photoUrl || ''))}[i],isProfile=!!photo;if(!photo)photo=${json(stockCarePhotos)}[i%${stockCarePhotos.length}];if(photo&&/^(https?:\\/\\/|\\/(?!\\/))/.test(photo)){var img=document.createElement('img');img.draggable=false;img.src=photo;img.alt=isProfile?d[0]:'Ảnh minh họa chăm sóc y tế';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=function(){img.remove()};c.appendChild(img)}el.insertBefore(c,el.firstChild);return c`,
    );
    code = code.replace(
      'href="#lienhe">Liên hệ tư vấn</a></div>',
      'href="/dat-lich">Đặt lịch khám</a></div>',
    );
    code = code.replace(
      'el.appendChild(wr);',
      `wr.querySelector('.dri').insertAdjacentHTML('beforeend','<a class="doctor-list-link" href="/bac-si">Xem danh sách bác sĩ</a>');el.appendChild(wr);`,
    );
    code = code.replace(
      /wr\.querySelector\('\.dbk'\)\.addEventListener\('click',function\(e\)\{.*?\}\);/,
      "wr.querySelector('.dbk').addEventListener('click',function(){op=-1});",
    );
    code = code.replace(
      "p.addEventListener('click',function(){if(act",
      "p.addEventListener('click',function(e){if(e.target.closest('a'))return;if(act",
    );
    // The homepage no longer includes the testimonials section; keep its
    // shared initializer safe when the optional marquee mount is absent.
    code = code.replace('mt.innerHTML=h+h;', 'if(mt)mt.innerHTML=h+h;');
    code = code.replace('if(!reduce){var tw=gsap.to(mt,', 'if(!reduce&&mt){var tw=gsap.to(mt,');
    if (data.specialties.length === 1)
      code = code.replace('gr=(r*(n-1))/(1-r)', 'gr=1');
    code = code
      .replaceAll('P[i][', 'P[i%P.length][')
      .replaceAll("+' / 06'", "+' / '+String(N).padStart(2,'0')");
    if (!data.doctors.length) code = code.replace(' row();', '');
    script.textContent = code;
  }
  if (!data.doctors.length) {
    doc.querySelector('#row')!.innerHTML =
      '<p>Chưa có dữ liệu bác sĩ để hiển thị.</p>';
    doc.querySelector('#row')!.classList.add('landing-empty');
  }
  // Remove the four homepage sections requested: featured services, reasons
  // to choose Tâm An, pregnancy journey, and customer testimonials.
  for (const sectionId of ['dv', 'why', 'ts', 'fb']) {
    doc.getElementById(sectionId)?.remove();
  }
  if (doc.getElementById('cyl')) {
    const journey = doc.createElement('script');
    journey.textContent = journeyScript;
    doc.body.append(journey);
  }
  const journeySection = doc.getElementById('hk');
  const specialtiesSection = doc.getElementById('spec');
  if (journeySection && specialtiesSection) {
    specialtiesSection.before(journeySection);
  }
  return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
}
