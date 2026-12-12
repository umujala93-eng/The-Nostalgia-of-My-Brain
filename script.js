			/* =========================================================================
			UJALA-OS— WINDOW MANAGER, AUDIO ENGINE + INTERACTIVE APPS
			========================================================================= */

			// ----------------------- ENGLISH / PUNJABI TRANSLATION ENGINE -----------------------
			let englishMode = false;
			function tr(pa, en) { return englishMode ? en : pa; }

			function toggleEnglishMode() {
			englishMode = !englishMode;
			applyLanguage();
			playSfx('beep');
			morSay(tr(
			'Punjabi / Urdu mode wapis aa gaya!! Khush Ho Nah?!! 🇵🇰🦚',
			'English Mode ON! Everything on UjalaOS is now translated into English WOO HOO!! 🌐🦚'
			));
			}

			function applyLanguage() {
			// 1. Update all elements tagged with data-pa / data-en (HTML text, marquees, buttons, window titles, SVG labels)
			document.querySelectorAll('[data-pa][data-en]').forEach(el => {
			el.textContent = englishMode ? el.getAttribute('data-en') : el.getAttribute('data-pa');
			});

			// 2. Update translate toggle controls
			const tBtn = document.getElementById('translateToggleBtn');
			if (tBtn) tBtn.textContent = englishMode ? '🇵🇰 Punjabi' : '🌐 English';
			const sBtn = document.getElementById('startTranslateBtn');
			if (sBtn) sBtn.textContent = englishMode ? '🇵🇰 Switch Back to Punjabi / Urdu' : '🌐 Translate Everything to English';

			// 3. Update stateful buttons (Drums/Dhol, Folk Strings/Tumbi, Party/Dhamaal)
			const playBtn = document.getElementById('playBeatBtn');
			if (playBtn) playBtn.textContent = isBeatPlaying ? '⏹ STOP' : tr('▶ PLAY DHOL', '▶ PLAY DRUMS');
			const qBtn = document.getElementById('soundQuickBtn');
			if (qBtn) qBtn.textContent = isBeatPlaying ? tr('⏹ Stop Dhol', '⏹ Stop Drums') : tr('🔊 Dhol Beat', '🔊 Drum Beat');
			const tumbiBtn = document.getElementById('tumbiToggleBtn');
			if (tumbiBtn) tumbiBtn.textContent = `${tr('🪕 Tumbi', '🪕 Folk Strings')}: ${tumbiEnabled ? 'ON' : 'OFF'}`;
			const dhBtn = document.getElementById('dhamaalBtn');
			if (dhBtn) dhBtn.textContent = dhamaalActive ? '🛑 Stop!' : tr('🔥 Dhamaal!', '🪩 Party Mode!');

			// 4. Update Winamp track display
			const trackEl = document.getElementById('trackTitle');
			if (trackEl && typeof TRACKS !== 'undefined') {
			const t = TRACKS[currentTrackIdx];
			trackEl.textContent = `▶ ${englishMode ? t.enName : t.name}`;
			}

			// 5. Update Taskbar tab labels
			const wMehndi = document.getElementById('win-mehndi');
			if (wMehndi) wMehndi.setAttribute('data-title', tr('Mehndi_Studio.exe', 'Henna_Studio.exe'));
			const wWinamp = document.getElementById('win-winamp');
			if (wWinamp) wWinamp.setAttribute('data-title', tr('Winamp_Dhol.exe', 'Winamp_Drums.exe'));
			const wChat = document.getElementById('win-chat');
			if (wChat) wChat.setAttribute('data-title', 'Chat Zone');
			if (typeof renderTaskbar === 'function') renderTaskbar();

			// 6. Update Truck Art Shayari <select>
				// preset values & live banner
				const sel = document.getElementById('shayariPreset');
				if (sel && typeof raceState !== 'undefined') {
				Array.from(sel.options).forEach(opt => {
				const pv = opt.getAttribute('data-pa-val');
				const ev = opt.getAttribute('data-en-val');
				if (pv && ev) opt.value = englishMode ? ev : pv;
				});
				const customInp = document.getElementById('customShayariInput');
				if (customInp && !customInp.value.trim()) {
				raceState.shayari = sel.value;
				}
				}
				if (typeof updateRaceHud === 'function') updateRaceHud();

				// 7. Update input placeholders
				const chatInp = document.getElementById('chatInput');
				if (chatInp) chatInp.placeholder = tr('Spill the tea!', 'Say hello or chat...');
				const termInp = document.getElementById('termInput');
				if (termInp) termInp.placeholder = tr(
				'Type help, about, skills, bhangra, mehndi, peacock, english.',
				'Type help, about, skills, drums, henna, peacock, translate...'
				);

				// 8. Re-render Guestbook and update open popup OK buttons
				if (typeof renderGuestbook === 'function') renderGuestbook();
				document.querySelectorAll('.popup-ok-btn').forEach(b => {
				b.textContent = tr('OKAY 🤗', 'OKAY 🤖');
				});
				}

				function openHeartNote() {
				openPopup(
				'❤️ Thank You For Visiting!',
				tr(
				'<b>Shukriya &amp; Thank you for visiting this Interactive Art Space!</b><br><br>Play around,and leave your mark.✒️ Hope to see you soon!🫣 &lt;3',
						'<b>Thank you for visiting this Interactive Art Space!</b><br><br>Play around,and leave your mark.✒️ Hope to see you soon!🫣 &lt;3'
								)
								);
								}

								// ----------------------- WINDOW MANAGER (DRAG, FOCUS, TASKBAR) -----------------------
								let topZ = 50;
								let activeWinId = 'win-about';

								function focusWin(id) {
								const el = document.getElementById(id);
								if (!el) return;
								document.querySelectorAll('.win98-window').forEach(w => w.classList.remove('active'));
								el.classList.remove('closed', 'minimized');
								el.classList.add('active');
								el.style.zIndex = ++topZ;
								activeWinId = id;
								renderTaskbar();
								}

								function openWin(id) {
								focusWin(id);
								playSfx('beep');
								if (id === 'win-truck' && typeof showTruckAskIfIdle === 'function') {
								showTruckAskIfIdle();
								}
								}

								function closeWin(id) {
								const el = document.getElementById(id);
								if (!el) return;
								el.classList.add('closed');
								el.classList.remove('active', 'minimized');
								if (activeWinId === id) activeWinId = null;
								if (id === 'win-truck' && typeof pauseTruckRace === 'function') {
								pauseTruckRace();
								}
								// Focus next topmost open window if any remains visible
								const remaining = Array.from(document.querySelectorAll('.win98-window:not(.closed):not(.minimized)'))
								.filter(w => w.id)
								.sort((a, b) => (parseInt(b.style.zIndex, 10) || 0) - (parseInt(a.style.zIndex, 10) || 0));
								if (remaining.length) {
								remaining[0].classList.add('active');
								activeWinId = remaining[0].id;
								}
								renderTaskbar();
								playSfx('beep');
								}

								function minWin(id) {
								const el = document.getElementById(id);
								if (!el) return;
								el.classList.add('minimized');
								el.classList.remove('active');
								if (activeWinId === id) activeWinId = null;
								renderTaskbar();
								}

								function renderTaskbar() {
								const bar = document.getElementById('taskbarWindows');
								const openWins = Array.from(document.querySelectorAll('.win98-window:not(.closed):not(.win98-popup)'));
								bar.innerHTML = openWins.map(w => {
								const isAct = w.classList.contains('active') && !w.classList.contains('minimized');
								const label = w.getAttribute('data-title') || w.id;
								return `<button class="taskbar-tab ${isAct ? 'active-tab' : ''}" onclick="toggleTaskbarWin('${w.id}')">${label}</button>`;
								}).join('');
								}

								function toggleTaskbarWin(id) {
								const el = document.getElementById(id);
								if (!el) return;
								if (el.classList.contains('minimized') || !el.classList.contains('active')) {
								focusWin(id);
								} else {
								minWin(id);
								}
								}

								function initDraggableWindows() {
								document.querySelectorAll('.win98-window').forEach(win => {
								win.addEventListener('mousedown', (e) => {
								if (e.target.closest('.title-bar-controls')) return;
								focusWin(win.id);
								});
								const bar = win.querySelector('.title-bar');
								if (!bar) return;
								let dragging = false, startX = 0, startY = 0, origL = 0, origT = 0;

								bar.addEventListener('mousedown', (e) => {
								if (e.target.closest('.title-bar-controls') || e.target.tagName === 'BUTTON') return;
								dragging = true;
								focusWin(win.id);
								startX = e.clientX;
								startY = e.clientY;
								origL = win.offsetLeft;
								origT = win.offsetTop;
								e.preventDefault();
								});
								window.addEventListener('mousemove', (e) => {
								if (!dragging) return;
								win.style.left = `${origL + (e.clientX - startX)}px`;
								win.style.top = `${Math.max(0, origT + (e.clientY - startY))}px`;
								});
								window.addEventListener('mouseup', () => { dragging = false; });
								});
								}

								function cascadeWindows() {
								let offset = 0;
								document.querySelectorAll('.win98-window:not(.closed)').forEach(w => {
								w.classList.remove('minimized');
								w.style.left = `${262 + offset * 28}px`;
								w.style.top = `${16 + offset * 26}px`;
								w.style.zIndex = ++topZ;
								offset++;
								});
								renderTaskbar();
								}

								function openAllChaos() {
								const ids = ['win-about', 'win-creative', 'win-paint', 'win-mehndi', 'win-winamp', 'win-truck', 'win-terminal', 'win-chat', 'win-nokia', 'win-guestbook'];
								ids.forEach((id, i) => {
								const w = document.getElementById(id);
								w.classList.remove('closed', 'minimized');
								const stepX = Math.max(40, Math.min(145, (window.innerWidth - 262 - 480) / 3));
								w.style.left = `${262 + (i % 4) * stepX}px`;
								w.style.top = `${12 + Math.floor(i / 4) * 125 + (i % 3) * 18}px`;
								w.style.zIndex = ++topZ;
								});
								renderTaskbar();
								playSfx('balle');
								morSay(tr(
								'OYE HOYE!! MAXIMUM WINDOW CHAOS ACTIVATED!! Drag them all around!! 🪟🦚🔥🪬',
								'WHOA!! MAXIMUM WINDOW CHAOS ACTIVATED!! Drag them all around!! 🪟🦚🔥🪬'
								));
								}

								// Start Menu and Wallpaper Toggle
								function toggleStartMenu(e) {
								e.stopPropagation();
								const m = document.getElementById('startMenu');
								const b = document.getElementById('startBtn');
								m.classList.toggle('open');
								b.classList.toggle('open');
								playSfx('beep');
								}
								function closeStartMenu() {
								document.getElementById('startMenu').classList.remove('open');
								document.getElementById('startBtn').classList.remove('open');
								}
								let wallpaperMode = 0;
								function toggleWallpaper() {
								const desk = document.getElementById('desktopViewport');
								wallpaperMode = (wallpaperMode + 1) % 3;
								desk.classList.remove('wallpaper-night', 'wallpaper-teal');
								if (wallpaperMode === 0) {
								morSay('Sunset waterfront photo wallpaper is back!! 🌅🦚');
								} else if (wallpaperMode === 1) {
								desk.classList.add('wallpaper-night');
								morSay(tr(
								'Chamakpatti Starry Mehndi Night wallpaper activated! ✨🪔🦚',
								'Sparkling Starry Henna Night wallpaper activated! ✨🪔🦚'
								));
								} else {
								desk.classList.add('wallpaper-teal');
								morSay(tr(
								'Classic Windows 98 Teal + Golden Mehndi wallpaper activated! 🖥️🪔🪷',
								'Classic Windows 98 Teal + Golden Henna wallpaper activated! 🖥️🪔🪷'
								));
								}
								playSfx('beep');
								}

								// ----------------------- CREATIVE WORKS TABS-----------------------
								const HS_ART_IMAGES = ["high-school-art-1.webp", "high-school-art-2.webp", "high-school-art-3.webp", "high-school-art-4.webp", "high-school-art-5.webp"];
								const STUDIO_ART_PIECES = [{"title": "Pattern Anxiety", "src": "studio-pattern-anxiety.webp"}, {"title": "Too Many Hands", "src": "studio-too-many-hands.webp"}];
								let currentLightboxIdx = 0;
								let currentLightboxGallery = 'hs';

								function openCreativeTab(liEl, tabId) {
								document.querySelectorAll('#win-creative .creative-tab-content').forEach(c => c.style.display = 'none');
								document.querySelectorAll('#win-creative [role="tab"]').forEach(t => t.setAttribute('aria-selected', 'false'));
								document.getElementById(tabId).style.display = 'block';
								liEl.setAttribute('aria-selected', 'true');
								playSfx('beep');
								}

								function openStudioGallery() {
								focusWin('win-creative');
								const tabBtn = document.getElementById('tabBtnStudio');
								if (tabBtn) openCreativeTab(tabBtn, 'tabStudioGallery');
								}

								function openHighSchoolArt() {
								focusWin('win-creative');
								const tabBtn = document.getElementById('tabBtnHighSchool');
								if (tabBtn) openCreativeTab(tabBtn, 'tabHighSchoolArt');
								}

								function openYourStudioGallery() {
								focusWin('win-creative');
								const tabBtn = document.getElementById('tabBtnYourStudio');
								if (tabBtn) openCreativeTab(tabBtn, 'tabYourStudioGallery');
								}

								STUDIO_ART_PIECES.push({"type": "video", "title": "Depressed", "src": "depressed.mp4", "poster": "depressed-poster.webp"});

								function renderStudioGallery() {
								const grid = document.getElementById('studioArtGrid');
								if (!grid) return;
								grid.innerHTML = STUDIO_ART_PIECES.map((piece, idx) => {
								if (piece.type === 'video') {
								return `
								<div class="studio-art-card wide" onclick="openArtLightbox(${idx}, 'studio')">
									<div class="studio-thumb-wrap">
										<img src="${piece.poster}" alt="${piece.title}" loading="lazy" decoding="async" />
										<span class="studio-play-badge">▶ PLAY FILM · 0:10</span>
									</div>
									<div class="studio-art-caption">${piece.title}</div>
								</div>
								`;
								}
								return `
								<div class="studio-art-card" onclick="openArtLightbox(${idx}, 'studio')">
									<img src="${piece.src}" alt="${piece.title}" loading="lazy" decoding="async" />
									<div class="studio-art-caption">${piece.title}</div>
								</div>
								`;
								}).join('');
								}

								function renderHighSchoolArt() {
								const grid = document.getElementById('hsArtGrid');
								if (!grid) return;
								grid.innerHTML = HS_ART_IMAGES.map((src, idx) => {
								const isLastOdd = (HS_ART_IMAGES.length % 2 === 1) && (idx === HS_ART_IMAGES.length - 1);
								return `<div class="hs-art-frame ${isLastOdd ? 'wide' : ''}" onclick="openArtLightbox(${idx}, 'hs')">
									<img src="${src}" alt="High School Artwork" loading="lazy" decoding="async" />
								</div>`;
								}).join('');
								}

								function escapeGalleryHtml(str) {
	return String(str == null ? '' : str)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

const YOUR_GALLERY_STORAGE_KEY = 'ujalaos_your_gallery_v1';
								let YOUR_ART_PIECES = [];

								function renderYourStudioGallery() {
								const grid = document.getElementById('yourArtGrid');
								if (!grid) return;
								if (!YOUR_ART_PIECES.length) {
								grid.innerHTML = `
								<div style="grid-column:span 2; text-align:center; padding:20px 10px; background:#fffef8; border:2px dashed #b87300; color:#6b1108;">
									<div style="font-size:24px; margin-bottom:4px;">🎨🖌️✨</div>
									<div style="font-weight:bold; font-size:12px;">No visitor paintings yet — be the first!</div>
									<div style="font-size:11px; color:#555; margin:4px 0 8px;">
										Open MS Paint 98, draw anything you like, and click <b>Pin to Gallery</b>.
									</div>
									<button class="win-btn win-btn-green" onclick="openWin('win-paint')">🖌️ Open MS Paint 98</button>
								</div>
								`;
								return;
								}
								grid.innerHTML = YOUR_ART_PIECES.map((piece, idx) => {
								const label = escapeGalleryHtml(piece.title || 'Visitor Masterpiece');
								const artist = piece.artist ? ` — ${escapeGalleryHtml(piece.artist)}` : '';
								return `
								<div class="studio-art-card" onclick="openArtLightbox(${idx}, 'yours')">
									<img src="${piece.src}" alt="${label}" loading="lazy" decoding="async" style="height:130px; background:#fff;" />
									<div class="studio-art-caption">${label}${artist}</div>
								</div>
								`;
								}).join('');
								}

								async function fetchYourGalleryFromCloud() {
								const dbBase = typeof getCloudDbBase === 'function' ? getCloudDbBase() : '';
								const badge = document.getElementById('yourGallerySyncBadge');
								if (!dbBase) return;
								try {
								const res = await fetch(`${dbBase}/your_gallery.json`, { cache: 'no-store' });
								if (!res.ok) throw new Error('HTTP ' + res.status);
								const data = await res.json();
								const list = data && typeof data === 'object'
								? Object.values(data)
								.filter(x => x && typeof x.src === 'string' && x.src.startsWith('data:image/'))
								.sort((a, b) => (b.ts || 0) - (a.ts || 0))
								.slice(0, 40)
								: [];
								if (list.length) {
								YOUR_ART_PIECES = list;
								try { localStorage.setItem(YOUR_GALLERY_STORAGE_KEY, JSON.stringify(list.slice(0, 12))); } catch (e) {}
								}
								if (badge) badge.textContent = '🟢 LIVE';
								renderYourStudioGallery();
								} catch (e) {
								if (badge) badge.textContent = '💾 LOCAL';
								}
								}

								function initYourStudioGallery() {
								try {
								const saved = JSON.parse(localStorage.getItem(YOUR_GALLERY_STORAGE_KEY) || '[]');
								if (Array.isArray(saved) && saved.length) YOUR_ART_PIECES = saved;
								} catch (e) {}
								renderYourStudioGallery();
								fetchYourGalleryFromCloud();
								setInterval(fetchYourGalleryFromCloud, 15000);
								}

								function openArtLightbox(idx, gallery = 'hs') {
								currentLightboxGallery = gallery;
								const titleEl = document.getElementById('lightboxTitle');
								const imgEl = document.getElementById('lightboxImg');
								const vidEl = document.getElementById('lightboxVideo');
								if (vidEl) {
								vidEl.pause();
								}
								if (gallery === 'studio') {
								if (!STUDIO_ART_PIECES.length) return;
								currentLightboxIdx = (idx + STUDIO_ART_PIECES.length) % STUDIO_ART_PIECES.length;
								const piece = STUDIO_ART_PIECES[currentLightboxIdx];
								if (piece.type === 'video' && vidEl) {
									imgEl.style.display = 'none';
									vidEl.style.display = 'block';
									vidEl.poster = piece.poster || '';
									if (vidEl.getAttribute('src') !== piece.src) {
									vidEl.src = piece.src;
									}
									vidEl.currentTime = 0;
									vidEl.play().catch(() => {});
									} else {
									if (vidEl) {
									vidEl.style.display = 'none';
									vidEl.removeAttribute('src');
									vidEl.load();
									}
									imgEl.style.display = 'block';
									imgEl.src = piece.src;
									imgEl.alt = piece.title;
									}
									if (titleEl) titleEl.textContent = `🎨 My Studio Gallery — ${piece.title}`;
									document.getElementById('lightboxCounter').textContent = `${currentLightboxIdx + 1} / ${STUDIO_ART_PIECES.length}`;
									} else if (gallery === 'yours') {
									if (!YOUR_ART_PIECES.length) return;
									currentLightboxIdx = (idx + YOUR_ART_PIECES.length) % YOUR_ART_PIECES.length;
									const piece = YOUR_ART_PIECES[currentLightboxIdx];
									if (vidEl) {
									vidEl.style.display = 'none';
									vidEl.removeAttribute('src');
									vidEl.load();
									}
									imgEl.style.display = 'block';
									imgEl.src = piece.src;
									imgEl.alt = piece.title || 'Visitor Artwork';
									const by = piece.artist ? ` by ${piece.artist}` : '';
									if (titleEl) titleEl.textContent = `✏️ Your Studio Gallery — ${piece.title || 'Visitor Artwork'}${by}`;
									document.getElementById('lightboxCounter').textContent = `${currentLightboxIdx + 1} / ${YOUR_ART_PIECES.length}`;
									} else {
									if (!HS_ART_IMAGES.length) return;
									currentLightboxIdx = (idx + HS_ART_IMAGES.length) % HS_ART_IMAGES.length;
									if (vidEl) {
									vidEl.style.display = 'none';
									vidEl.removeAttribute('src');
									vidEl.load();
									}
									imgEl.style.display = 'block';
									imgEl.src = HS_ART_IMAGES[currentLightboxIdx];
									imgEl.alt = 'High School Artwork';
									if (titleEl) titleEl.textContent = '🖼️ High School Art — Full View';
									document.getElementById('lightboxCounter').textContent = `${currentLightboxIdx + 1} / ${HS_ART_IMAGES.length}`;
									}
									document.getElementById('artLightbox').classList.add('active');
									playSfx('beep');
									}

									function navLightbox(dir) {
									openArtLightbox(currentLightboxIdx + dir, currentLightboxGallery);
									}

									function closeArtLightbox() {
									const vidEl = document.getElementById('lightboxVideo');
									if (vidEl) {
									vidEl.pause();
									vidEl.removeAttribute('src');
									vidEl.load();
									vidEl.style.display = 'none';
									}
									document.getElementById('artLightbox').classList.remove('active');
									playSfx('beep');
									}

									// ----------------------- INTERACTIVE TERMINAL -----------------------
									function appendTerm(text, color = '#39ff14') {
									const out = document.getElementById('termOut');
									const div = document.createElement('div');
									div.style.color = color;
									div.innerHTML = text;
									out.appendChild(div);
									out.scrollTop = out.scrollHeight;
									}
									function initTerminal() {
									appendTerm('UjalaOS [Version 2002.12] — <span data-pa="Shaan-e-Punjab Creative Shell" data-en="Pride of Punjab Creative Shell">Shaan-e-Punjab Creative Shell</span>', '#ffdd00');
								appendTerm('(c) Ujala Mazhar. Type <b>help</b> to see available commands (or <b>english</b> to translate).<br>', '#00f5d4');
									}
									function runTerminalCmd() {
									const inp = document.getElementById('termInput');
									const raw = inp.value.trim();
									if (!raw) return;
									inp.value = '';
									appendTerm(`C:\\UJALA&gt; ${raw.replace(/[<>]/g, '')}`, '#ffffff');
									const cmd = raw.toLowerCase();
									if (cmd === 'help') {
									appendTerm(tr(
									'Commands: <b>about</b>, <b>skills</b>, <b>art</b>, <b>paint</b>, <b>mehndi</b>, <b>bhangra</b>, <b>peacock</b>, <b>english</b>, <b>clear</b>',
									'Commands: <b>about</b>, <b>skills</b>, <b>art</b>, <b>paint</b>, <b>henna</b>, <b>drums</b>, <b>peacock</b>, <b>translate</b>, <b>clear</b>'
									));
									} else if (cmd === 'english' || cmd === 'translate' || cmd === 'punjabi') {
									toggleEnglishMode();
									appendTerm(tr('🇵🇰 Switched to Punjabi / Urdu mode!', '🌐 Translated entire website into English!'), '#ffdd00');
									} else if (cmd === 'about') {
									appendTerm(' Welcome to our interactive 90s/2000s digital art space! Play around!. ✨', '#ffdd00');
									} else if (cmd === 'skills') {
											} else if (cmd === 'paint') {
											openWin('win-paint');
											appendTerm('Launching Windows 98 MS_Paint.exe...', '#39ff14');
											} else if (cmd === 'art') {
											openWin('win-creative');
											appendTerm('Opening My_Creative_Works.exe...', '#ff66cc');
											} else if (cmd === 'mehndi' || cmd === 'henna') {
											openWin('win-mehndi');
											appendTerm(tr('Opening Lahore Bridal Mehndi Studio...', 'Opening Lahore Bridal Henna Studio...'), '#ffdd00');
											} else if (cmd === 'bhangra' || cmd === 'drums' || cmd === 'dhol') {
											if (!isBeatPlaying) toggleBhangraBeat();
											playDholRoll();
											appendTerm(tr('🥁 CHAK DE PHATTE!! Dhol + Tumbi started!!', '🥁 LET\'S ROCK IT!! Punjabi Drums + Folk Strings started!!'), '#39ff14');
											} else if (cmd === 'peacock') {
											pokeMor();
											appendTerm(tr('🦚 Chacha Mor fanned his royal iridescent feathers!!', '🦚 Uncle Peacock fanned his royal iridescent feathers!!'), '#00f5d4');
											} else if (cmd === 'clear' || cmd === 'cls') {
											document.getElementById('termOut').innerHTML = '';
											} else {
											appendTerm(`'${raw.replace(/[<>]/g, '')}' is not recognized. Type <b>help</b> for commands!`, '#ff6666');
											}
											}

											// ----------------------- WEB AUDIO ENGINE (DHOL, TUMBI, SFX) -----------------------
											let audioCtx = null;
											let isBeatPlaying = false;
											let tumbiEnabled = true;
											let bpm = 126;
											let beatStep = 0;
											let beatTimer = null;
											let trackSeconds = 0;
											let trackClockTimer = null;
											let currentTrackIdx = 0;
											let analyserBars = new Array(24).fill(4);

											const TRACKS = [
											{ name: "01_Billo_De_Ghar_DJ_Butt_2002.mp3", enName: "01_Punjabi_Party_Beat_DJ_Butt_2002.mp3", scale: [659.25, 739.99, 783.99, 880.00, 783.99, 739.99, 659.25, 587.33], baseBpm: 126 },
											{ name: "02_Gujranwala_Bhangra_128kbps.mp3", enName: "02_Gujranwala_Folk_Dance_128kbps.mp3", scale: [587.33, 659.25, 739.99, 880.00, 739.99, 659.25, 587.33, 523.25], baseBpm: 138 },
											{ name: "03_Lahore_Tumbi_Trance_Mix.mp3", enName: "03_Lahore_Folk_Strings_Mix.mp3", scale: [698.46, 783.99, 880.00, 987.77, 880.00, 783.99, 698.46, 659.25], baseBpm: 144 }
											];

											function ensureAudio() {
	if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
	if (audioCtx.state !== 'running') audioCtx.resume().catch(() => {});
}

// ----------------------- MOBILE AUDIO UNLOCK (iPhone / Android) -----------------------
// Phones only allow sound after a real tap, and iPhones mute Web Audio when the
// silent switch is on. This unlocks audio on the first tap and keeps it working.
(function setupMobileAudio() {
	try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
	const SILENT_WAV = 'data:audio/wav;base64,UklGRvQHAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YdAHAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
	let silentEl = null;
	function unlockAudio() {
		try {
			ensureAudio();
			// Play one silent sample inside the tap so the browser marks audio as allowed
			const buf = audioCtx.createBuffer(1, 1, 22050);
			const src = audioCtx.createBufferSource();
			src.buffer = buf;
			src.connect(audioCtx.destination);
			src.start(0);
			// A looping silent <audio> tag lets iPhones play sound even with the silent switch on
			if (!silentEl) {
				silentEl = new Audio(SILENT_WAV);
				silentEl.loop = true;
				silentEl.setAttribute('playsinline', '');
				silentEl.setAttribute('x-webkit-airplay', 'deny');
			}
			silentEl.play().catch(() => {});
		} catch (e) {}
		if (audioCtx && audioCtx.state === 'running') {
			['touchend', 'pointerup', 'click', 'keydown'].forEach(ev => document.removeEventListener(ev, unlockAudio, true));
		}
	}
	['touchend', 'pointerup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, true));
	// Resume sound after switching apps or locking the phone
	document.addEventListener('visibilitychange', () => {
		if (!document.hidden && audioCtx && audioCtx.state !== 'running') {
			audioCtx.resume().catch(() => {});
			if (silentEl && isBeatPlaying) silentEl.play().catch(() => {});
		}
	});
})();

											function playDholBass(accent = 1.0) {
											ensureAudio();
											const now = audioCtx.currentTime;
											const osc = audioCtx.createOscillator();
											const gain = audioCtx.createGain();
											osc.type = 'triangle';
											osc.frequency.setValueAtTime(118, now);
											osc.frequency.exponentialRampToValueAtTime(54, now + 0.14);
											gain.gain.setValueAtTime(0.4 * accent, now);
											gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
											osc.connect(gain); gain.connect(audioCtx.destination);
											osc.start(now); osc.stop(now + 0.23);
											bumpEq(0, 8, 42 * accent);
											}

											function playDholTilla(accent = 1.0) {
											ensureAudio();
											const now = audioCtx.currentTime;
											const osc = audioCtx.createOscillator();
											const gain = audioCtx.createGain();
											osc.type = 'sine';
											osc.frequency.setValueAtTime(370, now);
											osc.frequency.exponentialRampToValueAtTime(240, now + 0.06);
											gain.gain.setValueAtTime(0.22 * accent, now);
											gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
											osc.connect(gain); gain.connect(audioCtx.destination);
											osc.start(now); osc.stop(now + 0.1);
											bumpEq(8, 16, 36 * accent);
											}

											function playTumbiNote(freq) {
											ensureAudio();
											const now = audioCtx.currentTime;
											const osc = audioCtx.createOscillator();
											const filter = audioCtx.createBiquadFilter();
											const gain = audioCtx.createGain();
											osc.type = 'sawtooth';
											osc.frequency.setValueAtTime(freq, now);
											filter.type = 'bandpass'; filter.frequency.value = freq * 2.2; filter.Q.value = 3.5;
											gain.gain.setValueAtTime(0.15, now);
											gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
											osc.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
											osc.start(now); osc.stop(now + 0.17);
											bumpEq(15, 24, 42);
											}

											function stepBhangra() {
											const s = beatStep % 8;
											if (s === 0) { playDholBass(1.1); playDholTilla(0.9); }
											else if (s === 2) { playDholTilla(0.75); }
											else if (s === 3) { playDholBass(0.85); playDholTilla(0.95); }
											else if (s === 4) { playDholTilla(0.7); }
											else if (s === 6) { playDholBass(1.0); playDholTilla(0.85); }
											else if (s === 7) { playDholTilla(1.0); }
											if (tumbiEnabled && (s === 0 || s === 2 || s === 3 || s === 5 || s === 6 || s === 7)) {
											const scale = TRACKS[currentTrackIdx].scale;
											playTumbiNote(scale[beatStep % scale.length]);
											}
											beatStep++;
											}

											function toggleBhangraBeat() {
											ensureAudio();
											const btn = document.getElementById('playBeatBtn');
											const qBtn = document.getElementById('soundQuickBtn');
											const morSvg = document.getElementById('morSvg');
											if (isBeatPlaying) {
											isBeatPlaying = false;
											clearInterval(beatTimer); clearInterval(trackClockTimer);
											btn.textContent = tr('▶ PLAY DHOL', '▶ PLAY DRUMS');
											qBtn.textContent = tr('🔊 Dhol Beat', '🔊 Drum Beat');
											morSvg.classList.remove('dancing');
											} else {
											isBeatPlaying = true;
											startBeatLoop();
											trackClockTimer = setInterval(() => {
											trackSeconds++;
											document.getElementById('winampTimer').textContent =
											`${String(Math.floor(trackSeconds / 60)).padStart(2, '0')}:${String(trackSeconds % 60).padStart(2, '0')}`;
											}, 1000);
											btn.textContent = '⏹ STOP';
											qBtn.textContent = tr('⏹ Stop Dhol', '⏹ Stop Drums');
											morSvg.classList.add('dancing');
											morSay(tr(
											'Oye hoye!! Dhol vajj gaya! Chacha Mor is dancing!! 🥁🦚',
											'Woohoo!! The drums are playing! Uncle Peacock is dancing!! 🥁🦚'
											));
											}
											}

											function startBeatLoop() {
											clearInterval(beatTimer);
											stepBhangra();
											beatTimer = setInterval(stepBhangra, (60 / bpm / 2) * 1000);
											}
											function updateBpm(val) {
											bpm = Number(val);
											document.getElementById('bpmVal').textContent = bpm;
											if (isBeatPlaying) startBeatLoop();
											}
											function toggleTumbi() {
											tumbiEnabled = !tumbiEnabled;
											document.getElementById('tumbiToggleBtn').textContent = `${tr('🪕 Tumbi', '🪕 Folk Strings')}: ${tumbiEnabled ? 'ON' : 'OFF'}`;
											}
											function nextTrack() {
											currentTrackIdx = (currentTrackIdx + 1) % TRACKS.length;
											const t = TRACKS[currentTrackIdx];
											document.getElementById('trackTitle').textContent = `▶ ${englishMode ? t.enName : t.name}`;
											bpm = t.baseBpm;
											document.getElementById('bpmSlider').value = bpm;
											document.getElementById('bpmVal').textContent = bpm;
											trackSeconds = 0;
											if (isBeatPlaying) startBeatLoop(); else playSfx('beep');
											}

											function playDholRoll() {
											ensureAudio();
											[0, 70, 140, 210, 280, 360, 440].forEach((ms, i) => {
											setTimeout(() => { if (i % 2 === 0) playDholBass(1.1); playDholTilla(0.95); }, ms);
											});
											burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 24);
											}

											function playTone(freq, duration, type = 'square', vol = 0.13, delay = 0) {
											ensureAudio();
											const start = audioCtx.currentTime + delay;
											const osc = audioCtx.createOscillator();
											const gain = audioCtx.createGain();
											osc.type = type; osc.frequency.setValueAtTime(freq, start);
											gain.gain.setValueAtTime(vol, start);
											gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
											osc.connect(gain); gain.connect(audioCtx.destination);
											osc.start(start); osc.stop(start + duration + 0.01);
											bumpEq(4, 20, 36);
											}

											function playSfx(kind) {
											ensureAudio();
											if (kind === 'horn') {
											[[523.25,0.14,0],[659.25,0.14,0.14],[783.99,0.14,0.28],[880,0.22,0.42],[783.99,0.34,0.65]].forEach(([f,d,t]) => {
											playTone(f, d, 'sawtooth', 0.14, t); playTone(f*1.007, d, 'square', 0.08, t);
											});
											} else if (kind === 'balle') {
											[523.25, 659.25, 783.99, 1046.5, 880, 1046.5].forEach((f, i) => playTone(f, 0.11, 'triangle', 0.18, i * 0.085));
											playDholBass(1.0);
											burstConfetti(window.innerWidth * 0.5, 200, 28);
											} else if (kind === 'modem') {
											[941, 1336, 2100, 1400, 2400, 1850, 2600].forEach((f, i) => playTone(f, 0.08, 'sawtooth', 0.11, i * 0.08));
											morSay(tr(
											'Dialing PTCL 56k... Mom please don\'t pick up the phone!! 📞',
											'Dialing 56k dial-up internet... Mom please don\'t pick up the phone!! 📞'
											));
											} else if (kind === 'nokia') {
											playNokiaPreset('nokia');
											} else if (kind === 'buzz') {
											playTone(112, 0.36, 'sawtooth', 0.18, 0);
											} else if (kind === 'beep') {
											playTone(860, 0.06, 'square', 0.07, 0);
											}
											}

											// Equalizer Canvas
											function bumpEq(from, to, amount) {
											for (let i = from; i < Math.min(to, analyserBars.length); i++) {
    analyserBars[i] = Math.min(42, Math.max(analyserBars[i], amount * (0.65 + Math.random() * 0.45)));
  }
}
const eqCanvas = document.getElementById('eqCanvas');
const eqCtx = eqCanvas.getContext('2d');
function drawEq() {
  eqCtx.fillStyle = '#020a02';
  eqCtx.fillRect(0, 0, eqCanvas.width, eqCanvas.height);
  const w = eqCanvas.width / analyserBars.length;
  for (let i = 0; i < analyserBars.length; i++) {
    analyserBars[i] = isBeatPlaying ? Math.max(5, analyserBars[i] * 0.87 + Math.random() * 3.5) : Math.max(3, analyserBars[i] * 0.85);
    const h = analyserBars[i];
    const grad = eqCtx.createLinearGradient(0, eqCanvas.height, 0, 0);
    grad.addColorStop(0, '#39ff14'); grad.addColorStop(0.55, '#ffdd00'); grad.addColorStop(1, '#ff0066');
    eqCtx.fillStyle = grad;
    eqCtx.fillRect(i * w + 2, eqCanvas.height - h, w - 4, h);
  }
}

// ----------------------- MEHNDI STUDIO LOGIC -----------------------
let mehndiSparklesOn = true;
let mehndiStampIndex = 0;
function setMehndiStyle(key) {
  const map = {
    bridal: { id: 'mehndiStyleBridal', pa: 'Lahori Bridal Mandala', en: 'Lahore Bridal Mandala' },
    eid: { id: 'mehndiStyleEid', pa: 'Eid Chand-Tara', en: 'Crescent Moon and Star' },
    peacock: { id: 'mehndiStylePeacock', pa: 'Shahi Mor (Peacock) Mehndi', en: 'Royal Peacock Henna' },
    jaali: { id: 'mehndiStyleJaali', pa: 'Punjabi Keri and Jaali', en: 'Punjabi Paisley and Lattice' }
  };
  Object.values(map).forEach(v => document.getElementById(v.id).style.display = 'none');
  const chosen = map[key] || map.bridal;
  const label = englishMode ? chosen.en : chosen.pa;
  document.getElementById(chosen.id).style.display = 'block';
  document.getElementById('mehndiStatus').textContent = `Pattern: ${label} — click hand to stamp!`;
  playTone(760, 0.08, 'triangle', 0.11, 0);
  morSay(tr(
    `Mashallah!! ${chosen.pa} looks super shahi!! 🪷🧿🦚`,
    `Gorgeous!! ${chosen.en} looks super cute!! 🪷🧿🦚`
  ));
}
function setMehndiColor(hex, name) {
  const g = document.getElementById('mehndiInkGroup');
  g.setAttribute('stroke', hex); g.style.color = hex;
  document.getElementById('mehndiStatus').textContent = `Cone: ${name} applied! ✨`;
  playSfx('beep');
}
function toggleMehndiSparkles() {
  mehndiSparklesOn = !mehndiSparklesOn;
  document.getElementById('mehndiSparkles').style.display = mehndiSparklesOn ? 'block' : 'none';
  playSfx('beep');
}
function stampMehndi(evt) {
  const svg = document.getElementById('mehndiHandSvg');
  const rect = svg.getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * 260;
  const y = ((evt.clientY - rect.top) / rect.height) * 320;
  const ns = 'http://www.w3.org/2000/svg';
  const g = document.createElementNS(ns, 'g');
  g.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
  const t = mehndiStampIndex++ % 3;
  if (t === 0) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M0 -8 Q4 -3 0 0 Q-4 -3 0 -8 M0 8 Q4 3 0 0 Q-4 3 0 8 M-8 0 Q-3 -4 0 0 Q-3 4 -8 0 M8 0 Q3 -4 0 0 Q3 4 8 0');
    p.setAttribute('stroke-width', '1.4');
    g.appendChild(p);
  } else if (t === 1) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M-5 4 C-8 -6 4 -10 7 -2 C9 4 0 8 -5 4 Z');
    p.setAttribute('stroke-width', '1.5');
    g.appendChild(p);
  } else {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('r', '2.5'); c.setAttribute('fill', 'currentColor'); c.setAttribute('stroke', 'none');
    g.appendChild(c);
  }
  document.getElementById('mehndiUserStamps').appendChild(g);
  playTone(880 + (t * 110), 0.06, 'sine', 0.1, 0);
}
function clearMehndiStamps() {
  document.getElementById('mehndiUserStamps').innerHTML = '';
  playSfx('beep');
}

// ----------------------- TRUCK ART RACING GAME -----------------------
const TRUCK_PAINTS = [
  { name: 'Lahore Emerald', cargo: '#006633', cab: '#cc0066', crown: '#ff0099', trim: '#ffdd00', accent: '#00f5d4' },
  { name: 'Faisalabad Neon', cargo: '#4b0099', cab: '#ff6600', crown: '#39ff14', trim: '#ffdd00', accent: '#ff0099' },
  { name: 'Multan Royal', cargo: '#003399', cab: '#ff0066', crown: '#ffdd00', trim: '#00f5d4', accent: '#39ff14' },
  { name: 'Sialkot Crimson', cargo: '#990022', cab: '#008866', crown: '#ffdd00', trim: '#ff99cc', accent: '#00f5d4' },
  { name: 'Bridal Maroon', cargo: '#6b1108', cab: '#d49b00', crown: '#ff0099', trim: '#ffee77', accent: '#ff66cc' },
  { name: 'Cyber Peacock', cargo: '#005566', cab: '#7700cc', crown: '#00f5d4', trim: '#39ff14', accent: '#ffdd00' }
];
const TRUCK_PATTERNS = [
  { id: 'diamonds', name: 'Diamonds', enName: 'Diamonds' },
  { id: 'mehndi', name: 'Mehndi Mandalas', enName: 'Henna Mandalas' },
  { id: 'peacock', name: 'Peacock Eyes', enName: 'Peacock Eyes' },
  { id: 'stripes', name: 'Neon Stripes', enName: 'Neon Stripes' },
  { id: 'flowers', name: 'Floral Garlands', enName: 'Floral Garlands' },
  { id: 'checker', name: 'Chamakpatti Grid', enName: 'Sparkle Grid' }
];

const raceCanvas = document.getElementById('truckRaceCanvas');
const raceCtx = raceCanvas.getContext('2d');
const raceKeys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false };

const raceState = {
  running: false,
  over: false,
  paintIdx: 0,
  patternIdx: 0,
  shayari: 'DIGITAL ART FINAL',
  score: 0,
  best: 0,
  lives: 3,
  invuln: 0,
  scrollX: 0,
  speed: 3.4,
  frame: 0,
  hornBoost: 0,
  truck: { x: 74, y: 158, w: 122, h: 52 },
  obstacles: [],
  pickups: [],
  sparks: [],
  floats: [],
  spawnTick: 0,
  lastMouseX: null,
  lastMouseY: null,
  mouseDist: 0
};

function updateRaceHud() {
  document.getElementById('raceScore').textContent = Math.floor(raceState.score);
  document.getElementById('raceBest').textContent = Math.floor(raceState.best);
  document.getElementById('raceLives').textContent = '❤️'.repeat(Math.max(0, raceState.lives)) || '💔';
  const p = TRUCK_PAINTS[raceState.paintIdx];
  const pat = TRUCK_PATTERNS[raceState.patternIdx];
  document.getElementById('truckStyleReadout').textContent = `${p.name} • ${englishMode ? pat.enName : pat.name}`;
}

function showTruckAskIfIdle() {
  if (!raceState.running) {
    document.getElementById('truckAskOverlay').style.display = 'flex';
    document.getElementById('truckOverOverlay').style.display = 'none';
  }
}

function dismissTruckAsk() {
  document.getElementById('truckAskOverlay').style.display = 'none';
  document.getElementById('truckOverOverlay').style.display = 'none';
  raceState.running = false;
  raceState.over = false;
  playSfx('beep');
  morSay('Free Paint Mode!! Move or click your mouse over the road to morph your truck\'s patterns + colors! 🎨🚛');
}

function pauseTruckRace() {
  raceState.running = false;
  Object.keys(raceKeys).forEach(k => raceKeys[k] = false);
}

function startTruckRace() {
  document.getElementById('truckAskOverlay').style.display = 'none';
  document.getElementById('truckOverOverlay').style.display = 'none';
  raceState.running = true;
  raceState.over = false;
  raceState.score = 0;
  raceState.lives = 3;
  raceState.invuln = 40;
  raceState.speed = 3.5;
  raceState.truck.x = 74;
  raceState.truck.y = 158;
  raceState.obstacles = [];
  raceState.pickups = [];
  raceState.floats = [];
  raceState.spawnTick = 20;
  updateRaceHud();
  playSfx('horn');
  morSay(tr(
    '🏁 CHAK DE PHATTE!! Use Arrow Keys to drive or move mouse to paint your truck!! 🚛🦚',
    '🏁 LET\'S GO!! Use Arrow Keys to drive or move mouse to paint your decorated truck!! 🚛🦚'
  ));
}

function applyShayariPreset() {
  raceState.shayari = document.getElementById('shayariPreset').value;
  playSfx('beep');
}

function setCustomShayari(txt) {
  raceState.shayari = txt.trim() ? txt.trim().toUpperCase() : document.getElementById('shayariPreset').value;
}

function cycleTruckPaint(withSound = false) {
  raceState.paintIdx = (raceState.paintIdx + 1) % TRUCK_PAINTS.length;
  raceState.patternIdx = (raceState.patternIdx + 1) % TRUCK_PATTERNS.length;
  // Spawn paint sparkle burst around the truck
  const tx = raceState.truck.x + raceState.truck.w * 0.5;
  const ty = raceState.truck.y + raceState.truck.h * 0.4;
  const p = TRUCK_PAINTS[raceState.paintIdx];
  const cols = [p.trim, p.accent, p.crown, '#ffffff'];
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 1.5 + Math.random() * 3.2;
    raceState.sparks.push({
      x: tx + (Math.random() - 0.5) * 70,
      y: ty + (Math.random() - 0.5) * 30,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 1,
      color: cols[i % cols.length],
      r: 2.5 + Math.random() * 2.5
    });
  }
  updateRaceHud();
  if (withSound) playTone(680 + raceState.paintIdx * 85, 0.06, 'triangle', 0.09, 0);
}

function honkTruck() {
  playSfx('horn');
  raceState.hornBoost = 28;
  raceState.floats.push({ x: raceState.truck.x + 95, y: raceState.truck.y - 6, text: tr('PEEP PEEP POOO!! 🎺', 'HONK HONK!! 🎺'), life: 1, color: '#ffdd00' });
  morSay(tr(
    'PEEP PEEP POOO!! GT Road da Sher coming through!! 🚛💣🎺',
    'HONK HONK!! King of the Highway coming through!! 🚛🎺'
  ));
}

// Mouse over or click on the road canvas changes truck pattern + colors!
raceCanvas.addEventListener('mousemove', (e) => {
  const rect = raceCanvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  if (raceState.lastMouseX !== null) {
    raceState.mouseDist += Math.hypot(mx - raceState.lastMouseX, my - raceState.lastMouseY);
    if (raceState.mouseDist >= 44) {
      raceState.mouseDist = 0;
      cycleTruckPaint(false);
      playTone(760 + (raceState.patternIdx * 70), 0.035, 'sine', 0.05, 0);
    }
  }
  raceState.lastMouseX = mx;
  raceState.lastMouseY = my;
});
raceCanvas.addEventListener('mouseleave', () => {
  raceState.lastMouseX = null;
  raceState.lastMouseY = null;
});
raceCanvas.addEventListener('click', () => {
  cycleTruckPaint(true);
});

// Arrow keys steer the Bedford truck!
function isTruckWinVisible() {
  const w = document.getElementById('win-truck');
  return w && !w.classList.contains('closed') && !w.classList.contains('minimized');
											}
											window.addEventListener('keydown', (e) => {
											if (!isTruckWinVisible()) return;
											const tag = (document.activeElement && document.activeElement.tagName) || '';
											if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
											if (e.key in raceKeys) {
											raceKeys[e.key] = true;
											e.preventDefault();
											} else if (e.key === ' ' && raceState.running) {
											honkTruck();
											e.preventDefault();
											}
											});
											window.addEventListener('keyup', (e) => {
											if (e.key in raceKeys) raceKeys[e.key] = false;
											});

											function drawCargoPattern(ctx, x, y, w, h, p, patternId) {
											ctx.save();
											ctx.beginPath();
											ctx.rect(x, y, w, h);
											ctx.clip();

											if (patternId === 'diamonds') {
											ctx.strokeStyle = p.accent;
											ctx.lineWidth = 1.6;
											for (let dx = x - 8; dx < x + w + 16; dx += 18) {
      ctx.beginPath();
      ctx.moveTo(dx, y + h / 2);
      ctx.lineTo(dx + 9, y + 4);
      ctx.lineTo(dx + 18, y + h / 2);
      ctx.lineTo(dx + 9, y + h - 4);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = p.trim;
      ctx.fillRect(dx + 7, y + h / 2 - 2, 4, 4);
    }
  } else if (patternId === 'mehndi') {
    ctx.strokeStyle = p.trim;
    ctx.lineWidth = 1.4;
    for (let mx = x + 16; mx < x + w; mx += 26) {
      ctx.beginPath();
      ctx.arc(mx, y + h / 2, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(mx, y + h / 2, 4, 0, Math.PI * 2);
      ctx.fillStyle = p.accent;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mx, y + 4, 6, 0, Math.PI);
      ctx.stroke();
    }
  } else if (patternId === 'peacock') {
    for (let px = x + 14; px < x + w; px += 22) {
      ctx.fillStyle = '#00aa55';
      ctx.beginPath();
      ctx.ellipse(px, y + h / 2, 9, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.trim;
      ctx.beginPath();
      ctx.arc(px, y + h / 2, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0033cc';
      ctx.beginPath();
      ctx.arc(px, y + h / 2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff0099';
      ctx.beginPath();
      ctx.arc(px, y + h / 2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (patternId === 'stripes') {
    for (let sx = x - h; sx < x + w + h; sx += 14) {
      ctx.strokeStyle = (Math.floor(sx / 14) % 2 === 0) ? p.trim : p.accent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(sx, y + h);
      ctx.lineTo(sx + h, y);
      ctx.stroke();
    }
  } else if (patternId === 'flowers') {
    for (let fx = x + 15; fx < x + w; fx += 24) {
      const fy = y + h / 2;
      ctx.fillStyle = p.crown;
      for (let a = 0; a < 5; a++) {
        const ang = (a * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(ang) * 6, fy + Math.sin(ang) * 6, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = p.trim;
      ctx.beginPath();
      ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Chamakpatti checkerboard
    const sz = 10;
    for (let cy = y; cy < y + h; cy += sz) {
      for (let cx = x; cx < x + w; cx += sz) {
        const odd = (Math.floor((cx - x) / sz) + Math.floor((cy - y) / sz)) % 2 === 0;
        ctx.fillStyle = odd ? p.accent : p.crown;
        ctx.globalAlpha = 0.55;
        ctx.fillRect(cx, cy, sz, sz);
      }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawBedfordTruck(ctx, t) {
  if (raceState.invuln > 0 && Math.floor(raceState.frame / 4) % 2 === 0) return;
											const p = TRUCK_PAINTS[raceState.paintIdx];
											const pat = TRUCK_PATTERNS[raceState.patternIdx];
											const x = t.x;
											const y = t.y + (raceState.running ? Math.sin(raceState.frame * 0.4) * 1.4 : 0);

											// Drop shadow on Road
											ctx.fillStyle = 'rgba(0,0,0,0.45)';
											ctx.beginPath();
											ctx.ellipse(x + 62, y + 52, 62, 7, 0, 0, Math.PI * 2);
											ctx.fill();

											// Exhaust puffs when racing or honking
											if (raceState.running || raceState.hornBoost > 0) {
											ctx.fillStyle = raceState.hornBoost > 0 ? 'rgba(0,245,212,0.7)' : 'rgba(220,220,220,0.45)';
											ctx.beginPath();
											ctx.arc(x - 8 - (raceState.frame % 14), y + 12 - (raceState.frame % 10), 4 + (raceState.frame % 5), 0, Math.PI * 2);
											ctx.fill();
											}

											// Crown (Taj) above cab
											ctx.fillStyle = p.crown;
											ctx.strokeStyle = p.trim;
											ctx.lineWidth = 2;
											ctx.beginPath();
											ctx.moveTo(x + 76, y + 6);
											ctx.lineTo(x + 86, y - 7);
											ctx.lineTo(x + 96, y + 1);
											ctx.lineTo(x + 106, y - 8);
											ctx.lineTo(x + 114, y + 6);
											ctx.closePath();
											ctx.fill();
											ctx.stroke();

											// Cargo Box
											ctx.fillStyle = p.cargo;
											ctx.strokeStyle = p.trim;
											ctx.lineWidth = 2.4;
											ctx.fillRect(x, y + 2, 78, 40);
											drawCargoPattern(ctx, x + 2, y + 4, 74, 36, p, pat.id);
											ctx.strokeRect(x, y + 2, 78, 40);

											// Shayari Plate on Cargo Side
											ctx.fillStyle = 'rgba(18, 0, 36, 0.88)';
											ctx.fillRect(x + 6, y + 12, 66, 17);
											ctx.strokeStyle = p.trim;
											ctx.lineWidth = 1.2;
											ctx.strokeRect(x + 6, y + 12, 66, 17);
											ctx.fillStyle = '#ffdd00';
											ctx.font = 'bold 7.2px Verdana';
											ctx.textAlign = 'center';
											ctx.fillText(raceState.shayari.slice(0, 18), x + 39, y + 23);

											// Hanging Paranda Chains beneath Cargo
											ctx.strokeStyle = p.trim;
											ctx.lineWidth = 1.2;
											for (let cx = x + 10; cx >= x + 66; cx += 14) {
											const sway = Math.sin(raceState.frame * 0.25 + cx) * 2.5;
											ctx.beginPath();
											ctx.moveTo(cx, y + 42);
											ctx.lineTo(cx - sway, y + 49);
											ctx.stroke();
											ctx.fillStyle = p.accent;
											ctx.beginPath();
											ctx.arc(cx - sway, y + 49, 1.8, 0, Math.PI * 2);
											ctx.fill();
											}

											// Bedford Cab
											ctx.fillStyle = p.cab;
											ctx.strokeStyle = p.trim;
											ctx.lineWidth = 2.2;
											ctx.beginPath();
											ctx.moveTo(x + 78, y + 6);
											ctx.lineTo(x + 108, y + 6);
											ctx.lineTo(x + 115, y + 22);
											ctx.lineTo(x + 124, y + 25);
											ctx.lineTo(x + 124, y + 42);
											ctx.lineTo(x + 78, y + 42);
											ctx.closePath();
											ctx.fill();
											ctx.stroke();

											// Windshield
											ctx.fillStyle = '#00f5d4';
											ctx.beginPath();
											ctx.moveTo(x + 93, y + 10);
											ctx.lineTo(x + 106, y + 10);
											ctx.lineTo(x + 112, y + 22);
											ctx.lineTo(x + 93, y + 22);
											ctx.closePath();
											ctx.fill();

											// Headlight Glow Cone
											ctx.fillStyle = 'rgba(255, 255, 130, 0.25)';
											ctx.beginPath();
											ctx.moveTo(x + 124, y + 31);
											ctx.lineTo(x + 178, y + 20);
											ctx.lineTo(x + 178, y + 44);
											ctx.closePath();
											ctx.fill();
											ctx.fillStyle = '#ffff66';
											ctx.fillRect(x + 120, y + 28, 5, 7);

											// Blinking Fairy LED Roof Lights
											const ledColors = ['#ffdd00', '#39ff14', '#ff0099', '#00f5d4'];
											for (let i = 0; i < 8; i++) {
    const lit = (Math.floor(raceState.frame / 7) + i) % 2 === 0;
    ctx.fillStyle = lit ? ledColors[i % 4] : '#332244';
    ctx.beginPath();
    ctx.arc(x + 8 + i * 14, y + 2, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Spinning Wheels
  [x + 26, x + 102].forEach((wx, idx) => {
    const wy = y + 44;
    ctx.fillStyle = '#111';
    ctx.strokeStyle = p.trim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(wx, wy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = idx === 0 ? p.crown : p.accent;
    ctx.beginPath();
    ctx.arc(wx, wy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Rotating spokes
    const ang = raceState.scrollX * 0.14;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(wx + Math.cos(ang) * 7, wy + Math.sin(ang) * 7);
    ctx.lineTo(wx - Math.cos(ang) * 7, wy - Math.sin(ang) * 7);
    ctx.stroke();
  });
}

function drawObstacle(ctx, o) {
  if (o.kind === 'rickshaw') {
    // Pakistani Green n Yellow Auto-Rickshaw!
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(o.x + 22, o.y + 30, 22, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#009933';
    ctx.strokeStyle = '#ffdd00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(o.x + 4, o.y + 4, 36, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffdd00';
    ctx.fillRect(o.x + 10, o.y + 2, 24, 6);
    ctx.fillStyle = '#00f5d4';
    ctx.fillRect(o.x + 7, o.y + 9, 10, 10);
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(o.x + 12, o.y + 27, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(o.x + 34, o.y + 27, 5, 0, Math.PI * 2); ctx.fill();
  } else {
    // Traffic Cone
    ctx.fillStyle = '#ff5500';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(o.x + 14, o.y + 2);
    ctx.lineTo(o.x + 26, o.y + 26);
    ctx.lineTo(o.x + 2, o.y + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(o.x + 9, o.y + 13, 10, 4);
  }
}

function stepAndDrawTruckRace() {
  if (!isTruckWinVisible()) return;
  const W = raceCanvas.width;
  const H = raceCanvas.height;
  raceState.frame++;
  if (raceState.hornBoost > 0) raceState.hornBoost--;
  if (raceState.invuln > 0) raceState.invuln--;

  // Move truck with Arrow Keys (works in Race AND Free Paint Cruise!)
  const moveSpd = 3.8;
  const roadTop = 88;
  const roadBottom = H - 56;
  if (raceKeys.ArrowUp) raceState.truck.y = Math.max(roadTop, raceState.truck.y - moveSpd);
  if (raceKeys.ArrowDown) raceState.truck.y = Math.min(roadBottom, raceState.truck.y + moveSpd);
  if (raceKeys.ArrowLeft) raceState.truck.x = Math.max(12, raceState.truck.x - moveSpd);
  if (raceKeys.ArrowRight) raceState.truck.x = Math.min(W - 145, raceState.truck.x + moveSpd);

  const curSpeed = raceState.running ? (raceState.speed + (raceState.hornBoost > 0 ? 2.2 : 0)) : 1.2;
  raceState.scrollX += curSpeed;

  // Game logic while racing
  if (raceState.running) {
    raceState.score += 0.2;
    raceState.speed = Math.min(7.2, 3.5 + raceState.score / 500);
    if (raceState.score > raceState.best) raceState.best = raceState.score;

    raceState.spawnTick--;
    if (raceState.spawnTick <= 0) {
											const lanes = [96, 146, 194];
											const laneY = lanes[Math.floor(Math.random() * lanes.length)];
											if (Math.random() < 0.65) {
        const isRick = Math.random() < 0.6;
        raceState.obstacles.push({
          x: W + 20, y: laneY, w: isRick ? 42 : 26, h: 28,
          kind: isRick ? 'rickshaw' : 'cone',
          vx: curSpeed + (isRick ? 1.2 : 0)
        });
      } else {
        const isFlower = Math.random() < 0.4;
        raceState.pickups.push({
          x: W + 20, y: laneY + 12,
          kind: isFlower ? 'flower' : 'chai',
          pts: isFlower ? 100 : 50
        });
      }
      raceState.spawnTick = Math.max(28, 62 - Math.floor(raceState.score / 65));
    }

    // Update obstacles n check collisions
    const t = raceState.truck;
    for (let i = raceState.obstacles.length - 1; i >= 0; i--) {
      const o = raceState.obstacles[i];
      o.x -= o.vx;
      if (o.x < -60) { raceState.obstacles.splice(i, 1); continue; }
      const hit = (t.x + 12 < o.x + o.w - 4) && (t.x + t.w - 10 > o.x + 4) &&
											(t.y + 14 < o.y + o.h - 4) && (t.y + t.h - 6 > o.y + 4);
											if (hit && raceState.invuln <= 0) {
											raceState.obstacles.splice(i, 1);
											raceState.lives--;
											raceState.invuln = 65;
											playSfx('buzz');
											raceState.floats.push({ x: t.x + 50, y: t.y, text: tr('OYE! DHYAAN SE! 💥', 'HEY! WATCH OUT! 💥'), life: 1, color: '#ff3366' });
											if (raceState.lives <= 0) {
											raceState.running = false;
											raceState.over = true;
											document.getElementById('raceFinalScore').textContent = Math.floor(raceState.score);
											document.getElementById('raceFinalBest').textContent = Math.floor(raceState.best);
											document.getElementById('truckOverOverlay').style.display = 'flex';
											morSay(tr(
											`Wah! You scored ${Math.floor(raceState.score)} on GT Road!! Hit Race Again!! 🚛🦚`,
											`Awesome! You scored ${Math.floor(raceState.score)} on the Highway!! Hit Race Again!! 🚛🦚`
											));
											}
											}
											}

											// Update pickups
											for (let i = raceState.pickups.length - 1; i >= 0; i--) {
											const pk = raceState.pickups[i];
											pk.x -= curSpeed;
											if (pk.x < -30) { raceState.pickups.splice(i, 1); continue; }
      const grab = (t.x < pk.x + 14) && (t.x + t.w > pk.x - 14) && (t.y < pk.y + 14) && (t.y + t.h > pk.y - 14);
											if (grab) {
											raceState.score += pk.pts;
											if (raceState.score > raceState.best) raceState.best = raceState.score;
											raceState.floats.push({ x: pk.x, y: pk.y - 8, text: `+${pk.pts} ${pk.kind === 'flower' ? '✿' : '☕'}`, life: 1, color: '#39ff14' });
											playTone(pk.kind === 'flower' ? 1046 : 880, 0.08, 'triangle', 0.12, 0);
											raceState.pickups.splice(i, 1);
											}
											}
											if (raceState.frame % 6 === 0) updateRaceHud();
											}

											// ---- RENDER SKY, LAHORE HORIZON & GT ROAD ----
											const sky = raceCtx.createLinearGradient(0, 0, 0, 88);
											sky.addColorStop(0, '#16003a');
											sky.addColorStop(0.6, '#5c0c52');
											sky.addColorStop(1, '#ff6b6b');
											raceCtx.fillStyle = sky;
											raceCtx.fillRect(0, 0, W, 88);

											// Twinkling stars + Crescent Moon
											raceCtx.fillStyle = '#ffdd00';
											[38, 118, 210, 320, 410].forEach((sx, i) => {
											raceCtx.fillRect(sx, 14 + (i % 3) * 14, 2, 2);
											});
											raceCtx.beginPath();
											raceCtx.arc(465, 28, 13, 0, Math.PI * 2);
											raceCtx.fill();
											raceCtx.fillStyle = '#310545';
											raceCtx.beginPath();
											raceCtx.arc(471, 25, 11, 0, Math.PI * 2);
											raceCtx.fill();

											// Roadside Pakistani Milestone Signs scrolling past
											const signCities = englishMode
											? ['City 12 Miles', 'TEA CAFE ☕', 'lOST IN THE SAUCE', 'DIGITAL ART FINAL']
											: ['LAHORE 12 KM', 'CHAI DHABA ☕', 'GUJRANWALA', 'DIGITAL ART FINAL'];
											for (let i = 0; i < 3; i++) {
    const sx = W - ((raceState.scrollX * 0.55 + i * 240) % (W + 180));
    raceCtx.fillStyle = '#006622';
    raceCtx.strokeStyle = '#ffffff';
    raceCtx.lineWidth = 1.5;
    raceCtx.fillRect(sx, 56, 76, 19);
    raceCtx.strokeRect(sx, 56, 76, 19);
    raceCtx.fillStyle = '#ffdd00';
    raceCtx.font = 'bold 8px Verdana';
    raceCtx.textAlign = 'center';
    raceCtx.fillText(signCities[i % signCities.length], sx + 38, 69);
    raceCtx.fillStyle = '#cccccc';
    raceCtx.fillRect(sx + 36, 75, 4, 14);
  }

  // GT Road Asphalt
  raceCtx.fillStyle = '#1f1e26';
  raceCtx.fillRect(0, 88, W, H - 88);
  // Chamakpatti Top & Bottom Road Curbs
  raceCtx.fillStyle = '#ffdd00';
  raceCtx.fillRect(0, 88, W, 4);
  raceCtx.fillRect(0, H - 4, W, 4);

  // Scrolling Dashed Lane Dividers (3 Lanes)
  raceCtx.strokeStyle = '#ffdd00';
  raceCtx.lineWidth = 3;
  raceCtx.setLineDash([24, 18]);
  raceCtx.lineDashOffset = raceState.scrollX;
  [140, 192].forEach(ly => {
    raceCtx.beginPath();
    raceCtx.moveTo(0, ly);
    raceCtx.lineTo(W, ly);
    raceCtx.stroke();
  });
  raceCtx.setLineDash([]);

  // Draw Pickups
  raceCtx.font = '18px Arial';
  raceCtx.textAlign = 'center';
  raceState.pickups.forEach(pk => {
    raceCtx.fillText(pk.kind === 'flower' ? '🌼' : '☕', pk.x, pk.y + 6);
  });

  // Draw Obstacles
  raceState.obstacles.forEach(o => drawObstacle(raceCtx, o));

  // Draw Player Bedford Truck
  drawBedfordTruck(raceCtx, raceState.truck);

  // Paint Sparkles from Mouse Pattern/Color Changes
  for (let i = raceState.sparks.length - 1; i >= 0; i--) {
    const sp = raceState.sparks[i];
    sp.x += sp.vx; sp.y += sp.vy; sp.life -= 0.045;
    if (sp.life <= 0) { raceState.sparks.splice(i, 1); continue; }
											raceCtx.save();
											raceCtx.globalAlpha = sp.life;
											raceCtx.fillStyle = sp.color;
											raceCtx.beginPath();
											raceCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
											raceCtx.fill();
											raceCtx.restore();
											}

											// Floating Score / Horn Popups
											for (let i = raceState.floats.length - 1; i >= 0; i--) {
											const fl = raceState.floats[i];
											fl.y -= 1.1; fl.life -= 0.025;
											if (fl.life <= 0) { raceState.floats.splice(i, 1); continue; }
											raceCtx.save();
											raceCtx.globalAlpha = fl.life;
											raceCtx.fillStyle = fl.color;
											raceCtx.font = 'bold 12px Verdana';
											raceCtx.textAlign = 'center';
											raceCtx.fillText(fl.text, fl.x, fl.y);
											raceCtx.restore();
											}
											}

											// ----------------------- CHAT ZONE (LIVE FIREBASE), NOKIA & GUESTBOOK -----------------------
											const CHAT_STORAGE_KEY = 'ujalaos_chat_zone_v1';
											const CHAT_NICK_COLORS = ['#cc0066', '#006699', '#7b1fa2', '#007744', '#b85c00', '#0000aa', '#aa0044'];
											let CHAT_MESSAGES = [];

											function escAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
											function getChatColor(nick) {
											let h = 0;
											const s = String(nick || 'Guest');
											for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return CHAT_NICK_COLORS[h % CHAT_NICK_COLORS.length];
}
function renderChatMessages() {
  const w = document.getElementById('chatWindow');
  if (!w) return;
  const wasNearBottom = (w.scrollHeight - w.scrollTop - w.clientHeight) < 40;
  let html = `<div style="margin-bottom:5px;">
												<i style="color:#007700;">*** Welcome to the Chat Zone — say hi, spill the tea 🫖, or hit ⚡ BUZZ!</i>
											</div>`;
											if (!CHAT_MESSAGES.length) {
											html += `<div style="margin-bottom:4px; color:#666;">
												<i>No messages yet — be the first to start the conversation! ✨</i>
											</div>`;
											} else {
											html += CHAT_MESSAGES.map(m => {
											if (m.buzz) {
											return `<div style="margin-bottom:4px;">
												<span style="background:#ffff00; color:#ff0000; font-weight:bold;">⚡ ${escapeGalleryHtml(m.nick)} SENT A BUZZ!! WAKE UP!! ⚡</span>
											</div>`;
											}
											const c = getChatColor(m.nick);
											return `<div style="margin-bottom:4px;">
												<b style="color:${c};">${escapeGalleryHtml(m.nick)}:</b> ${escapeGalleryHtml(m.msg)}
											</div>`;
											}).join('');
											}
											w.innerHTML = html;
											if (wasNearBottom || !w.scrollTop) w.scrollTop = w.scrollHeight;
											}
											async function fetchChatFromCloud() {
											const dbBase = typeof getCloudDbBase === 'function' ? getCloudDbBase() : '';
											const badge = document.getElementById('chatSyncBadge');
											if (!dbBase) return;
											try {
											const res = await fetch(`${dbBase}/chat_zone.json`, { cache: 'no-store' });
											if (!res.ok) throw new Error('HTTP ' + res.status);
											const data = await res.json();
											const list = data && typeof data === 'object'
											? Object.values(data)
											.filter(x => x && (x.buzz || (typeof x.msg === 'string' && x.msg.trim())))
											.map(x => ({
											nick: String(x.nick || 'Guest').slice(0, 24),
											msg: String(x.msg || '').trim().slice(0, 220),
											buzz: !!x.buzz,
											ts: Number(x.ts) || 0
											}))
											.sort((a, b) => a.ts - b.ts)
											.slice(-80)
											: [];
											if (list.length) {
											CHAT_MESSAGES = list;
											try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
											}
											if (badge) badge.textContent = '🟢 LIVE';
											renderChatMessages();
											} catch (e) {
											if (badge) badge.textContent = '💾 LOCAL';
											}
											}
											function initChat() {
											const nickEl = document.getElementById('chatNick');
											try {
											const savedNick = localStorage.getItem('ujalaos_chat_nick');
											if (savedNick && nickEl) nickEl.value = savedNick;
											const saved = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || '[]');
											if (Array.isArray(saved) && saved.length) CHAT_MESSAGES = saved;
											} catch (e) {}
											renderChatMessages();
											fetchChatFromCloud();
											setInterval(fetchChatFromCloud, 5000);
											}
											async function postChatEntry(entry) {
											CHAT_MESSAGES.push(entry);
											if (CHAT_MESSAGES.length > 80) CHAT_MESSAGES = CHAT_MESSAGES.slice(-80);
											try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(CHAT_MESSAGES)); } catch (e) {}
											renderChatMessages();
											const dbBase = typeof getCloudDbBase === 'function' ? getCloudDbBase() : '';
											const badge = document.getElementById('chatSyncBadge');
											if (dbBase) {
											try {
											const res = await fetch(`${dbBase}/chat_zone.json`, {
											method: 'POST',
											headers: { 'Content-Type': 'application/json' },
											body: JSON.stringify(entry)
											});
											if (res.ok && badge) badge.textContent = '🟢 LIVE';
											} catch (e) {
											if (badge) badge.textContent = '💾 LOCAL';
											}
											}
											}
											function sendChat() {
											const inp = document.getElementById('chatInput');
											const nickEl = document.getElementById('chatNick');
											const nick = (nickEl && nickEl.value.trim()) ? nickEl.value.trim().slice(0, 24) : 'Guest';
											const msg = inp.value.trim().slice(0, 220);
											if (!msg) return;
											try { localStorage.setItem('ujalaos_chat_nick', nick); } catch (e) {}
											inp.value = '';
											playSfx('beep');
											postChatEntry({ nick, msg, buzz: false, ts: Date.now() });
											}
											function triggerYahooBuzz(src) {
											playSfx('buzz');
											document.body.classList.remove('buzz-shake');
											void document.body.offsetWidth;
											document.body.classList.add('buzz-shake');
											const nickEl = document.getElementById('chatNick');
											const sender = (src === 'CHAT ZONE' && nickEl && nickEl.value.trim()) ? nickEl.value.trim().slice(0, 24) : src;
											postChatEntry({ nick: sender, msg: '', buzz: true, ts: Date.now() });
											morSay(tr(
											'OYE!! Who buzzed the screen?! Mere mor-pankh hil gaye!! ⚡🦚',
											'HEY!! Who buzzed the screen?! You shook my peacock feathers!! ⚡🦚'
											));
											}

											function pressNokiaKey(k, f) {
											playTone(f, 0.13, 'square', 0.11, 0);
											document.getElementById('nokiaMsg').textContent = `♪ Key [${k}] (${Math.round(f)}Hz)`;
											}
											function playNokiaPreset(name) {
											const tunes = {
											nokia: [[1318.5,0.13],[1174.7,0.13],[739.99,0.25],[830.61,0.25],[1108.7,0.13],[987.77,0.13],[587.33,0.25],[659.25,0.25],[987.77,0.13],[880,0.13],[554.37,0.25],[659.25,0.25],[880,0.4]],
											bhangra: [[659.25,0.14],[739.99,0.14],[783.99,0.14],[880,0.2],[783.99,0.14],[739.99,0.14],[659.25,0.22],[880,0.2],[987.77,0.25]],
											tumbi: [[880,0.09],[987.77,0.09],[1046.5,0.09],[987.77,0.09],[880,0.09],[783.99,0.09],[1046.5,0.14],[880,0.25]]
											};
											let t = 0;
											(tunes[name] || tunes.nokia).forEach(([f, d]) => { playTone(f, d * 0.9, 'square', 0.11, t); t += d; });
											document.getElementById('nokiaMsg').textContent = `♪ Playing ${name}.rtttl!`;
											}

											const GB_STORAGE_KEY = 'ujalaos_guestbook_v1';
											const DEFAULT_GB_ENTRIES = [];
											let GB_LIVE_ENTRIES = [];

											function renderGuestbook() {
											const listEl = document.getElementById('guestbookList');
											if (!listEl) return;
											const allEntries = [...GB_LIVE_ENTRIES, ...DEFAULT_GB_ENTRIES];
											listEl.innerHTML = allEntries.map(e => {
											const text = (englishMode && e.msgEn) ? e.msgEn : e.msg;
											return `<div style="border-bottom:1px dashed #ffdd00; padding:4px 0;">
												<b style="color:#ffdd00;">★ ${escapeGalleryHtml(e.name)}</b> <span style="color:#00f5d4;">(${escapeGalleryHtml(e.city)})</span>: "${escapeGalleryHtml(text)}"
											</div>`;
											}).join('');
											}

											async function fetchGuestbookFromCloud() {
											const dbBase = typeof getCloudDbBase === 'function' ? getCloudDbBase() : '';
											if (!dbBase) return;
											try {
											const res = await fetch(`${dbBase}/guestbook.json`, { cache: 'no-store' });
											if (!res.ok) throw new Error('HTTP ' + res.status);
											const data = await res.json();
											const list = data && typeof data === 'object'
											? Object.values(data)
											.filter(x => x && typeof x.msg === 'string' && x.msg.trim())
											.map(x => ({
											name: String(x.name || 'Visitor').slice(0, 32),
											city: String(x.city || 'World').slice(0, 32),
											msg: String(x.msg).trim().slice(0, 240),
											ts: Number(x.ts) || 0
											}))
											.sort((a, b) => b.ts - a.ts)
											.slice(0, 60)
											: [];
											if (list.length) {
											GB_LIVE_ENTRIES = list;
											try { localStorage.setItem(GB_STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
											renderGuestbook();
											}
											} catch (e) {}
											}

											function initLiveGuestbook() {
											try {
											const saved = JSON.parse(localStorage.getItem(GB_STORAGE_KEY) || '[]');
											if (Array.isArray(saved) && saved.length) GB_LIVE_ENTRIES = saved;
											} catch (e) {}
											renderGuestbook();
											fetchGuestbookFromCloud();
											setInterval(fetchGuestbookFromCloud, 15000);
											}

											async function signGuestbook() {
											const nameEl = document.getElementById('gbName');
											const cityEl = document.getElementById('gbCity');
											const msgEl = document.getElementById('gbMsg');
											const name = (nameEl.value || 'Visitor').trim().slice(0, 32);
											const city = (cityEl.value || 'Punjab').trim().slice(0, 32);
											const msg = msgEl.value.trim().slice(0, 240);
											if (!msg) return;
											const entry = { name, city, msg, ts: Date.now() };
											GB_LIVE_ENTRIES.unshift(entry);
											try { localStorage.setItem(GB_STORAGE_KEY, JSON.stringify(GB_LIVE_ENTRIES.slice(0, 60))); } catch (e) {}
											renderGuestbook();
											msgEl.value = '';
											playSfx('balle');
											morSay(tr(
											`Shukriya ${name} from ${city} for signing Ujala's Guestbook!! ✍️🦚`,
											`Thank you ${name} from ${city} for signing Ujala's Guestbook!! ✍️🦚`
											));
											const dbBase = typeof getCloudDbBase === 'function' ? getCloudDbBase() : '';
											if (dbBase) {
											try {
											await fetch(`${dbBase}/guestbook.json`, {
											method: 'POST',
											headers: { 'Content-Type': 'application/json' },
											body: JSON.stringify(entry)
											});
											} catch (e) {}
											}
											}

											// ----------------------- CHACHA MOR (ROYAL PEACOCK GUIDE & COMPANION) -----------------------
											const MOR_QUOTES = [
											'Welcome to our interactive art space! ✨🦚',
											'Have Some Fun! 🎮🦚',
											'Oye dost! Click 🚛 Race below to play Road Racer — Arrow Keys drive, Mouse paints!!',
											'Feeling creative like it\'s 1998? Click 🖌️ Paint to draw in Windows 98 MS Paint & save as PNG!!',
											'Check out 🖼️ HS Art to see Ujala\'s framed High School artworks — click any piece to enlarge!!',
											'Try typing "bhangra", "skills", or "peacock" inside 💻 Shell (Terminal.exe)!!',
											'Click 🪷 Mehndi to design Lahori bridal henna — you can stamp extra flowers right on the hand!!',
											'Jinne Lahore nahi vekhya, oh jammeya hi nahi!! Hit 🥁 Dhol to make me dance!!',
											'Click my 🦚 button above to lock my feathers wide open, fold them closed, or let them fan automatically!!',
											'Psst! Open ✒️ Poetry inside Creative_Works.exe & add a line to our collaborative poem!! ✨✒️',
											'Chaa piyo, mehndi lagao, bhangra pao, te 🖌️ MS Paint vich drawing banao!! ☕🦚',
											'Watch out for WAPDA load-shedding (⚡ in the taskbar) c',
											'Click the ❤️ heart in the bottom-right system tray for a sweet note from Ujala!!',
											'Sawan aa gaya!! Watch my iridescent tail feathers open & close like a real Shahi Mor!! 🦚✨'
											];
											const MOR_QUOTES_EN = [
											'Welcome to our interactive art space! ✨🦚',
											'Have some fun! 🎮🦚',
											'Hey friend! Click 🚛 Race below to play Highway Truck Racer — Arrow Keys drive, Mouse paints!!',
											'Feeling creative like it\'s 1998? Click 🖌️ Paint to draw in Windows 98 MS Paint & save as PNG!!',
											'Check out 🖼️ HS Art to see Ujala\'s framed High School artworks — click any piece to enlarge!!',
											'Try typing "drums", "skills", "peacock", or "translate" inside 💻 Shell (Terminal.exe)!!',
											'Click 🪷 Henna to design Lahore bridal henna — you can stamp extra flowers right on the hand!!',
											'"Whoever hasn\'t seen Lahore hasn\'t really lived!" Hit 🥁 Drums to make me dance!!',
											'Click my 🦚 button above to lock my feathers wide open, fold them closed, or let them fan automatically!!',
											'Psst! Open ✒️ Poetry inside Creative_Works.exe & add a line to our collaborative poem!! ✨✒️',
											'Sip spiced tea, apply henna, dance to drums, and draw in 🖌️ MS Paint!! ☕🦚',
											'Watch out for Power Outage mode (⚡ in the taskbar)🎲 ',
											'Click the ❤️ heart in the bottom-right system tray for a sweet note from Ujala!!',
											'Monsoon season is here!! Watch my iridescent tail feathers open & close like a real Royal Peacock!! 🦚✨'
											];
											let lastMorIdx = -1;
											let morFeatherMode = 0; // 0 = auto open/close, 1 = wide open, 2 = folded closed
											let morFlareTimer = null;

											function morSay(text) {
											const el = document.getElementById('morText');
											if (el) el.textContent = `"${text}"`;
											// Briefly flare feathers open when speaking if in auto mode
											if (morFeatherMode === 0) {
											const svg = document.getElementById('morSvg');
											if (svg) {
											svg.classList.remove('feathers-auto', 'feathers-closed');
											svg.classList.add('feathers-open');
											clearTimeout(morFlareTimer);
											morFlareTimer = setTimeout(() => {
											if (morFeatherMode === 0) {
											svg.classList.remove('feathers-open');
											svg.classList.add('feathers-auto');
											}
											}, 2200);
											}
											}
											}

											function getRandomMorQuote() {
											const list = englishMode ? MOR_QUOTES_EN : MOR_QUOTES;
											let idx = Math.floor(Math.random() * list.length);
											if (idx === lastMorIdx) idx = (idx + 1) % list.length;
											lastMorIdx = idx;
											return list[idx];
											}

											function pokeMor() {
											morSay(getRandomMorQuote());
											playTone(980, 0.07, 'sine', 0.12, 0);
											playTone(1380, 0.09, 'sine', 0.13, 0.07);
											playTone(1160, 0.1, 'triangle', 0.11, 0.15);
											burstConfetti(window.innerWidth - 75, window.innerHeight - 105, 16);
											}

											function toggleMorFeathers() {
											const svg = document.getElementById('morSvg');
											if (!svg) return;
											clearTimeout(morFlareTimer);
											morFeatherMode = (morFeatherMode + 1) % 3;
											svg.classList.remove('feathers-auto', 'feathers-open', 'feathers-closed');
											if (morFeatherMode === 0) {
											svg.classList.add('feathers-auto');
											document.getElementById('morText').textContent = '"Auto-Fan mode! Watch my feathers slowly open & close! 🦚"';
											} else if (morFeatherMode === 1) {
											svg.classList.add('feathers-open');
											document.getElementById('morText').textContent = tr(
											'"FULL SHAHI PLUMAGE OPEN!! Mashallah!! ✨🦚"',
											'"FULL ROYAL PLUMAGE OPEN!! Magnificent!! ✨🦚"'
											);
											burstConfetti(window.innerWidth - 75, window.innerHeight - 105, 14);
											} else {
											svg.classList.add('feathers-closed');
											document.getElementById('morText').textContent = '"Feathers neatly folded! Click 🦚 again to open them!"';
											}
											playTone(1100 + morFeatherMode * 160, 0.07, 'sine', 0.1, 0);
											}

											function toggleMorBubble() {
											document.getElementById('morBubble').classList.toggle('collapsed');
											playSfx('beep');
											}

											function morNavigate(dest) {
											const guides = {
											about: () => { openWin('win-about'); morSay('Welcome to About_Me.txt — you\'re not just looking at the art, you\'re part of it!! 📝✨'); },
											art: () => { openHighSchoolArt(); morSay('Welcome to High School Art!! Click any framed artwork to view it full-size!! 🖼️'); },
											paint: () => {
											openWin('win-paint');
											morSay(tr(
											'Welcome to Windows 98 MS Paint!! Grab the Spray Can, Bucket, or Mehndi Stamp & click Save PNG!! 🖌️',
											'Welcome to Windows 98 MS Paint!! Grab the Spray Can, Bucket, or Henna Stamp & click Save PNG!! 🖌️'
											));
											},
											truck: () => {
											openWin('win-truck');
											morSay(tr(
											'Road Racer ready!! Use Arrow Keys to drive & move your mouse over the road to repaint the truck!! 🚛',
											'Highway Truck Racer ready!! Use Arrow Keys to drive & move your mouse over the road to repaint the truck!! 🚛'
											));
											},
											mehndi: () => {
											openWin('win-mehndi');
											morSay(tr(
											'Lahore Bridal Mehndi Studio! Pick a pattern, swap cone colors & click the hand to stamp motifs!! 🪔🪷',
											'Lahore Bridal Henna Studio! Pick a pattern, swap cone colors & click the hand to stamp motifs!! 🪔🪷'
											));
											},
											dhol: () => {
											openWin('win-winamp');
											morSay(tr(
											'DJ Butt Winamp 2.8! Hit PLAY DHOL & watch me dance to Punjabi Bhangra beats!! 🥁',
											'DJ Butt Winamp 2.8! Hit PLAY DRUMS & watch me dance to Punjabi folk dance beats!! 🥁'
											));
											},
											chat: () => {
											openWin('win-chat');
											morSay(tr(
											'Welcome to the Chat Zone!! Spill the chaa to other visitors or hit ⚡ BUZZ to shake the screen!! 💬',
											'Welcome to the Chat Zone!! Spill the tea to other visitors or hit ⚡ BUZZ to shake the screen!! 💬'
											));
											},
											terminal: () => {
											openWin('win-terminal');
											morSay(tr(
											'FinTech Terminal.exe open! Try typing "help", "skills", "paint", or "bhangra"!! 💻',
											'FinTech Terminal.exe open! Try typing "help", "skills", "paint", or "drums"!! 💻'
											));
											}
											};
											if (guides[dest]) guides[dest]();
											}

											// Chacha Mor shares a random fun quip / navigation tip every 11 seconds!
											setInterval(() => {
											const bubble = document.getElementById('morBubble');
											if (bubble && !bubble.classList.contains('collapsed') && !raceState.running) {
											morSay(getRandomMorQuote());
											}
											}, 11000);

											// ----------------------- POPUP DIALOGS, DHAMAAL, WAPDA, BOSS -----------------------
											function openPopup(title, html) {
											const pop = document.createElement('div');
											pop.className = 'win98-window win98-popup active';
											pop.style.width = '320px';
											pop.style.left = `${Math.max(20, (window.innerWidth - 320) / 2)}px`;
											pop.style.top = `${Math.max(60, (window.innerHeight - 240) / 2)}px`;
											pop.style.zIndex = ++topZ;
											pop.innerHTML = `
											<div class="title-bar">
												<div class="title-bar-text">🪟 ${title}</div>
												<div class="title-bar-controls">
													<button title="Close" onclick="event.stopPropagation(); this.closest('.win98-window').remove()">✖</button>
												</div>
											</div>
											<div class="window-body" style="line-height:1.45;">
												<div>${html}</div>
												<div style="text-align:center; margin-top:10px;">
													<button class="win-btn popup-ok-btn" onclick="this.closest('.win98-window').remove()">${tr('OK (Chak De!)', 'OK (Awesome!)')}</button>
												</div>
											</div>
											`;
											document.getElementById('desktopViewport').appendChild(pop);
											playSfx('beep');
											}

											let dhamaalActive = false, dhamaalTimer = null;
											function toggleDhamaal() {
											dhamaalActive = !dhamaalActive;
											document.body.classList.toggle('dhamaal-mode', dhamaalActive);
											document.getElementById('dhamaalBtn').textContent = dhamaalActive ? '🛑 Stop!' : tr('🔥 Dhamaal!', ' 🪩 Party Mode!');
											if (dhamaalActive) {
											if (!isBeatPlaying) toggleBhangraBeat();
											playSfx('balle');
											dhamaalTimer = setInterval(() => burstConfetti(Math.random() * window.innerWidth, 45, 10), 900);
											morSay(tr(
											'FULL DHAMAAL MODE ACTIVATED!! 🪩🦚🥁',
											'FULL PARTY MODE ACTIVATED!! 🪩🦚🥁'
											));
											} else {
											clearInterval(dhamaalTimer);
											}
											}

											let wapdaOn = false;
											function toggleWapda() {
											wapdaOn = !wapdaOn;
											document.getElementById('wapdaOverlay').classList.toggle('active', wapdaOn);
											document.getElementById('wapdaBanner').classList.toggle('active', wapdaOn);
											if (wapdaOn) playTone(120, 0.3, 'sawtooth', 0.14, 0); else playSfx('balle');
											}

											function toggleBossMode() {
											const el = document.getElementById('bossOverlay');
											if (!el) return;
											el.classList.toggle('active');
											if (el.classList.contains('active') && isBeatPlaying) toggleBhangraBeat();
											}
											window.addEventListener('keydown', e => {
											if (e.key === 'Escape') {
											const popups = document.querySelectorAll('.win98-popup');
											if (document.getElementById('artLightbox').classList.contains('active')) closeArtLightbox();
											else if (document.getElementById('bossOverlay') && document.getElementById('bossOverlay').classList.contains('active')) toggleBossMode();
											else if (popups.length) popups[popups.length - 1].remove();
											else if (activeWinId) closeWin(activeWinId);
											} else if (document.getElementById('artLightbox').classList.contains('active')) {
											if (e.key === 'ArrowRight') navLightbox(1);
											else if (e.key === 'ArrowLeft') navLightbox(-1);
											}
											});

											// ----------------------- SPARKLE & MEHNDI FLORAL CURSOR TRAIL -----------------------
											const fxCanvas = document.getElementById('fxCanvas');
											const fxCtx = fxCanvas.getContext('2d');
											let particles = [];
											const SYMS = ['★', '✦', '✿', '❀', '✾', '♪', '♥'];
											const COLS = ['#ffdd00', '#ff0099', '#00f5d4', '#39ff14', '#ff6600', '#ffffff'];
											function resizeFx() { fxCanvas.width = window.innerWidth; fxCanvas.height = window.innerHeight; }
											window.addEventListener('resize', resizeFx); resizeFx();

											let lastMove = 0;
											window.addEventListener('mousemove', e => {
											const now = performance.now();
											if (now - lastMove < 30) return;
  lastMove = now;
  particles.push({
    x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.8) * 1.8,
    life: 1, decay: 0.035, size: 11 + Math.random() * 7,
    sym: SYMS[Math.floor(Math.random() * SYMS.length)], color: COLS[Math.floor(Math.random() * COLS.length)]
  });
  if (particles.length > 130) particles.shift();
});

function burstConfetti(x, y, n = 22) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 5.5;
    particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.2,
      life: 1, decay: 0.016 + Math.random() * 0.01, size: 13 + Math.random() * 10,
      sym: SYMS[Math.floor(Math.random() * SYMS.length)], color: COLS[Math.floor(Math.random() * COLS.length)], gravity: 0.13
    });
  }
}

function animateLoop() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (p.gravity) p.vy += p.gravity;
    p.life -= p.decay;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
											fxCtx.save();
											fxCtx.globalAlpha = p.life;
											fxCtx.fillStyle = p.color;
											fxCtx.font = `bold ${p.size}px Arial`;
											fxCtx.fillText(p.sym, p.x, p.y);
											fxCtx.restore();
											}
											drawEq();
											stepAndDrawTruckRace();
											requestAnimationFrame(animateLoop);
											}

											// ----------------------- WINDOWS 98 MS PAINT (MSPaint.exe) -----------------------
											const PAINT_COLORS = [
											'#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#6b1108', '#004d26', '#0066cc', '#ff6600', '#9900ff', '#d49b00',
											'#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ff0099', '#ffdd00', '#39ff14', '#00f5d4', '#ffb3c1', '#fff3b0'
											];

											let paintCanvas, paintCtx;
											let paintTool = 'brush';
											let paintSize = 5;
											let paintFg = '#000000';
											let paintBg = '#ffffff';
											let paintDrawing = false;
											let paintStartX = 0, paintStartY = 0;
											let paintLastX = 0, paintLastY = 0;
											let paintSnapshot = null;
											let paintHistory = [];

											function initMsPaint() {
											paintCanvas = document.getElementById('msPaintCanvas');
											if (!paintCanvas) return;
											paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
											paintClear(false);

											// Build classic 28-color Win98 palette
											const wrap = document.getElementById('paintSwatches');
											wrap.innerHTML = '';
											PAINT_COLORS.forEach(hex => {
											const btn = document.createElement('button');
											btn.className = 'paint-swatch';
											btn.style.background = hex;
											btn.title = `${hex} (Left-click: Primary | Right-click: Secondary)`;
											btn.addEventListener('click', () => setPaintColor(hex, 'fg'));
											btn.addEventListener('contextmenu', (e) => {
											e.preventDefault();
											setPaintColor(hex, 'bg');
											});
											wrap.appendChild(btn);
											});

											// Pointer events for smooth mouse & touch drawing
											paintCanvas.addEventListener('pointerdown', onPaintDown);
											paintCanvas.addEventListener('pointermove', onPaintMove);
											window.addEventListener('pointerup', onPaintUp);
											paintCanvas.addEventListener('contextmenu', e => e.preventDefault());

											// Ctrl+Z undo when Paint is active
											window.addEventListener('keydown', (e) => {
											if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && activeWinId === 'win-paint') {
											e.preventDefault();
											paintUndo();
											}
											});
											}

											function getPaintPos(e) {
											const rect = paintCanvas.getBoundingClientRect();
											return {
											x: Math.round(((e.clientX - rect.left) / rect.width) * paintCanvas.width),
											y: Math.round(((e.clientY - rect.top) / rect.height) * paintCanvas.height)
											};
											}

											function setPaintColor(hex, slot) {
											if (slot === 'bg') {
											paintBg = hex;
											document.getElementById('paintBgSwatch').style.background = hex;
											} else {
											paintFg = hex;
											document.getElementById('paintFgSwatch').style.background = hex;
											}
											playSfx('beep');
											}

											function selectPaintTool(tool, btnEl) {
											paintTool = tool;
											document.querySelectorAll('#paintToolGrid .paint-tool-btn').forEach(b => b.classList.remove('selected'));
											if (btnEl) btnEl.classList.add('selected');
											document.getElementById('paintStatusMsg').textContent = `Selected tool: ${tool.toUpperCase()} — Ready!`;
											playSfx('beep');
											}

											function selectPaintSize(sz, btnEl) {
											paintSize = sz;
											document.querySelectorAll('.paint-size-dot').forEach(b => b.classList.remove('selected'));
											if (btnEl) btnEl.classList.add('selected');
											playSfx('beep');
											}

											function pushPaintHistory() {
											paintHistory.push(paintCtx.getImageData(0, 0, paintCanvas.width, paintCanvas.height));
											if (paintHistory.length > 20) paintHistory.shift();
											}

											function paintUndo() {
											if (paintHistory.length <= 1) return;
											paintHistory.pop();
											paintCtx.putImageData(paintHistory[paintHistory.length - 1], 0, 0);
											document.getElementById('paintStatusMsg').textContent = 'Undid last action!';
											playSfx('beep');
											}

											function paintClear(withSound = true) {
											paintCtx.fillStyle = '#ffffff';
											paintCtx.fillRect(0, 0, paintCanvas.width, paintCanvas.height);
											paintHistory = [];
											pushPaintHistory();
											document.getElementById('paintStatusMsg').textContent = 'Fresh white canvas ready! Draw & click Save PNG!';
											if (withSound) playSfx('beep');
											}

											function onPaintDown(e) {
											focusWin('win-paint');
											const pos = getPaintPos(e);
											const useColor = (e.button === 2) ? paintBg : paintFg;

											if (paintTool === 'picker') {
											const px = paintCtx.getImageData(pos.x, pos.y, 1, 1).data;
											const hex = '#' + [px[0], px[1], px[2]].map(v => v.toString(16).padStart(2, '0')).join('');
											setPaintColor(hex, e.button === 2 ? 'bg' : 'fg');
											document.getElementById('paintStatusMsg').textContent = `Picked color ${hex}`;
											return;
											}

											if (paintTool === 'bucket') {
											floodFillPaint(pos.x, pos.y, useColor);
											pushPaintHistory();
											playTone(540, 0.06, 'triangle', 0.1, 0);
											return;
											}

											if (paintTool === 'stamp') {
											drawPaintMehndiStamp(pos.x, pos.y, useColor, Math.max(10, paintSize * 2.2));
											pushPaintHistory();
											playTone(920, 0.06, 'sine', 0.1, 0);
											return;
											}

											paintDrawing = true;
											paintStartX = paintLastX = pos.x;
											paintStartY = paintLastY = pos.y;
											paintSnapshot = paintCtx.getImageData(0, 0, paintCanvas.width, paintCanvas.height);

											if (paintTool === 'pencil' || paintTool === 'brush' || paintTool === 'eraser') {
											drawPaintStroke(pos.x, pos.y, pos.x + 0.1, pos.y + 0.1, useColor);
											} else if (paintTool === 'spray') {
											sprayPaintAt(pos.x, pos.y, useColor);
											}
											}

											function onPaintMove(e) {
											const pos = getPaintPos(e);
											document.getElementById('paintCoords').textContent = `${pos.x}, ${pos.y} px`;
											if (!paintDrawing) return;
											const useColor = (e.buttons === 2) ? paintBg : paintFg;

											if (paintTool === 'pencil' || paintTool === 'brush' || paintTool === 'eraser') {
											drawPaintStroke(paintLastX, paintLastY, pos.x, pos.y, useColor);
											paintLastX = pos.x;
											paintLastY = pos.y;
											} else if (paintTool === 'spray') {
											sprayPaintAt(pos.x, pos.y, useColor);
											} else if (paintTool === 'line' || paintTool === 'rect' || paintTool === 'ellipse') {
											paintCtx.putImageData(paintSnapshot, 0, 0);
											drawPaintShape(paintStartX, paintStartY, pos.x, pos.y, useColor);
											}
											}

											function onPaintUp() {
											if (!paintDrawing) return;
											paintDrawing = false;
											paintSnapshot = null;
											pushPaintHistory();
											}

											function drawPaintStroke(x1, y1, x2, y2, color) {
											paintCtx.save();
											paintCtx.strokeStyle = paintTool === 'eraser' ? '#ffffff' : color;
											paintCtx.lineWidth = paintTool === 'pencil' ? 1.5 : (paintTool === 'eraser' ? paintSize * 2.2 : paintSize);
											paintCtx.lineCap = 'round';
											paintCtx.lineJoin = 'round';
											paintCtx.beginPath();
											paintCtx.moveTo(x1, y1);
											paintCtx.lineTo(x2, y2);
											paintCtx.stroke();
											paintCtx.restore();
											}

											function sprayPaintAt(cx, cy, color) {
											paintCtx.save();
											paintCtx.fillStyle = color;
											const radius = Math.max(8, paintSize * 2.1);
											const density = Math.max(18, paintSize * 4);
											for (let i = 0; i < density; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * radius;
    paintCtx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.5, 1.5);
  }
  paintCtx.restore();
}

function drawPaintShape(x1, y1, x2, y2, color) {
  paintCtx.save();
  paintCtx.strokeStyle = color;
  paintCtx.fillStyle = color;
  paintCtx.lineWidth = Math.max(1.5, paintSize * 0.65);
  const fillIt = document.getElementById('paintFillShape').checked;
  paintCtx.beginPath();
  if (paintTool === 'line') {
    paintCtx.moveTo(x1, y1);
    paintCtx.lineTo(x2, y2);
    paintCtx.stroke();
  } else if (paintTool === 'rect') {
    const rx = Math.min(x1, x2), ry = Math.min(y1, y2);
    const rw = Math.abs(x2 - x1), rh = Math.abs(y2 - y1);
    if (fillIt) paintCtx.fillRect(rx, ry, rw, rh);
    else paintCtx.strokeRect(rx, ry, rw, rh);
  } else if (paintTool === 'ellipse') {
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
    const rx = Math.max(1, Math.abs(x2 - x1) / 2), ry = Math.max(1, Math.abs(y2 - y1) / 2);
    paintCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    if (fillIt) paintCtx.fill(); else paintCtx.stroke();
  }
  paintCtx.restore();
}

function drawPaintMehndiStamp(cx, cy, color, r) {
  paintCtx.save();
  paintCtx.strokeStyle = color;
  paintCtx.fillStyle = color;
  paintCtx.lineWidth = 1.6;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    paintCtx.beginPath();
    paintCtx.ellipse(cx + Math.cos(a) * (r * 0.55), cy + Math.sin(a) * (r * 0.55), r * 0.45, r * 0.2, a, 0, Math.PI * 2);
    paintCtx.stroke();
  }
  paintCtx.beginPath();
  paintCtx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
  paintCtx.fill();
  paintCtx.restore();
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
}

function floodFillPaint(startX, startY, fillHex) {
  const w = paintCanvas.width, h = paintCanvas.height;
  if (startX < 0 || startX >= w || startY < 0 || startY >= h) return;
  const img = paintCtx.getImageData(0, 0, w, h);
  const d = img.data;
  const idx0 = (startY * w + startX) * 4;
  const sr = d[idx0], sg = d[idx0 + 1], sb = d[idx0 + 2];
  const [fr, fg, fb] = hexToRgb(fillHex);
  if (sr === fr && sg === fg && sb === fb) return;

											const tol = 28;
											const match = (i) => Math.abs(d[i] - sr) <= tol && Math.abs(d[i + 1] - sg) <= tol && Math.abs(d[i + 2] - sb) <= tol;
											const visited = new Uint8Array(w * h);
											const stack = [[startX, startY]];

											while (stack.length) {
											const [cx, cy] = stack.pop();
											let lx = cx;
											while (lx >= 0 && !visited[cy * w + lx] && match((cy * w + lx) * 4)) lx--;
											lx++;
											let spanUp = false, spanDown = false;
											while (lx < w && !visited[cy * w + lx] && match((cy * w + lx) * 4)) {
											const pi = cy * w + lx;
											visited[pi] = 1;
											const di = pi * 4;
											d[di] = fr; d[di + 1] = fg; d[di + 2] = fb; d[di + 3] = 255;

											if (cy > 0) {
											const upOk = !visited[(cy - 1) * w + lx] && match(((cy - 1) * w + lx) * 4);
											if (!spanUp && upOk) { stack.push([lx, cy - 1]); spanUp = true; }
											else if (spanUp && !upOk) spanUp = false;
											}
											if (cy < h - 1) {
        const dnOk = !visited[(cy + 1) * w + lx] && match(((cy + 1) * w + lx) * 4);
											if (!spanDown && dnOk) { stack.push([lx, cy + 1]); spanDown = true; }
											else if (spanDown && !dnOk) spanDown = false;
											}
											lx++;
											}
											}
											paintCtx.putImageData(img, 0, 0);
											}

											function paintSavePng() {
											const dataUrl = paintCanvas.toDataURL('image/png');
											// Trigger direct PNG download
											const a = document.createElement('a');
											a.href = dataUrl;
											a.download = `UjalaOS_Paint_${Date.now()}.png`;
											document.body.appendChild(a);
											a.click();
											a.remove();

											// Also show a Win98 Save preview dialog (so right-click Save As always works even in sandboxed frames!)
											openPopup('💾 Saved Artwork (MS Paint 98)', `
											<div style="text-align:center;">
												<div style="font-weight:bold; color:#006600; margin-bottom:6px;">✅ Artwork downloaded as PNG!</div>
												<img src="${dataUrl}" alt="Saved Paint Artwork" style="max-width:100%; max-height:175px; border:2px inset #808080; background:#fff;" />
												<div style="font-size:10.5px; color:#444; margin-top:5px;">
													Tip: You can also right-click the image above and choose <b>Save Image As...</b>
												</div>
											</div>
											`);
											document.getElementById('paintStatusMsg').textContent = 'Saved PNG successfully!! 💾';
											morSay(tr(
											'Wah ji wah!! Picasso of Lahore!! Your MS Paint masterpiece is saved!! 🖌️🦚',
											'Bravo!! Master artist!! Your MS Paint masterpiece is saved!! 🖌️🦚'
											));
											}

											function savePaintInNewTab() {
											const dataUrl = paintCanvas.toDataURL('image/png');
											const fileName = `UjalaOS_Paint_${Date.now()}.png`;
											const w = window.open('', '_blank');
											if (w) {
											w.document.open();
											w.document.write(`<!DOCTYPE html>
											<html>
												<head>
													<meta charset="UTF-8">
														<meta name="viewport" content="width=device-width,initial-scale=1">
															<title>${fileName}</title>
															<style>
																body { margin:0; min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; background:#16081a; color:#fff8dc; font-family:Tahoma,Arial,sans-serif; padding:18px; text-align:center; }
																img { max-width:95vw; max-height:74vh; background:#fff; border:4px solid #ffdd00; box-shadow:0 8px 26px rgba(0,0,0,0.6); }
																a.dl { display:inline-block; padding:10px 18px; background:#00a86b; color:#fff; font-weight:bold; text-decoration:none; border:2px solid #fff; border-radius:4px; }
																p { margin:0; font-size:13px; color:#ffea8a; }
															</style>
												</head>
												<body>
													<p>🎨 Your MS Paint 98 Artwork — tap Download below (or long-press / right-click image to Save)</p>
													<img src="${dataUrl}" alt="MS Paint 98 Artwork" />
													<a class="dl" href="${dataUrl}" download="${fileName}">💾 Download PNG</a>
												</body>
											</html>`);
											w.document.close();
											document.getElementById('paintStatusMsg').textContent = 'Opened artwork in a new tab!! 🌐';
											} else {
											paintSavePng();
											}
											}

											let pendingPaintDataUrl = '';

											function paintSaveToGallery() {
											pendingPaintDataUrl = paintCanvas.toDataURL('image/jpeg', 0.82);
											const savedArtist = escapeGalleryHtml(localStorage.getItem('ujalaos_artist_name') || '');
											openPopup('🖌️ Pin to Your Studio Gallery', `
											<div style="text-align:center;">
												<img src="${pendingPaintDataUrl}" alt="Your Painting Preview" style="max-width:100%; max-height:135px; border:2px inset #808080; background:#fff; margin-bottom:8px;" />
												<div style="display:flex; flex-direction:column; gap:6px; text-align:left;">
													<input id="pinArtTitle" class="retro-input" maxlength="48" placeholder="Title (optional, e.g. Peacock Sunset)" />
													<input id="pinArtArtist" class="retro-input" maxlength="30" placeholder="Your name (optional)" value="${savedArtist}" />
												</div>
												<button class="win-btn win-btn-hot" style="margin-top:9px; width:100%; padding:5px 10px;" onclick="confirmPinPaintToGallery(this)">✨ Publish Live to Your Studio Gallery</button>
											</div>
											`);
											}

											async function confirmPinPaintToGallery(btn) {
											if (!pendingPaintDataUrl) return;
											const titleEl = document.getElementById('pinArtTitle');
											const artistEl = document.getElementById('pinArtArtist');
											const title = (titleEl && titleEl.value.trim()) ? titleEl.value.trim().slice(0, 48) : 'Visitor Masterpiece';
											const artist = (artistEl && artistEl.value.trim()) ? artistEl.value.trim().slice(0, 30) : 'Visitor';
											try { localStorage.setItem('ujalaos_artist_name', artist); } catch (e) {}

											const piece = { title, artist, src: pendingPaintDataUrl, ts: Date.now() };
											pendingPaintDataUrl = '';
											if (btn && btn.closest('.win98-window')) btn.closest('.win98-window').remove();

											YOUR_ART_PIECES.unshift(piece);
											try { localStorage.setItem(YOUR_GALLERY_STORAGE_KEY, JSON.stringify(YOUR_ART_PIECES.slice(0, 12))); } catch (e) {}
											renderYourStudioGallery();
											openYourStudioGallery();
											playSfx('balle');
											document.getElementById('paintStatusMsg').textContent = 'Published live into Your Studio Gallery!! 🖼️✨';
											morSay(tr(
											`Mashallah ${artist}!! "${title}" is now framed in Your Studio Gallery!! 🖼️✨`,
											`Wonderful ${artist}!! "${title}" is now framed in Your Studio Gallery!! 🖼️✨`
											));

											const dbBase = typeof getCloudDbBase === 'function' ? getCloudDbBase() : '';
											const badge = document.getElementById('yourGallerySyncBadge');
											if (dbBase) {
											try {
											const res = await fetch(`${dbBase}/your_gallery.json`, {
											method: 'POST',
											headers: { 'Content-Type': 'application/json' },
											body: JSON.stringify(piece)
											});
											if (res.ok && badge) badge.textContent = '🟢 LIVE';
											} catch (e) {
											if (badge) badge.textContent = '💾 LOCAL';
											}
											}
											}

											// ----------------------- COLLABORATIVE POETRY ENGINE -----------------------
											// LIVE MULTI-USER CLOUD SYNC (FIREBASE REALTIME DATABASE):
											// Powers Collaborative Poetry, Live Guestbook, and Your Studio Gallery across visitors!
											const COLLAB_POEM_DB_URL = "https://ujala-s-default-rtdb.firebaseio.com";

											const POEM_STORAGE_KEY = 'ujalaos_collab_poem_v1';
											let collabPoem = [];
											let myAddedPoemStack = []; // tracks { id, text } added in this session for safe Undo
											let cloudSyncActive = false;
											let cloudPollTimer = null;

											function getCloudDbBase() {
											return (COLLAB_POEM_DB_URL || '').trim().replace(/\/+$/, '');
											}

											function setPoemSyncBadge(live) {
											cloudSyncActive = !!live;
											const badge = document.getElementById('poemSyncBadge');
											if (!badge) return;
											if (live) {
											badge.textContent = '🟢 LIVE SYNC';
											badge.style.background = '#e8f5e9';
											badge.style.color = '#006600';
											badge.style.borderColor = '#006600';
											} else {
											badge.textContent = '🔗 SHARE LINK';
											badge.style.background = '#fff3cd';
											badge.style.color = '#6b4400';
											badge.style.borderColor = '#8a4b00';
											}
											}

											function escPoemHtml(str) {
											return String(str)
											.replace(/&/g, '&amp;')
											.replace(/</g, '&lt;')
											.replace(/>/g, '&gt;')
											.replace(/"/g, '&quot;');
											}

											function encodePoemPayload(lines) {
											const compact = lines.map(l => (l.author && l.author !== 'Anonymous') ? [l.text, l.author] : [l.text]);
											const bytes = new TextEncoder().encode(JSON.stringify(compact));
											let bin = '';
											bytes.forEach(b => { bin += String.fromCharCode(b); });
											return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
											}

											function decodePoemPayload(encoded) {
											try {
											let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
											while (b64.length % 4) b64 += '=';
											const bin = atob(b64);
											const bytes = new Uint8Array(bin.length);
											for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(parsed)) return null;
    return parsed
      .filter(item => Array.isArray(item) && typeof item[0] === 'string' && item[0].trim())
											.map(item => ({
											text: item[0].trim().slice(0, 140),
											author: (typeof item[1] === 'string' && item[1].trim()) ? item[1].trim().slice(0, 24) : 'Anonymous'
											}));
											} catch (e) {
											return null;
											}
											}

											function getPoemHashParam() {
											try {
											const hash = window.location.hash || '';
											const hm = hash.match(/poem=([A-Za-z0-9_-]+)/);
											if (hm) return hm[1];
											const search = window.location.search || '';
											const sm = search.match(/[?&]poem=([A-Za-z0-9_-]+)/);
											if (sm) return sm[1];
											} catch (e) {}
											return null;
											}

											function getShareablePoemUrl() {
											const base = (window.location.href || '').split('#')[0];
											if (cloudSyncActive) return `${base}#poetry`;
											if (!collabPoem.length) return base;
											return `${base}#poem=${encodePoemPayload(collabPoem)}`;
											}

											function saveAndSyncPoemLocal() {
											try {
											localStorage.setItem(POEM_STORAGE_KEY, JSON.stringify(collabPoem));
											} catch (e) {}
											if (!cloudSyncActive) {
											try {
											const newHash = collabPoem.length ? `#poem=${encodePoemPayload(collabPoem)}` : '';
											if (window.history && window.history.replaceState) {
											const base = (window.location.href || '').split('#')[0];
											window.history.replaceState(null, '', base + newHash);
											}
											} catch (e) {}
											}
											}

											async function fetchCloudPoem(silent = false) {
											const dbBase = getCloudDbBase();
											if (!dbBase) return false;
											try {
											const res = await fetch(`${dbBase}/poem.json`, { cache: 'no-store' });
											if (!res.ok) throw new Error(`HTTP ${res.status}`);
											const data = await res.json();
											const list = [];
											if (data && typeof data === 'object') {
											Object.keys(data).forEach(key => {
											const entry = data[key];
											if (entry && typeof entry.text === 'string' && entry.text.trim()) {
											list.push({
											id: key,
											text: entry.text.trim().slice(0, 140),
											author: (typeof entry.author === 'string' && entry.author.trim()) ? entry.author.trim().slice(0, 24) : 'Anonymous',
											ts: Number(entry.ts) || 0
											});
											}
											});
											list.sort((a, b) => (a.ts - b.ts) || String(a.id).localeCompare(String(b.id)));
											}
											const prevSig = JSON.stringify(collabPoem.map(x => [x.id || '', x.text, x.author]));
											const nextSig = JSON.stringify(list.map(x => [x.id || '', x.text, x.author]));
											setPoemSyncBadge(true);
											if (prevSig !== nextSig) {
											const grew = list.length > collabPoem.length && silent;
											collabPoem = list;
											try { localStorage.setItem(POEM_STORAGE_KEY, JSON.stringify(collabPoem)); } catch (e) {}
											renderCollabPoem(grew);
											}
											return true;
											} catch (e) {
											setPoemSyncBadge(false);
											return false;
											}
											}

											function openCollaborativePoetry() {
											focusWin('win-creative');
											const tabBtn = document.getElementById('tabBtnPoetry');
											if (tabBtn) openCreativeTab(tabBtn, 'tabPoetry');
											}

											function renderCollabPoem(highlightLast = false) {
											const box = document.getElementById('collabPoemLines');
											const badge = document.getElementById('poemCountBadge');
											const hint = document.getElementById('poemTurnHint');
											const undoBtn = document.getElementById('poemUndoBtn');
											if (!box) return;

											const n = collabPoem.length;
											if (badge) badge.textContent = `${n} ${n === 1 ? 'LINE' : 'LINES'}`;
											if (undoBtn) undoBtn.style.display = myAddedPoemStack.length > 0 ? 'inline-block' : 'none';

											if (n === 0) {
											box.innerHTML = `<div class="poem-empty">✨ No lines yet — write the opening line of our collaborative poem below!</div>`;
											if (hint) {
											hint.textContent = cloudSyncActive
											? 'Write the first line below — everyone with this link sees new lines live!'
											: 'Write the first line below, then copy & share the link so the next person can add theirs!';
											}
											} else {
											box.innerHTML = collabPoem.map((item, idx) => {
											const num = String(idx + 1).padStart(2, '0');
											const isNew = highlightLast && idx === n - 1;
											return `
											<div class="poem-line ${isNew ? 'new-verse' : ''}">
												<span class="poem-num">${num}</span>
												<span class="poem-verse">"${escPoemHtml(item.text)}"</span>
												<span class="poem-author">— ${escPoemHtml(item.author)}</span>
											</div>
											`;
											}).join('');
											box.scrollTop = box.scrollHeight;
											if (hint) {
											hint.textContent = cloudSyncActive
											? `Line #${n + 1} is up next! Add your verse — synced live for everyone with this link.`
											: `Line #${n + 1} is up next! Read the poem above, add your line, then share the link with the next poet.`;
											}
											}
											}

											async function addPoemLine() {
											const lineInp = document.getElementById('poemLineInput');
											const authorInp = document.getElementById('poemAuthorInput');
											const statusEl = document.getElementById('poemStatus');
											if (!lineInp) return;

											const text = lineInp.value.trim();
											if (!text) {
											if (statusEl) {
											statusEl.style.color = '#cc0000';
											statusEl.textContent = 'Type a line of poetry first!';
											}
											lineInp.focus();
											return;
											}

											const author = (authorInp && authorInp.value.trim()) ? authorInp.value.trim() : 'Anonymous';
											const entry = { text, author, ts: Date.now() };
											lineInp.value = '';

											const dbBase = getCloudDbBase();
											if (dbBase) {
											try {
											const res = await fetch(`${dbBase}/poem.json`, {
											method: 'POST',
											headers: { 'Content-Type': 'application/json' },
											body: JSON.stringify(entry)
											});
											if (!res.ok) throw new Error(`HTTP ${res.status}`);
											const saved = await res.json();
											entry.id = saved && saved.name ? saved.name : null;
											setPoemSyncBadge(true);
											} catch (e) {
											setPoemSyncBadge(false);
											}
											}

											collabPoem.push(entry);
											myAddedPoemStack.push(entry);
											saveAndSyncPoemLocal();
											renderCollabPoem(true);

											playTone(784, 0.08, 'triangle', 0.12, 0);
											playTone(1046.5, 0.12, 'triangle', 0.12, 0.08);
											if (statusEl) {
											statusEl.style.color = '#006600';
											statusEl.textContent = cloudSyncActive
											? `✅ Line #${collabPoem.length} published live for everyone!`
											: `✅ Line #${collabPoem.length} added! Click "🔗 Copy Link for Next Poet" to pass it on!`;
											}
											morSay(tr(
											`Wah wah ${author}!! Line #${collabPoem.length} added to our collaborative Mushaira!! ✒️🦚`,
											`Beautiful ${author}!! Line #${collabPoem.length} added to our collaborative poem!! ✒️🦚`
											));
											}

											async function undoMyPoemLine() {
											if (!myAddedPoemStack.length || !collabPoem.length) return;
											const lastMine = myAddedPoemStack.pop();
											const dbBase = getCloudDbBase();
											if (dbBase && lastMine && lastMine.id) {
											try {
											await fetch(`${dbBase}/poem/${encodeURIComponent(lastMine.id)}.json`, { method: 'DELETE' });
											} catch (e) {}
											}
											const idx = collabPoem.lastIndexOf(lastMine);
											if (idx >= 0) collabPoem.splice(idx, 1);
											else collabPoem.pop();

											saveAndSyncPoemLocal();
											renderCollabPoem(false);
											playSfx('beep');
											const statusEl = document.getElementById('poemStatus');
											if (statusEl) {
											statusEl.style.color = '#6b1108';
											statusEl.textContent = '↩️ Removed your last line.';
											}
											}

											function sharePoemLink() {
											const url = getShareablePoemUrl();
											const statusEl = document.getElementById('poemStatus');
											const showFallbackPopup = () => {
											openPopup('🔗 Pass the Poem Link to the Next Poet!', `
											<div style="font-size:11.5px; margin-bottom:6px;">
												${cloudSyncActive
												? 'Send this link to anyone — they\'ll see all lines live and can add the next verse!'
												: `Send this link to the next person — it carries all <b>${collabPoem.length}</b> ${collabPoem.length === 1 ? 'line' : 'lines'} so they can add the next verse!`}
											</div>
											<input class="retro-input" style="width:100%; font-size:10.5px;" value="${escPoemHtml(url)}" readonly="" onclick="this.select()" />
											`);
											};

											if (navigator.clipboard && navigator.clipboard.writeText) {
											navigator.clipboard.writeText(url).then(() => {
											if (statusEl) {
											statusEl.style.color = '#006600';
											statusEl.textContent = '🔗 Link copied! Send it to the next person to add their line!';
											}
											playSfx('balle');
											}).catch(showFallbackPopup);
											} else {
											showFallbackPopup();
											}
											}

											function copyFullPoem() {
											const statusEl = document.getElementById('poemStatus');
											if (!collabPoem.length) {
											if (statusEl) {
											statusEl.style.color = '#cc0000';
											statusEl.textContent = 'Add at least one line before copying!';
											}
											return;
											}
											const formatted = collabPoem.map((l, i) => `${i + 1}. ${l.text}  — ${l.author}`).join('\n');
											const showTextPopup = () => {
											openPopup('📋 Collaborative Poem', `<pre style="white-space:pre-wrap; font-family:Georgia, serif; font-size:11.5px; background:#faf3e0; padding:8px; border:2px inset #b87300; margin:0;">${escPoemHtml(formatted)}</pre>`);
											};
											if (navigator.clipboard && navigator.clipboard.writeText) {
											navigator.clipboard.writeText(formatted).then(() => {
											if (statusEl) {
											statusEl.style.color = '#006600';
											statusEl.textContent = '📋 Full poem copied to clipboard!';
											}
											playSfx('beep');
											}).catch(showTextPopup);
											} else {
											showTextPopup();
											}
											}

											async function initCollabPoem() {
											const hash = window.location.hash || '';
											const fromUrl = getPoemHashParam();
											const dbBase = getCloudDbBase();

											if (dbBase) {
											const ok = await fetchCloudPoem(false);
											if (ok) {
											renderCollabPoem(false);
											if (hash.includes('poetry') || fromUrl) openCollaborativePoetry();
											clearInterval(cloudPollTimer);
											cloudPollTimer = setInterval(() => fetchCloudPoem(true), 4000);
											return;
											}
											}

											setPoemSyncBadge(false);
											let loadedFromLink = false;
											if (fromUrl) {
											const decoded = decodePoemPayload(fromUrl);
											if (decoded && decoded.length) {
											collabPoem = decoded;
											loadedFromLink = true;
											try { localStorage.setItem(POEM_STORAGE_KEY, JSON.stringify(collabPoem)); } catch (e) {}
											}
											}
											if (!loadedFromLink) {
											try {
											const saved = JSON.parse(localStorage.getItem(POEM_STORAGE_KEY) || '[]');
											if (Array.isArray(saved)) {
											collabPoem = saved.filter(l => l && typeof l.text === 'string' && l.text.trim());
											}
											} catch (e) {}
											}
											renderCollabPoem(false);
											if (loadedFromLink || hash.includes('poetry')) {
											openCollaborativePoetry();
											}
											}

											window.addEventListener('hashchange', () => {
											const hash = window.location.hash || '';
											const fromUrl = getPoemHashParam();
											if (fromUrl && !cloudSyncActive) {
											const decoded = decodePoemPayload(fromUrl);
											if (decoded && decoded.length) {
											collabPoem = decoded;
											renderCollabPoem(false);
											openCollaborativePoetry();
											}
											} else if (hash.includes('poetry')) {
											openCollaborativePoetry();
											}
											});

											// ----------------------- CLOCK & BOOTSTRAP -----------------------
											let hits = 420786;
											function updateClock() {
											const now = new Date();
											document.getElementById('taskbarClock').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
											if (Math.random() < 0.3) {
    hits++;
    document.getElementById('hitCount').textContent = hits.toLocaleString();
  }
}
document.getElementById('aboutDate').textContent = new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

function initMobileEnhancements() {
  // Truck Racer mobile touch buttons
  document.querySelectorAll('.truck-touch-pad button').forEach(btn => {
    const key = btn.dataset.k;
    if (!key) return;
    const press = (e) => {
      e.preventDefault();
      if (typeof raceKeys !== 'undefined' && key in raceKeys) raceKeys[key] = true;
											};
											const release = () => {
											if (typeof raceKeys !== 'undefined' && key in raceKeys) raceKeys[key] = false;
											};
											btn.addEventListener('pointerdown', press);
											btn.addEventListener('pointerup', release);
											btn.addEventListener('pointerleave', release);
											btn.addEventListener('pointercancel', release);
											});

											// Prevent stuck strokes if a touch gesture is interrupted on mobile
											window.addEventListener('pointercancel', () => {
											if (typeof onPaintUp === 'function') onPaintUp();
											});

											// Keep Chacha Mor's bubble collapsed on narrow mobile screens at load so content stays unobstructed
											if (window.matchMedia && window.matchMedia('(max-width: 780px)').matches) {
											const bubble = document.getElementById('morBubble');
											if (bubble) bubble.classList.add('collapsed');
											}
											}

											initDraggableWindows();
											initTerminal();
											initChat();
											initMsPaint();
											renderStudioGallery();
											renderHighSchoolArt();
											initYourStudioGallery();
											initCollabPoem();
											initLiveGuestbook();
											initMobileEnhancements();
											updateRaceHud();
											renderTaskbar();
											updateClock();
											setInterval(updateClock, 1000);
											animateLoop();

										
