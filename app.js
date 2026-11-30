const p=portfolio;
// cover live wallpaper: muted by default, sound only when the visitor asks
(function(){const v=document.querySelector(".cover-video"),b=document.querySelector(".cover-sound");if(!v||!b)return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches){v.removeAttribute("autoplay");v.pause()}
b.addEventListener("click",()=>{v.muted=!v.muted;if(!v.muted&&v.paused)v.play();b.setAttribute("aria-pressed",String(!v.muted));b.textContent=v.muted?"🔇 소리 켜기":"🔊 소리 끄기"})})();
// intro: text fades in → wallpaper fades in → START cue; scrolling or START brings in the top bar
(function(){const root=document.documentElement,timers=[];
const done=()=>{if(root.classList.contains("stage-done"))return;timers.forEach(clearTimeout);root.classList.add("stage-text","stage-video","stage-cue","stage-done");removeEventListener("scroll",onScroll)};
const onScroll=()=>{if(scrollY>8)done()};
if(!location.hash){if("scrollRestoration" in history)history.scrollRestoration="manual";scrollTo(0,0)}
if(matchMedia("(prefers-reduced-motion: reduce)").matches||scrollY>8||location.hash){done();return}
addEventListener("scroll",onScroll,{passive:true});
timers.push(setTimeout(()=>root.classList.add("stage-text"),150),setTimeout(()=>root.classList.add("stage-video"),1500),setTimeout(()=>root.classList.add("stage-cue"),2900));
const start=document.querySelector(".cover-start");if(start)start.addEventListener("click",()=>{done();document.getElementById("profile").scrollIntoView({behavior:"smooth"})})})();
const byId=id=>document.getElementById(id);
byId("header-name").textContent=p.name;
byId("intro").textContent=p.intro;byId("intro").innerHTML=byId("intro").innerHTML.replace(/구조|수치/g,"<mark>$&</mark>");
document.querySelectorAll(".poster").forEach(img=>img.src=p.poster);
function add(parent,tag,txt){const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el}
function link(parent,title,url){const a=add(parent,"a",title);a.href=url;return a}
if(byId("media")&&p.video){byId("media").replaceChildren();const v=add(byId("media"),"video","");v.controls=true;v.playsInline=true;v.poster=p.poster;v.src=p.video;link(byId("links"),"원본 영상 보기",p.videoPage||p.video)}
else if(byId("media")&&p.videoPage){byId("media").querySelector("p").textContent="전우치·외전 대표 이미지";link(byId("links"),"영상 재생",p.videoPage)}
if(byId("media")&&p.highlight){const v=document.createElement("video");v.controls=true;v.playsInline=true;v.poster=p.poster;v.src=p.highlight;byId("media").before(v);v.setAttribute("aria-label","30초 플레이 하이라이트")}
if(p.game.allowed===true && p.game.verifiedWithoutLogin===true && /^https:\/\//.test(p.game.url)){link(byId("play-action"),"플레이하기",p.game.url).className="button"}
function documentButton(parent, label) {
  const button = add(parent, "button", label);
  button.type = "button";
  button.className = "document-button";
  return button;
}

function slidePreview(parent, title, source) {
  const preview = add(parent, "span", "");
  preview.className = "slide-preview";
  if (source) {
    const image = add(preview, "img", "");
    image.loading = "lazy";
    image.src = source;
    image.alt = source.startsWith("slide-example") ? "임시 예시 이미지: Unity 편집기" : title;
  } else {
    add(preview, "span", title + " 준비 중");
  }
  return preview;
}

const zoomDialog = add(document.body, "dialog", "");
zoomDialog.className = "slide-dialog";
zoomDialog.setAttribute("aria-label", "슬라이드 확대");
const closeZoom = documentButton(zoomDialog, "클릭 시 닫힘");
closeZoom.classList.add("slide-dialog-hint");
closeZoom.addEventListener("click", () => zoomDialog.close());
const expandedImage = add(zoomDialog, "img", "");
expandedImage.addEventListener("click", () => zoomDialog.close());

function clickableSlide(parent, slide) {
  if (!slide.image) {
    slidePreview(parent, slide.title, "");
    return;
  }
  const button = documentButton(parent, "");
  button.classList.add("slide-zoom");
  button.setAttribute("aria-label", slide.title + " 확대");
  const preview = slidePreview(button, slide.title, slide.image);
  button.addEventListener("click", () => {
    expandedImage.src = slide.image;
    expandedImage.alt = preview.querySelector("img").alt;
    zoomDialog.showModal();
  });
}
p.documents.forEach((doc, index) => {
  const card = add(document.querySelector("#" + (doc.section || "docs") + " .docs"), "article", "");
  add(card, "p", doc.type).className = "card-head";
  const overview = add(card, "div", "");
  overview.className = "document-overview";
  const info = add(overview, "div", "");
  const title = add(info, "h3", doc.logo ? "" : doc.title);
  title.className = "document-title";
  if (doc.logo) {
    const image = add(title, "img", "");
    image.src = doc.logo;
    image.alt = doc.title;
    if (doc.logoCrop) title.classList.add(doc.logoCrop);
  }
  add(info, "p", doc.summary);
  const actions = add(info, "div", "");
  actions.className = "document-actions";
  const web = documentButton(actions, "웹에서 보기");
  if (doc.parts) card.classList.add("has-parts");
  if (doc.pdf) {
    link(actions, "PDF로 보기", doc.pdf).className = "document-button";
  } else {
    const pdf = documentButton(actions, "PDF로 보기");
    pdf.disabled = true;
    pdf.title = "PDF 준비 중";
  }
  const samples = add(overview, "div", "");
  samples.className = "slide-samples";
  const featured = doc.featuredSlides?.map(index => doc.slides[index]) ?? doc.slides.slice(0, 3);
  for (const slide of featured) {
    clickableSlide(samples, slide);
  }

  const viewer = add(card, "div", "");
  viewer.className = "document-viewer";
  viewer.id = "document-viewer-" + index;
  viewer.hidden = true;
  web.setAttribute("aria-controls", viewer.id);
  web.setAttribute("aria-expanded", "false");
  web.addEventListener("click", () => {
    const scrollPosition = window.scrollY;
    viewer.hidden = !viewer.hidden;
    web.textContent = viewer.hidden ? "웹에서 보기" : "웹 보기 닫기";
    web.setAttribute("aria-expanded", String(!viewer.hidden));
    window.scrollTo(0, scrollPosition);
  });
  if (doc.slides.some(slide => slide.image === "slide-example.png")) {
    add(viewer, "p", "임시 예시 이미지").className = "slide-example-note";
  }
  for (const slide of doc.viewerSlides ?? doc.slides.filter(slide => !slide.cover)) {
    const entry = add(viewer, "div", "");
    entry.className = "viewer-entry";
    add(entry, "h4", slide.title);
    const frame = add(entry, "div", "");
    frame.className = "viewer-slide-frame";
    clickableSlide(frame, slide);
    if (slide.description) add(frame, "p", slide.description).className = "slide-description";
  }
  if (doc.parts) {
    const marks = "①②③④⑤⑥";
    const nav = add(card, "nav", "");
    nav.className = "doc-part-nav";
    nav.setAttribute("aria-label", doc.title + " 소목차");
    doc.parts.forEach((part, i) => {
      const id = (doc.section || "doc" + index) + "-part-" + (i + 1);
      link(nav, marks[i] + " " + part.title, "#" + id);
      const row = add(card, "div", "");
      row.className = "doc-part";
      row.id = id;
      const head = add(row, "div", "");
      add(head, "h4", marks[i] + " " + part.title);
      if (part.pages) add(head, "p", "PDF " + part.pages + "쪽").className = "kicker";
      const list = add(head, "ul", "");
      for (const chapter of part.chapters) add(list, "li", chapter);
      const grid = add(row, "div", "");
      grid.className = "doc-part-slides";
      for (const slide of part.slides) clickableSlide(grid, slide);
    });
  }
});
for (const field of document.querySelectorAll("[data-contact]")) {
  const kind = field.dataset.contact;
  const value = p.contact[kind];
  if (!value) continue;
  const href = kind === "phone" ? "tel:" + value.replace(/[^+\d]/g, "") : "mailto:" + value;
  field.replaceChildren();
  link(field, value, href);
}

// played-game cards open a small gallery of play records
const gameGallery = add(document.body, "dialog", "");
gameGallery.className = "slide-dialog game-gallery";
gameGallery.setAttribute("aria-label", "플레이 기록 사진");
const galleryBar = add(gameGallery, "div", "");
galleryBar.className = "game-gallery-bar";
const previousPhoto = documentButton(galleryBar, "이전");
const galleryCaption = add(galleryBar, "span", "");
galleryCaption.setAttribute("aria-live", "polite");
const nextPhoto = documentButton(galleryBar, "다음");
const closeGallery = documentButton(galleryBar, "닫기");
const galleryImage = add(gameGallery, "img", "");
let galleryPhotos = [];
let galleryIndex = 0;
function changeGalleryPhoto(offset) {
  galleryIndex = (galleryIndex + offset + galleryPhotos.length) % galleryPhotos.length;
  const photo = galleryPhotos[galleryIndex];
  galleryImage.src = photo.image;
  galleryImage.alt = photo.title;
  galleryCaption.textContent = (galleryIndex + 1) + " / " + galleryPhotos.length + " · " + photo.title;
}
previousPhoto.addEventListener("click", () => changeGalleryPhoto(-1));
nextPhoto.addEventListener("click", () => changeGalleryPhoto(1));
closeGallery.addEventListener("click", () => gameGallery.close());
for (const card of document.querySelectorAll(".played-card")) {
  const photos = (p.gameGalleries || {})[card.dataset.gameGallery] ?? [];
  if (!photos.length) continue;
  card.setAttribute("aria-haspopup", "dialog");
  card.addEventListener("click", () => {
    galleryPhotos = photos;
    galleryIndex = 0;
    previousPhoto.disabled = nextPhoto.disabled = photos.length === 1;
    changeGalleryPhoto(0);
    gameGallery.showModal();
  });
}
const profile = p.profile;
byId("education").textContent = profile.education || "준비 중";
const toolList = add(byId("profile-tools"), "ul", "");
toolList.className = "profile-tool-list";
for (const tool of profile.tools) {
  const item = add(toolList, "li", "");

  if (tool.icon) {
    const icon = add(item, "img", "");
    icon.src = tool.icon;
    icon.alt = "";
  } else {
    const icon = add(item, "span", tool.symbol);
    icon.setAttribute("aria-hidden", "true");

  }
  add(item, "span", tool.name).className = "profile-tool-name";
}
byId("profile-extra").textContent = profile.extra || "준비 중";
if (byId("profile-genre")) byId("profile-genre").textContent = profile.favoriteGenre || "준비 중";
if (profile.photo) {
  const photo = byId("profile-photo");
  photo.replaceChildren();
  const image = add(photo, "img", "");
  image.src = profile.photo;
  image.alt = p.name + " 프로필 사진";
}

const sections = [...document.querySelectorAll("main > section")];
const sectionLinks = sections.map((section, index) => {
  const label = section.getAttribute("aria-label") || section.querySelector("h2").textContent;
  const anchor = link(byId("contents"), "", "#" + section.id);
  anchor.addEventListener("click", event => { event.preventDefault(); section.scrollIntoView({ behavior: "smooth", block: "start" }); });
  add(anchor, "span", String(index + 1)).className = "contents-number";
  add(anchor, "span", label);
  anchor.setAttribute("aria-label", (index + 1) + " " + label);
  // section title: numbered, and a click lines the section up under the top bar
  const heading = section.querySelector("h2");
  if (heading) {
    const jump = document.createElement("a");
    jump.href = "#" + section.id;
    jump.className = "section-jump";
    const number = document.createElement("span");
    number.className = "section-number";
    number.textContent = String(index + 1);
    const label = document.createElement("span");
    label.className = "section-label";
    label.append(...heading.childNodes);
    jump.append(number, label);
    heading.append(jump);
    jump.addEventListener("click", event => {
      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  return anchor;
});
function currentSection() {
  const viewport = document.documentElement;
  if (window.scrollY + viewport.clientHeight >= viewport.scrollHeight - 2) {
    return sections.length - 1;
  }
  return Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= byId("top").offsetHeight + 16));
}
let activeSection = -1;
function updateContents() {
  const current = Math.max(0, currentSection());
  if (current === activeSection) return;
  const direction = activeSection < 0 ? "" : current > activeSection ? "forward" : "backward";
  activeSection = current;
  sectionLinks.forEach((anchor, index) => {
    if (index === current) {
      anchor.dataset.arrival = direction;
      anchor.setAttribute("aria-current", "location");
    } else {
      anchor.removeAttribute("aria-current");
      delete anchor.dataset.arrival;
    }
  });
}
window.addEventListener("scroll", updateContents, { passive: true });
function updateHeaderHeight() {
  document.documentElement.style.setProperty("--header-height", byId("top").offsetHeight + "px");
  updateContents();
}
new ResizeObserver(updateHeaderHeight).observe(byId("top"));
updateHeaderHeight();
updateContents();
document.querySelector("#top .brand").addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo(0, 0);
});
document.querySelector(".remote").addEventListener("click", event => {
  const move = event.target.closest("button")?.dataset.move;
  const current = currentSection();
  if (move === "home" || (move === "previous" && current <= 0)) {
    window.scrollTo(0, 0);
  } else if (move === "previous") {
    sections[current - 1].scrollIntoView();
  } else if (move === "next") {
    sections[Math.min(current + 1, sections.length - 1)].scrollIntoView();
  }
});





















