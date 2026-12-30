// اعداد و متن‌ها نمونه‌اند
stats.innerHTML = [
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-8 14-8 14 0M3 10h2M19 10h2"/></svg>',
    "۲۰",
    "رویداد",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>',
    "۴۵",
    "منتور",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 21V3h12v18zM10 7h.01M14 7h.01M10 11h.01M14 11h.01M11 21v-5h2v5"/></svg>',
    "۳۰",
    "ارزیاب",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>',
    "۱۵",
    "عارضه‌یاب",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
    "۱۲۰",
    "تیم نوپا",
  ],
]
  .map(([a, n, t]) => `<div class="box"><i>${a}</i><b>+${n}</b>${t}</div>`)
  .join("");
cards.innerHTML = [
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-8 14-8 14 0M3 10h2M19 10h2"/></svg>',
    "منتورشیپ تخصصی",
    "راهنمایی متخصصان برای انتخاب مسیر درست.",
    "درخواست منتور",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 4v16h16M7 15l4-5 3 3 5-6"/></svg>',
    "شتاب‌دهی و سرمایه‌گذاری",
    "آماده‌سازی تیم و معرفی به سرمایه‌گذاران.",
    "جذب سرمایه",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 21V3h12v18zM10 7h.01M14 7h.01M10 11h.01M14 11h.01M11 21v-5h2v5"/></svg>',
    "فضای کار و زیرساخت",
    "میز کار، اتاق جلسه و آزمایشگاه.",
    "مشاهده فضاها",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv14"/></svg>',
    "آموزش و مهارت‌افزایی",
    "دوره‌ها و کارگاه‌های کاربردی برای بنیان‌گذاران.",
    "مشاهده دوره‌ها",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 8h18v12H3zM9 8V4h6v4M3 13h18"/></svg>',
    "خدمات کسب و کار",
    "شناسایی و رفع چالش‌های رشد.",
    "درخواست مشاوره",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M15 9c-2-2-6-1-6 1s6 2 6 4-4 3-6 1M12 6v12"/></svg>',
    "سرمایه بذری",
    "حمایت از پروژه‌های مسئله‌محور.",
    "ثبت طرح",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/></svg>',
    "عارضه‌یابی صنعتی",
    "شناسایی دقیق مسائل فناورانه صنعت.",
    "درخواست بازدید",
  ],
  [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 7h12v10H3zM15 11l6-4v10l-6-4z"/></svg>',
    "رسانه",
    "تیزر، کاتالوگ، پوستر و بنر.",
    "سفارش محتوا",
  ],
]
  .map(
    ([a, t, d, l]) =>
      `<article class="card"><div><i>${a}</i></div><h3>${t}</h3><p>${d}</p><a href="#">${l} ←</a></article>`,
  )
  .join("");

// چرخش نرم ویدیو: دنبال‌کردن موس در کل صفحه
if (
  matchMedia(
    "(hover:hover) and (min-width:1001px) and (prefers-reduced-motion:no-preference)",
  ).matches
) {
  let tx = 0,
    ty = 0,
    x = 0,
    y = 0,
    frame = 0;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  function animate() {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    video.style.setProperty("--y", x * 14 + "deg");
    video.style.setProperty("--x", -y * 10 + "deg");
    frame =
      Math.abs(tx - x) + Math.abs(ty - y) > 0.001
        ? requestAnimationFrame(animate)
        : 0;
  }
  function aim(nx, ny) {
    tx = nx;
    ty = ny;
    if (!frame) frame = requestAnimationFrame(animate);
  }
  addEventListener("pointermove", (e) => {
    const r = video.parentElement.getBoundingClientRect();
    aim(
      clamp((e.clientX - r.left - r.width / 2) / (innerWidth / 2)),
      clamp((e.clientY - r.top - r.height / 2) / (innerHeight / 2)),
    );
  });
  document.documentElement.addEventListener("pointerleave", () => aim(0, 0));
}
