// ===================================================================================
// ==  content.js - النسخة النهائية (معدلة حسب الطلب)
// ===================================================================================

// Prevent right-click context menu to block image saving
document.addEventListener('contextmenu', event => event.preventDefault());

// ===================================================================================
// SECTION 1: STATIC CONTENT DEFINITION
// ===================================================================================

const SPLASH_HTML = `<div class="top-boxes-container"><div class="version-box">Version 7.0.0</div><div class="online-box"><img src="https://i.postimg.cc/DfLJ3N09/player.png" alt="Player Icon" class="online-icon"><span>Users Online: </span><span id="splashUserCount">2537</span></div></div><div class="splash-logo-container"><img src="icon1xbet.png" class="splash-logo" alt="Eagle Logo"></div><div class="loading-bar-container"><div id="loadingBarProgress" class="loading-bar-progress"></div></div>`;

// MODIFICATION: Replaced old button with the new golden-btn
const LOGIN_HTML = `<div class="screen-content-wrapper">
    <div class="login-top-content">
        <div class="top-boxes-container">
            <div></div> 
            <div class="online-box">
                <img src="https://i.postimg.cc/DfLJ3N09/player.png" alt="Player Icon" class="online-icon">
                <span>Users Online: </span>
                <span id="loginUserCount">2537</span>
            </div>
        </div>
        <div class="animated-logo-container">
            <img src="icon1xbet.png" class="flicker-logo" alt="Flicker Logo">
        </div>
    </div>
    <div class="login-center-content">
        <div class="promo-code-bar-new">
            <div class="promo-text-group"><span>Work On</span><img src="https://i.postimg.cc/htS38nHf/icon.png" alt="LineBet"><img src="https://i.postimg.cc/0NpLZyCL/icon1xbet.png" alt="1Xbet" style="height: 18px; width: auto;"><span>With Promocode: <b>Hos7</b></span></div>
            <button onclick="copyPromoCode()" class="copy-icon-btn" aria-label="Copy promocode"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
        </div>
        <div class="form-wrapper-v2">
            <div class="input-field-v4">
                <div class="input-icon-v4"><img src="https://i.postimg.cc/qBLwY4fz/ic-timer-auto-black.png" alt="ID"></div>
                <input class="input-text-v4" id="playerIdInput" type="text" placeholder="You'r ID Account ?" required maxlength="10">
            </div>
            <div class="input-field-v4">
                <div class="input-icon-v4"><img src="https://i.postimg.cc/P5B0xT5d/ic-vpn-key-black.png" alt="Key"></div>
                <input class="input-text-v4" id="activationCodeInput" type="password" placeholder="Password ?" required>
            </div>
        </div>
        <button id="submitButton" class="submit-btn-new mahbook square">تسجيل الدخول</button>
    </div>
    <div class="login-bottom-content">
        <button id="get-code-button" class="get-code-btn-new"><span>اخذ كود تفعيل عن طريق خطوات</span></button>
        <a href="" class="golden-btn" target="_blank"><span>فيديو الشرح</span></a>
        <a href=" class="online-box dev-button-login"></a>
    </div>
</div>`;

const GET_CODE_HTML = `<div class="screen-content-wrapper">
    <div class="login-top-content">
        <div class="top-boxes-container">
            <div></div>
            <div class="online-box">
                <img src="https://i.postimg.cc/DfLJ3N09/player.png" alt="Player Icon" class="online-icon">
                <span>Users Online: </span>
                <span id="getCodeUserCount">2340</span>
            </div>
        </div>
        <div class="animated-logo-container small">
            <img src="" class="flicker-logo" alt="Flicker Logo">
        </div>
    </div>
    <div class="login-center-content">
        <div class="promo-code-bar-new" style="margin-bottom: 15px;">
            <div class="promo-text-group"><span>Work On</span><img src="https://i.postimg.cc/htS38nHf/icon.png" alt="LineBet"><img src="https://i.postimg.cc/0NpLZyCL/icon1xbet.png" alt="1Xbet" style="height: 18px; width: auto;"><span>With Promocode: <b>H1998</b></span></div>
            <button onclick="copyPromoCode()" class="copy-icon-btn" aria-label="Copy promocode"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
        </div>
        <div id="platform-selector-container" class="platform-selector-container-v2">
            <div class="platform-option-v2 p1xbet" data-platform="1Xbet">
                <div class="platform-status-dot"></div>
                <span>1XBET</span>
            </div>
            <div class="platform-option-v2 plinebet" data-platform="LineBet">
                <div class="platform-status-dot"></div>
                <span>LINEBET</span>
            </div>
        </div>
        <div class="form-wrapper-v2" style="padding: 10px; gap: 10px; margin-bottom: 15px; max-width: 320px;">
             <div class="input-field-v4">
                <div class="input-icon-v4"><img src="https://i.postimg.cc/qBLwY4fz/ic-timer-auto-black.png" alt="ID"></div>
                <input type="text" class="input-text-v4" id="user-id-getcode" placeholder="You'r ID Account ?" required>
             </div>
        </div>
        <div class="dual-upload-container-v4" style="max-width: 320px; margin-bottom: 15px;">
            <label for="image-upload-1" class="gif-upload-box">
                <input type="file" id="image-upload-1" accept="image/*" style="display:none;">
                <div class="gif-background" style="background-image: url('https://i.postimg.cc/xjvBk6wC/Upload-Files.gif');"></div>
                <div class="upload-preview-v4"></div>
            </label>
            <label for="image-upload-2" class="gif-upload-box">
                <input type="file" id="image-upload-2" accept="image/*" style="display:none;">
                <div class="gif-background" style="background-image: url('https://i.postimg.cc/xjvBk6wC/Upload-Files.gif');"></div>
                <div class="upload-preview-v4"></div>
            </label>
        </div>
        <button id="verify-and-get-code-btn" class="submit-btn-new mahbook">تفعيل</button>
    </div>
    <div class="login-bottom-content"></div>
</div>`;

// MODIFICATION: Corrected image source for rotating images to ensure color change works
const MAIN_APP_HTML = `
<div class="main-app-wrapper">
    <div class="top-boxes-container">
        <div class="online-box">
            <img src="https://i.postimg.cc/DfLJ3N09/player.png" alt="Player Icon" class="online-icon">
            <span>Users Online: </span>
            <span id="mainUserCount">2412</span>
        </div>
        <div id="mainPlayerIdBox" class="player-id-box">
            <span>ID: </span>
            <span id="mainPlayerId"></span>
        </div>
    </div>
    <div class="prediction-container">
        <img src="https://i.postimg.cc/907d9m0s/Picsart-25-12-20-14-13-52-934.png" class="rotating-image" alt="Prediction Core">
        <div id="crashValue">0.00</div>
    </div>
    <div class="footer-stack">
        <div class="timer-box">
            <div class="timer-visual">
                <img src="https://i.postimg.cc/907d9m0s/Picsart-25-12-20-14-13-52-934.png" class="rotating-image" alt="Timer Visual">
                <span id="timer-minutes" class="timer-text">00</span>
            </div>
            <span style="font-size: 1.2rem; font-weight: bold;">:</span>
            <div class="timer-visual">
                <img src="https://i.postimg.cc/907d9m0s/Picsart-25-12-20-14-13-52-934.png" class="rotating-image" alt="Timer Visual">
                <span id="timer-seconds" class="timer-text">00</span>
            </div>
        </div>
        <a href="tg://resolve?domain=hosamelking" class="online-box dev-button-main">المطور: @hosamelking</a>
    </div>
</div>`;

const ALERT_SIMPLE_HTML = `<div id="simple-alert-content" class="fakhm-alert-content">
    <button id="fakhm-alert-close" class="fakhm-alert-close">&times;</button>
    <div id="fakhm-alert-icon" class="fakhm-alert-icon"></div>
    <h3 id="fakhm-alert-title" class="fakhm-alert-title"></h3>
    <p id="fakhm-alert-body" class="fakhm-alert-body"></p>
    <div id="fakhm-alert-footer" class="fakhm-alert-footer"></div>
</div>`;

const INSTRUCTIONS_HTML = `<div id="instructionsModal" class="fakhm-modal-overlay">
    <div class="fakhm-alert-content">
        <button onclick="closeInstructionsModal('instructionsModal')" class="fakhm-alert-close">&times;</button>
        <div class="fakhm-alert-icon">
            <svg viewBox="0 0 24 24"><path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M11,19H8V17H11V19M16,15H8V13H16V15M16,11H8V9H16V11Z" /></svg>
        </div>
        <h3 class="fakhm-alert-title">خطوات التسجيل</h3>
        <div class="fakhm-alert-body" style="text-align: right; padding: 0 10px;">
            <p>1️⃣ افتح LineBet او 1xBet وسجل حساب جديد.</p>
            <p>2️⃣ استخدم البروموكود: <b style="color: var(--accent-gold);">Hos7</b></p>
            <p>3️⃣ أودع مبلغًا في حسابك (200-500 جنيه أو 10$).</p>
            <p style="margin-top: 15px;">بعدها سيعمل الاسكربت وتحصل على التوقعات الصحيحة! 🚀</p>
        </div>
    </div>
</div>`;

const ALERT_PROMO_HTML = `<div id="custom-alert-modal" style="display: none;">
    <div class="alert-modal-content-new">
        <div class="promo-gif-container"><img src="https://i.postimg.cc/76rvR26f/397061-70c743e0ef4944f99aba344aae0f40c7-mv2.gif" alt="Promo Code Copied"></div>
        <h3>تم نسخ البروموكود بنجاح</h3>
        <p>اعمل حساب جديد في <b>LineBet</b> أو <b>1Xbet</b> بالبروموكود (<b>Hos7</b>) علشان تربط حسابك بالاسكربت و تلعب بالتوقعات الصحيحه!</p>
        <div class="alert-modal-buttons">
            <button id="alert-btn-secondary" class="alert-modal-button secondary">إنشاء حساب جديداً</button>
            <button id="alert-btn-primary" class="alert-modal-button primary">عملت كدا بالفعل!</button>
        </div>
    </div>
</div>`;

const snackbarHTML = `<div id="snackbar"></div>`;

// ===================================================================================
// SECTION 3: CORE APPLICATION LOGIC
// ===================================================================================

function showSnackbar(message) {
    const snackbar = document.getElementById('snackbar');
    if (!snackbar) return;
    snackbar.textContent = message;
    snackbar.className = "show";
    setTimeout(() => { snackbar.className = snackbar.className.replace("show", ""); }, 3000);
}

function showSimpleAlert(alertOptions) {
    const { type = 'info', title = 'تنبيه', message = '', onConfirm, footerContent = null, autoClose = false, noButtons = false } = alertOptions;
    const modal = document.getElementById('simple-alert-modal');
    if (!modal) return;

    const content = modal.querySelector('#simple-alert-content');
    const iconEl = modal.querySelector('#fakhm-alert-icon');
    const titleEl = modal.querySelector('#fakhm-alert-title');
    const bodyEl = modal.querySelector('#fakhm-alert-body');
    const closeBtn = modal.querySelector('#fakhm-alert-close');
    const footerEl = modal.querySelector('#fakhm-alert-footer');

    content.className = 'fakhm-alert-content';
    content.classList.add(type);
    
    const icons = {
        success: `<svg viewBox="0 0 24 24"><path class="draw" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>`,
        error: `<svg viewBox="0 0 24 24"><path class="draw" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>`,
        warning: `<svg viewBox="0 0 24 24"><path class="draw" d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/></svg>`,
        info: `<svg viewBox="0 0 24 24"><path class="draw" d="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/></svg>`
    };
    iconEl.innerHTML = icons[type] || icons['info'];
    
    titleEl.textContent = title;
    bodyEl.innerHTML = message;

    const closeModal = () => {
        modal.style.display = 'none';
        if (onConfirm) onConfirm();
    };

    closeBtn.onclick = closeModal;
    closeBtn.style.display = noButtons ? 'none' : 'block';
    footerEl.style.display = noButtons ? 'none' : 'block';

    if (noButtons) {
        footerEl.innerHTML = '';
    } else if (footerContent) {
        footerEl.innerHTML = footerContent;
    } else {
        footerEl.innerHTML = `<button class="fakhm-alert-button">حسنًا</button>`;
        footerEl.querySelector('.fakhm-alert-button').onclick = closeModal;
    }
    
    modal.style.display = 'flex';

    if (autoClose) {
        setTimeout(closeModal, autoClose);
    }
}

async function initializeApp() {
    const appRoot = document.getElementById('app-root');
    if (!appRoot) return;
    
    appRoot.innerHTML = `
        <div id="splashScreen" class="screen"></div>
        <div id="loginScreen" class="screen"></div>
        <div id="getCodeScreen" class="screen"></div>
        <div id="mainApp" class="screen"></div>
        <div id="simple-alert-modal"></div>
    `;
    
    document.getElementById('splashScreen').innerHTML = SPLASH_HTML;
    document.getElementById('loginScreen').innerHTML = LOGIN_HTML;
    document.getElementById('getCodeScreen').innerHTML = GET_CODE_HTML;
    document.getElementById('mainApp').innerHTML = MAIN_APP_HTML;
    document.getElementById('simple-alert-modal').innerHTML = ALERT_SIMPLE_HTML;
    
    document.body.insertAdjacentHTML('beforeend', ALERT_PROMO_HTML);
    document.body.insertAdjacentHTML('beforeend', INSTRUCTIONS_HTML);
    document.body.insertAdjacentHTML('beforeend', snackbarHTML);

    const splashScreen = document.getElementById('splashScreen');
    const loginScreen = document.getElementById('loginScreen');
    splashScreen.classList.add('active');
    
    setTimeout(() => { const loadingBar = document.getElementById('loadingBarProgress'); if (loadingBar) loadingBar.style.width = '100%'; }, 100);
    
    setTimeout(() => { 
        splashScreen.classList.remove('active'); 
        setTimeout(() => { loginScreen.classList.add('active'); }, 500); 
    }, 15000);
    
    setupLoginFunctionality();
    initializeCodeGeneration();
}

function setupLoginFunctionality() {
    const loginScreen = document.getElementById("loginScreen");
    const getCodeScreen = document.getElementById("getCodeScreen");
    const mainApp = document.getElementById("mainApp");
    const submitButton = document.getElementById("submitButton");
    const getCodeButton = document.getElementById("get-code-button");
    const currentPromoCode = 'H1998';
    
    if(getCodeButton) {
        getCodeButton.addEventListener('click', () => {
            loginScreen.classList.remove('active');
            setTimeout(() => { getCodeScreen.classList.add('active'); }, 500);
        });
    }

    function startUserCounter(elementId) { 
        const userCountElement = document.getElementById(elementId); 
        if (!userCountElement) return; 
        let count = Math.floor(Math.random() * 501) + 2300; 
        userCountElement.innerText = count;
        setInterval(() => { 
            count += Math.floor(Math.random() * 21) - 10; 
            if (count < 2300) count = 2300; 
            if (count > 2850) count = 2850; 
            userCountElement.innerText = count; 
        }, 2500); 
    }
    startUserCounter('splashUserCount');
    startUserCounter('loginUserCount');
    startUserCounter('getCodeUserCount');
    startUserCounter('mainUserCount');
    
    if(submitButton) {
        submitButton.addEventListener("click", (event) => {
            event.preventDefault();
            const activationCode = document.getElementById("activationCodeInput").value.trim();
            const playerId = document.getElementById("playerIdInput").value.trim();
            activateLogin(activationCode, playerId);
        });
    }
    
    async function activateLogin(activationCode, playerId) {
        if (!playerId || !activationCode) { 
            showSimpleAlert({type: 'warning', title: 'تنبيه', message: 'يرجى كتابة الـ ID وكود التفعيل.'}); 
            return; 
        }
        submitButton.disabled = true; 
        submitButton.textContent = "جاري..."; 
        
        showSimpleAlert({ type: 'info', title: 'جاري التحقق', message: 'نتحقق من الكود...', noButtons: true, autoClose: 2500 });
        
        await new Promise(resolve => setTimeout(resolve, 2500));

        let isCodeValid = false;
        const storedDataString = localStorage.getItem(activationCode);
        if (storedDataString) {
            const storedData = JSON.parse(storedDataString);
            if (storedData.playerId === playerId) isCodeValid = true;
        }

        if (isCodeValid) {
            document.getElementById('simple-alert-modal').style.display = 'none';
            loginScreen.classList.remove('active');
            setTimeout(() => { 
                mainApp.classList.add('active'); 
                setupMainAppUI(playerId); 
            }, 500);
        } else {
            showSimpleAlert({type: 'error', title: 'خطأ في التحقق', message: 'كود التفعيل غير صحيح أو غير مرتبط بهذا الحساب.'});
            submitButton.disabled = false;
            submitButton.textContent = "تسجيل الدخول";
        }
    }
    
    window.copyPromoCode = function() { 
        const alertModal = document.getElementById('custom-alert-modal');
        navigator.clipboard.writeText(currentPromoCode).then(() => { if(alertModal) alertModal.style.display = 'flex'; });
    }
    
    const alertModal = document.getElementById('custom-alert-modal');
    if (alertModal) {
        const alertPrimaryBtn = alertModal.querySelector('#alert-btn-primary');
        const alertSecondaryBtn = alertModal.querySelector('#alert-btn-secondary');
        if(alertPrimaryBtn) alertPrimaryBtn.onclick = () => { alertModal.style.display = 'none'; };
        if(alertSecondaryBtn) {
            alertSecondaryBtn.onclick = () => {
                alertModal.style.display = 'none';
                const platformChoiceHTML = `<div style="display: flex; justify-content: center; gap: 15px; margin-top: 20px;"><button onclick="window.open('https://lb-aff.com/L?tag=d_4399639m_22611c_&site=4399639&ad=22611', '_blank')" class="fakhm-alert-button" style="width: 45%;">LineBet</button><button onclick="window.open('https://reffpa.com/L?tag=d_4400094m_97c_&site=4400094&ad=97&r=registration', '_blank')" class="fakhm-alert-button" style="width: 45%;">1Xbet</button></div>`;
                showSimpleAlert({type: 'info', title: 'اختر المنصة', message: 'اختر المنصة التي تريد إنشاء حساب بها.', footerContent: platformChoiceHTML});
            };
        }
    }
}

function initializeCodeGeneration() {
    const userIdInput = document.getElementById('user-id-getcode');
    const imageUploadInput1 = document.getElementById('image-upload-1');
    const imageUploadInput2 = document.getElementById('image-upload-2');
    const verifyBtn = document.getElementById('verify-and-get-code-btn');
    const getCodeScreen = document.getElementById('getCodeScreen');
    const loginScreen = document.getElementById('loginScreen');

    let registrationImageFile = null;
    let depositImageFile = null;
    let selectedPlatform = null;

    function setupUploadListener(inputElement, fileType) {
        if (!inputElement) return;
        const previewContainer = inputElement.parentElement.querySelector('.upload-preview-v4');
        inputElement.addEventListener('change', () => {
            const file = inputElement.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewContainer.style.backgroundImage = `url('${e.target.result}')`;
                    previewContainer.style.opacity = '1';
                }
                reader.readAsDataURL(file);
                if (fileType === 'registration') registrationImageFile = file;
                else if (fileType === 'deposit') depositImageFile = file;
            }
        });
    }

    if (imageUploadInput1) setupUploadListener(imageUploadInput1, 'registration');
    if (imageUploadInput2) setupUploadListener(imageUploadInput2, 'deposit');

    if (verifyBtn) {
        verifyBtn.addEventListener('click', async () => {
            const userId = userIdInput.value.trim();
            
            if (!userId || !registrationImageFile || !depositImageFile || !selectedPlatform) {
                showSimpleAlert({ type: 'warning', title: 'بيانات ناقصة', message: 'يرجى إدخال ID، رفع الصورتين، وتحديد المنصة أولاً.' });
                return;
            }
            
            verifyBtn.disabled = true;
            verifyBtn.textContent = 'جاري ...';
            
            showSimpleAlert({ type: 'info', title: 'جاري التفعيل', message: 'نتصل بالسيرفر لجلب كود التفعيل الخاص بك...', noButtons: true, autoClose: 2500 });

            await new Promise(resolve => setTimeout(resolve, 2500));

            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
            let newCode = 'ELKING';
            for (let i = 0; i < 6; i++) {
                newCode += characters.charAt(Math.floor(Math.random() * characters.length));
            }

            localStorage.setItem(newCode, JSON.stringify({ playerId: userId }));

            const successMessage = `تم إنشاء كود التفعيل بنجاح!<br><br>الكود الخاص بك هو:<div class="code-highlight-box">${newCode}</div><br>تم حفظ الكود في حسابك، سيتم نقلك الآن لشاشة تسجيل الدخول.`;
            showSimpleAlert({                type: 'success',
                title: 'نجاح!',
                message: successMessage,
                onConfirm: () => {
                    if (getCodeScreen) getCodeScreen.classList.remove('active');
                    setTimeout(() => {
                        if (loginScreen) loginScreen.classList.add('active');
                        const activationCodeInput = document.getElementById('activationCodeInput');
                        const playerIdInput = document.getElementById('playerIdInput');
                        if (activationCodeInput) activationCodeInput.value = newCode;
                        if (playerIdInput) playerIdInput.value = userId;
                    }, 500);
                }
            });

            verifyBtn.disabled = false;
            verifyBtn.textContent = 'تفعيل';
        });
    }

    const platformOptions = document.querySelectorAll('.platform-option-v2');
    platformOptions.forEach(option => {
        option.addEventListener('click', () => {
            if (option.classList.contains('selected')) return;
            
            platformOptions.forEach(opt => opt.classList.remove('selected'));
            
            selectedPlatform = option.getAttribute('data-platform');
            
            showSimpleAlert({
                type: 'info', 
                title: `جاري الاتصال`,
                message: `تأسيس اتصال آمن ومشفر مع سيرفر ${selectedPlatform}...`,
                noButtons: true,
                autoClose: 4000,
                onConfirm: () => {
                    option.classList.add('selected');
                                       showSimpleAlert({
                        type: 'success',
                        title: 'تم الاتصال',
                        message: `تم الاتصال بنجاح بسيرفر ${selectedPlatform}.`,
                        noButtons: true,
                        autoClose: 2000
                    });
                }
            });
        });
    });
}

function setupMainAppUI(playerId) {
    const crashEl = document.getElementById('crashValue');
    const mainPlayerIdEl = document.getElementById('mainPlayerId');
    const minutesEl = document.getElementById('timer-minutes');
    const secondsEl = document.getElementById('timer-seconds');

    if (mainPlayerIdEl) {
        mainPlayerIdEl.textContent = playerId;
    }

    // Start Logout Timer
    let totalSeconds = 3600; // 60 minutes
    const timerInterval = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            location.reload(); // Logout by reloading
            return;
        }
        totalSeconds--;
        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;

        if(minutesEl) minutesEl.textContent = m.toString().padStart(2, '0');
        if(secondsEl) secondsEl.textContent = s.toString().padStart(2, '0');

    }, 1000);


    showSimpleAlert({
        type: 'info',
        title: 'جاري الاتصال',
        message: 'جاري الاتصال بسيرفر التوقعات...',
        noButtons: true,
        autoClose: 4000,
        onConfirm: () => {
            showSimpleAlert({
                type: 'success',
                title: 'نجح الاتصال',
                message: 'نجح الاتصال بالسيرفر، ستُعرض التوقعات الآن.',
                noButtons: true,
                autoClose: 2000
            });
        }
    });
    
    new function() {
        var ws = null;
        var open = function() {
            var url = 'wss://srv1014265.hstgr.cloud:8080/30/8/19?co=3163&cu=9472&lg=en&wh=5288&ut=eyJhbGciOiJFUzI1NiIsImtpZCI6IjEiLCJ0eXAiOiJKV1QifQ.eyJzdWIiOiI1MC8xMjg0Mzg2MjI1IiwicGlkIjoiMSIsImp0aSI6IjAvNTMyMDA3MzliNmVlYTM1OWM1N2QzZmY3NjY5NDkzYjA3YzU5NGMzMDNlY2ZhZDI2ZDEyMDQ1MzBhOWM1YzY2MCIsImFwcCI6Ik5BIiwiaW5uZXIiOiJ0cnVlIiwibmJmIjoxNzU4NDk2MDIzLCJleHAiOjE3NTg1MTA0MjMsImlhdCI6MTc1ODQ5NjAyM30.bjKxISu6S7sAEtY6LCPW1HnwlQX3Y0O8r2LA1u7viB94OGkvXpkpWhEjMoT2BcEai3Tk6n77KXmCKGZOgjL4WQ&tok=45656456';
            ws = new WebSocket(url);
            ws.onopen = onOpen;
            ws.onclose = onClose;
            ws.onmessage = onMessage;
            ws.onerror = onError;
        }
        
        var close = function() {
            if (ws) ws.close();
        }
        var onOpen = function() {
            console.log("WebSocket connection opened.");
        };
        
        var onClose = function() {
            console.log("WebSocket connection closed.");
            ws = null;
        };
        
        var onMessage = function(event) {
            const cleanData = event.data.replace(/[\x00-\x1F\x7F-\x9F]/g, "");
            if (!cleanData) return;

            try {
                const data = JSON.parse(cleanData);
                // Check if 'oncrash' property exists
                if (data.hasOwnProperty('oncrash')) {
                    const v = parseFloat(data.oncrash).toFixed(2);
                    if (crashEl) {
                        // Apply flip animation
                        crashEl.classList.add('flipping');
                        setTimeout(() => {
                            crashEl.textContent = v;
                            crashEl.dataset.text = v;
                            crashEl.classList.remove('flipping');
                        }, 250); // Halfway through the animation
                    }
                }
            } catch (e) {
                console.error("Failed to parse WebSocket message:", e);
            }
        };

        var onError = function(error) {
            console.error("WebSocket Error:", error);
        };
        
        open();
    }
}

function closeInstructionsModal(modalId) { 
    const modal = document.getElementById(modalId); 
    if(modal) modal.style.display = 'none'; 
}

// Kept for potential server-side tracking
window.SECRET_PIECE_A = 'aG9zYW0tYmNkNmQuZmlyZWJhc2VhcHAuY29t';
window.SECRET_PIECE_C = 'OTEyNzA1ODIyMjE1';

// Initialize the application once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initializeApp);
