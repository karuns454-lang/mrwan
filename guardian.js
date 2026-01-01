window.SECRET_PIECE_A = 'aG9zYW0tYmNkNmQuZmlyZWJhc2VhcHAuY29t';
window.SECRET_PIECE_C = 'OTEyNzA1ODIyMjE1';

// =====================================================================
// ==  guardian.js - نسخة معدلة تتصل بقاعدة البيانات (Online Mode)
// =====================================================================

// --- الإعدادات ---
const DEVTOOLS_PUNISHMENT_ENABLED = true;
const RIGHT_CLICK_PUNISHMENT_ENABLED = false;
const KEYBOARD_SHORTCUT_PUNISHMENT_ENABLED = true;

function isIphone() {
    return /iPhone/.test(navigator.userAgent);
}

let violationReported = false;
let guardianPlayerId = null; // سيتم تخزين ID اللاعب هنا

/**
 * الدالة الرئيسية لتهيئة الحارس
 * @param {string} playerId - معرف اللاعب الذي قام بتسجيل الدخول
 */
function initializeGuardian(playerId) {
    if (window.guardianInitialized) return;
    window.guardianInitialized = true;

    guardianPlayerId = playerId; // تخزين ID اللاعب لاستخدامه عند الحظر
    violationReported = false;
    console.log(`🛡️ Guardian Initialized (Online Mode). Monitoring player: ${guardianPlayerId}`);

    detectDevTools();
    protectRightClick();
    protectKeyboardShortcuts();
}

/**
 * دالة لتنفيذ العقاب المحلي والإبلاغ لقاعدة البيانات
 * @param {string} violationType - نوع المخالفة
 */
async function reportAndBan(violationType) {
    if (violationReported) return;
    violationReported = true;

    console.error(`🚨 SECURITY VIOLATION DETECTED: ${violationType}`);
    
    // تحديث حالة الزائر في قاعدة البيانات بأنه تم القبض عليه
    if (window.updateVisitorStatus) {
        window.updateVisitorStatus({ status: "BANNED", violation: violationType });
    }

    // الإبلاغ عن الحظر في قسم المستخدمين المحظورين
    // و إرسال أمر التجميد
    if (guardianPlayerId && typeof db !== 'undefined') {
        try {
            // تسجيل الحظر في السجل الدائم
            const banRef = db.ref('banned_users/' + guardianPlayerId);
            await banRef.set({
                reason: violationType,
                banned_at: firebase.database.ServerValue.TIMESTAMP
            });
            console.log(`Player ${guardianPlayerId} has been reported and banned in the database.`);

            // إرسال أمر التجميد للجلسة الحالية
            const sessionId = sessionStorage.getItem('session_id');
            if (sessionId) {
                const commandRef = db.ref('commands/' + sessionId);
                await commandRef.set({ action: 'freeze' });
                console.log(`Freeze command sent to session ${sessionId}.`);
            }
        } catch (error) {
            console.error("Failed to report/command ban to Firebase:", error);
        }
    }

    // انتظر نصف ثانية لضمان وصول التقرير إلى Firebase قبل تدمير الصفحة
    setTimeout(() => {
        immediatePunishment();
    }, 500);
}

/**
 * الإجراءات الفورية التي يتم تنفيذها في المتصفح لمعاقبة المستخدم
 */
function immediatePunishment() {
    document.body.innerHTML = `<div style="height: 100vh; display: flex; justify-content: center; align-items: center; color: #ff4d4d; text-align: center; font-size: 22px; background-color: black; font-weight: bold;">تم اكتشاف نشاط غير مصرح به. تم حظر وصولك.</div>`;
    
    setTimeout(() => {
        while (true) {} // محاولة تجميد المتصفح
    }, 1000);
}

// --- وحدات الكشف ---

function detectDevTools() {
    const threshold = 170;
    const devToolsDetector = () => {
        const startTime = new Date();
        debugger;
        const endTime = new Date();

        if (endTime - startTime > 500) { 
            if (DEVTOOLS_PUNISHMENT_ENABLED) reportAndBan('devtools-debugger-timing');
        }
        
        if (!isIphone()) {
            if (window.outerWidth - window.innerWidth > threshold || window.outerHeight - window.innerHeight > threshold) {
                 if (DEVTOOLS_PUNISHMENT_ENABLED) reportAndBan('devtools-resize-detection');
            }
        }
    };
    setInterval(devToolsDetector, 750);
}

function protectRightClick() {
    window.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        if (RIGHT_CLICK_PUNISHMENT_ENABLED) reportAndBan('right-click');
    }, false);
}

function protectKeyboardShortcuts() {
    window.addEventListener('keydown', function (e) {
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            if (KEYBOARD_SHORTCUT_PUNISHMENT_ENABLED) reportAndBan('F12-shortcut');
        }
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.keyCode === 73)) {
            e.preventDefault();
            if (KEYBOARD_SHORTCUT_PUNISHMENT_ENABLED) reportAndBan('Ctrl+Shift+I-shortcut');
        }
        if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j' || e.keyCode === 74)) {
            e.preventDefault();
            if (KEYBOARD_SHORTCUT_PUNISHMENT_ENABLED) reportAndBan('Ctrl+Shift+J-shortcut');
        }
        if (e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.keyCode === 85)) {
            e.preventDefault();
            if (KEYBOARD_SHORTCUT_PUNISHMENT_ENABLED) reportAndBan('Ctrl+U-shortcut');
        }
        if (e.ctrlKey && (e.key === 'S' || e.key === 's' || e.keyCode === 83)) {
            e.preventDefault();
            if (KEYBOARD_SHORTCUT_PUNISHMENT_ENABLED) reportAndBan('Ctrl+S-shortcut');
        }
    });
}
