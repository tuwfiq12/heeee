// script.js - التحكم في التسلسل لوردة واحدة عملاقة

document.addEventListener('DOMContentLoaded', function() {

    const container = document.getElementById('garden-container');
    const delay = 0; // لا يوجد تأخير للوردة الواحدة

    if (!container) return; 

    // إنشاء الوردة الواحدة
    const rose = document.createElement('div');
    rose.className = 'rose';
    
    // إضافة الورقة إلى الهيكل
    rose.innerHTML = `
        <div class="stem" style="
            animation: growStem 3s cubic-bezier(0.4, 0.0, 0.2, 1) ${delay}s forwards;
        "></div>
        
        <div id="rose-leaf" class="leaf" style="
            animation: leafGrowth 1s ease-out 2.5s forwards;
            transform-origin: 100% 50%; /* تنمو من الساق للخارج */
        "></div>

        <div class="bud-container" style="
            animation: budGrowth 2s ease-out 3.5s forwards;
        ">
            <div class="bud"></div>
        </div>
    `;
    
    container.appendChild(rose);
    
    // إضافة Keyframes لنمو الساق
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes growStem {
            0% { transform: scaleY(0); }
            100% { transform: scaleY(1); }
        }
        @keyframes budGrowth {
            0% { transform: scale(0); opacity: 0; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
});