// Phoenix Infraub - Main JS - Fixed for Real-Time CRM & Quote Sync
// Global helper for authenticated APIs (used by dashboards)
window.API_HEADERS = function(extra){
    const token = localStorage.getItem('token') || '';
    const base = { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token };
    return extra ? Object.assign(base, extra) : base;
};

// --- Utility ---
function $(sel){ return document.querySelector(sel); }
function $$(sel){ return document.querySelectorAll(sel); }

// --- Mobile Menu ---
(function(){
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if(btn && menu){
        btn.addEventListener('click', ()=>{
            const isHidden = menu.classList.contains('hidden');
            menu.classList.toggle('hidden', !isHidden);
            btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
            btn.innerHTML = isHidden ? '<i class="fas fa-times text-2xl"></i>' : '<i class="fas fa-bars text-2xl"></i>';
        });
        // close on link click
        menu.querySelectorAll('a').forEach(a=>{
            a.addEventListener('click', ()=>{ menu.classList.add('hidden'); btn.innerHTML='<i class="fas fa-bars text-2xl"></i>'; });
        });
    }
})();

// --- FAQ Accordion ---
$$('.faq-item').forEach(item=>{
    item.addEventListener('click', ()=>{
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('i.fa-plus, i.fa-minus');
        const isHidden = content.classList.contains('hidden');
        // close all
        $$('.faq-item .faq-content').forEach(c=> c.classList.add('hidden'));
        $$('.faq-item i').forEach(ic=>{ ic.classList.remove('fa-minus'); ic.classList.add('fa-plus'); });
        if(isHidden){
            content.classList.remove('hidden');
            if(icon){ icon.classList.remove('fa-plus'); icon.classList.add('fa-minus'); }
        }
    });
});

// --- AI Chat Widget ---
(function(){
    const toggle = document.getElementById('chat-toggle');
    const win = document.getElementById('chat-window');
    const closeBtn = document.getElementById('close-chat');
    const input = document.getElementById('chat-input');
    const send = document.getElementById('send-msg');
    const body = document.getElementById('chat-body');

    function openChat(){ if(win){ win.classList.remove('hidden'); } }
    function closeChat(){ if(win){ win.classList.add('hidden'); } }

    if(toggle) toggle.addEventListener('click', openChat);
    if(closeBtn) closeBtn.addEventListener('click', closeChat);

    function addMessage(text, isUser=false){
        if(!body) return;
        const wrapper = document.createElement('div');
        wrapper.className = isUser ? 'flex justify-end' : 'flex items-start max-w-[85%]';
        wrapper.innerHTML = isUser ? 
            `<div class="bg-primary text-white text-sm p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">${escapeHtml(text)}</div>` :
            `<div class="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-full flex-shrink-0 flex items-center justify-center mr-2"><i class="fas fa-robot text-white text-xs"></i></div><div class="bg-white border border-gray-200 text-gray-700 text-sm p-3 rounded-2xl rounded-tl-none shadow-sm leading-relaxed">${escapeHtml(text)}</div>`;
        body.appendChild(wrapper);
        body.scrollTop = body.scrollHeight;
        // auto response
        if(isUser){
            setTimeout(()=>{ 
                const replies = {
                    'services': 'We offer 360° business solutions: Recruitment & Manpower, Payroll & Compliance, Govt Digital Services, eCommerce, Digital Marketing, Web & Creative Media. Which one interests you?',
                    'contact': 'You can reach us at info@phoenixinfse.com or +91 9328327366. Our websites: phoenixinfse.com / phoenixinfse.in. Or use the contact form to request a quote!',
                    'company': 'Phoenix Infraub Services, Est Feb 2025, Tagline: Complete Business Solutions Under One Roof. Group Brands: Phoenix Infraub, Phoenix HR Services, Vikata House. PAN India coverage.'
                };
                let t=text.toLowerCase();
                let rep = 'Thanks for your message! Our team will get back to you shortly. For urgent queries, please call +91 9328327366 or request a quote via contact form.';
                if(t.includes('service')) rep = replies.services;
                else if(t.includes('contact') || t.includes('phone') || t.includes('email')) rep = replies.contact;
                else if(t.includes('company') || t.includes('about')) rep = replies.company;
                addMessage(rep, false);
            }, 800);
        }
    }

    function escapeHtml(s){ return String(s).replace(/[&<>"']/g, m=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); }

    function sendMessage(){
        if(!input) return;
        const val=input.value.trim();
        if(!val) return;
        addMessage(val, true);
        input.value='';
        // Also push as lead to CRM for real-time admin view
        fetch('/api/leads', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ source:'AI Chat', serviceName:'Chat Inquiry', name:'Website Visitor', message: val }) }).catch(()=>{});
    }

    if(send) send.addEventListener('click', sendMessage);
    if(input) input.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); sendMessage(); } });

    // Quick option buttons
    document.querySelectorAll('.chat-option').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const txt=btn.textContent.trim();
            addMessage(txt, true);
        });
    });
})();

// --- Auth Modal ---
let currentAuthRole = 'candidate';
window.openAuthModal = function(){
    const modal=document.getElementById('auth-modal');
    const content=document.getElementById('auth-modal-content');
    if(!modal) return;
    modal.style.display='flex';
    setTimeout(()=>{ modal.classList.remove('opacity-0','pointer-events-none'); content.classList.remove('scale-95'); },10);
    document.body.style.overflow='hidden';
};
window.closeAuthModal = function(){
    const modal=document.getElementById('auth-modal');
    const content=document.getElementById('auth-modal-content');
    if(!modal) return;
    modal.classList.add('opacity-0','pointer-events-none');
    content.classList.add('scale-95');
    setTimeout(()=>{ modal.style.display='none'; document.body.style.overflow='auto'; },300);
};
window.switchRole = function(role){
    currentAuthRole=role;
    const candTab=document.getElementById('tab-candidate');
    const empTab=document.getElementById('tab-employer');
    const candFields=document.getElementById('fields-candidate');
    const empFields=document.getElementById('fields-employer');
    if(role==='candidate'){
        candTab.classList.add('border-secondary','text-secondary'); candTab.classList.remove('border-transparent','text-gray-500');
        empTab.classList.remove('border-secondary','text-secondary'); empTab.classList.add('border-transparent','text-gray-500');
        candFields.classList.remove('hidden'); candFields.classList.add('block');
        empFields.classList.add('hidden'); empFields.classList.remove('block');
    }else{
        empTab.classList.add('border-secondary','text-secondary'); empTab.classList.remove('border-transparent','text-gray-500');
        candTab.classList.remove('border-secondary','text-secondary'); candTab.classList.add('border-transparent','text-gray-500');
        empFields.classList.remove('hidden'); empFields.classList.add('block');
        candFields.classList.add('hidden'); candFields.classList.remove('block');
    }
};
window.switchMode = function(mode){
    const regView=document.getElementById('view-register');
    const loginView=document.getElementById('view-login');
    const forgotView=document.getElementById('view-forgot');
    const btnReg=document.getElementById('btn-register-mode');
    const btnLogin=document.getElementById('btn-login-mode');
    
    // Hide all
    if(regView){ regView.classList.add('hidden'); regView.classList.remove('block'); }
    if(loginView){ loginView.classList.add('hidden'); loginView.classList.remove('block'); }
    if(forgotView){ forgotView.classList.add('hidden'); forgotView.classList.remove('block'); }

    if(mode==='login'){
        if(loginView){ loginView.classList.remove('hidden'); loginView.classList.add('block'); }
        if(btnLogin){ btnLogin.classList.add('text-primary','border-b-2','border-primary'); btnLogin.classList.remove('text-gray-400'); }
        if(btnReg){ btnReg.classList.remove('text-primary','border-b-2','border-primary'); btnReg.classList.add('text-gray-400'); }
    }else if(mode==='forgot'){
        if(forgotView){ forgotView.classList.remove('hidden'); forgotView.classList.add('block'); }
        if(btnLogin){ btnLogin.classList.add('text-primary','border-b-2','border-primary'); btnLogin.classList.remove('text-gray-400'); }
        if(btnReg){ btnReg.classList.remove('text-primary','border-b-2','border-primary'); btnReg.classList.add('text-gray-400'); }
    }else{ // register
        if(regView){ regView.classList.remove('hidden'); regView.classList.add('block'); }
        if(btnReg){ btnReg.classList.add('text-primary','border-b-2','border-primary'); btnReg.classList.remove('text-gray-400'); }
        if(btnLogin){ btnLogin.classList.remove('text-primary','border-b-2','border-primary'); btnLogin.classList.add('text-gray-400'); }
    }
};
window.updateFileName = function(input){
    const txt=document.getElementById('upload-text');
    const icon=document.getElementById('upload-icon');
    if(input.files && input.files[0]){
        if(txt) txt.textContent = 'Selected: '+input.files[0].name;
        if(icon) icon.innerHTML='<i class="fas fa-file-alt text-primary text-xl mb-1"></i>';
    }
};

// --- Registration ---
(function(){
    const form=document.getElementById('candidate-form');
    if(!form) return;
    form.addEventListener('submit', async (e)=>{
        e.preventDefault();
        const fd=new FormData(form);
        const email=fd.get('email');
        const password=fd.get('password');
        const btn=document.getElementById('btn-submit-register');
        const status=document.getElementById('register-status');
        if(btn){ btn.textContent='Registering...'; btn.disabled=true; }
        try{
            let url, body;
            if(currentAuthRole==='candidate'){
                url='/api/register/candidate';
                // Need to send as multipart for resume
                body=fd;
                // fetch with FormData, no Content-Type header
                const res=await fetch(url,{ method:'POST', body: body });
                const data=await res.json();
                if(!res.ok) throw new Error(data.message||'Registration failed');
                localStorage.setItem('token', data.token);
                localStorage.setItem('userName', data.name);
                localStorage.setItem('candidateResume', fd.get('resume') ? fd.get('resume').name : 'resume.pdf');
                if(status){ status.textContent='Registration Successful! Redirecting...'; status.classList.remove('hidden'); }
                setTimeout(()=>{ window.location.href='candidate-dashboard.html'; }, 1200);
            }else{
                url='/api/register/employer';
                const payload={
                    companyName: fd.get('companyName'),
                    industry: fd.get('industry'),
                    contactPerson: fd.get('contactPerson'),
                    email: email,
                    password: password
                };
                const res=await fetch(url,{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
                const data=await res.json();
                if(!res.ok) throw new Error(data.message||'Registration failed');
                localStorage.setItem('token', data.token);
                localStorage.setItem('userName', data.name);
                if(status){ status.textContent='Registration Successful! Redirecting...'; status.classList.remove('hidden'); }
                setTimeout(()=>{ window.location.href='employer-dashboard.html'; }, 1200);
            }
        }catch(err){
            alert(err.message||'Registration failed');
            if(btn){ btn.textContent='Register Account'; btn.disabled=false; }
        }
    });
})();

// --- Login ---
(function(){
    const form=document.getElementById('login-form');
    if(!form) return;
    form.addEventListener('submit', async (e)=>{
        e.preventDefault();
        const inputs=form.querySelectorAll('input');
        const email=inputs[0]?.value || document.getElementById('login-email')?.value;
        const password=inputs[1]?.value;
        const status=document.getElementById('login-status');
        const btn=form.querySelector('button[type="submit"]');
        if(btn){ btn.textContent='Signing In...'; btn.disabled=true; }
        try{
            const res=await fetch('/api/login',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) });
            const data=await res.json();
            if(!res.ok) throw new Error(data.message||'Login failed');
            localStorage.setItem('token', data.token);
            localStorage.setItem('userName', data.name);
            localStorage.setItem('userRole', data.role);
            if(data.role==='candidate') localStorage.setItem('candidateName', data.name);
            if(status){ status.classList.remove('hidden'); status.textContent='Login Successful! Redirecting...'; }
            setTimeout(()=>{
                if(data.role==='candidate') window.location.href='candidate-dashboard.html';
                else if(data.role==='employer') window.location.href='employer-dashboard.html';
                else if(data.role==='admin') window.location.href='admin.html';
                else window.location.href='index.html';
            }, 1000);
        }catch(err){
            alert(err.message||'Login failed');
            if(btn){ btn.textContent='Sign In'; btn.disabled=false; }
        }
    });
})();

// --- Contact Form - FIXED FOR REAL-TIME ADMIN SYNC ---
(function(){
    const form=document.getElementById('contact-form');
    if(!form) return;
    const statusEl=document.getElementById('form-status');
    form.addEventListener('submit', async (e)=>{
        e.preventDefault();
        const btn=form.querySelector('button[type="submit"]');
        const orig=btn ? btn.innerHTML : 'Send Message';
        if(btn){ btn.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i>Sending...'; btn.disabled=true; }

        const fd=new FormData(form);
        const payload={
            name: fd.get('name') || document.getElementById('name')?.value,
            phone: fd.get('phone') || document.getElementById('phone')?.value,
            email: fd.get('email') || document.getElementById('email')?.value,
            service: fd.get('service') || document.getElementById('service')?.value,
            message: fd.get('message') || document.getElementById('message')?.value,
            type: 'quote'
        };

        // Also prepare lead payload for CRM
        const leadPayload={
            source: 'Quote Form',
            serviceName: payload.service,
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            message: payload.message,
            budget: ''
        };

        try{
            // Send to BOTH endpoints for real-time sync (Contact + Lead)
            const [contactRes, leadRes] = await Promise.allSettled([
                fetch('/api/contact',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) }),
                fetch('/api/leads',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(leadPayload) })
            ]);

            // Check at least one succeeded
            const contactOk = contactRes.status==='fulfilled' && contactRes.value.ok;
            const leadOk = leadRes.status==='fulfilled' && leadRes.value.ok;
            if(!contactOk && !leadOk) throw new Error('Failed to send');

            if(statusEl){
                statusEl.textContent='Message sent successfully! Our team will contact you shortly.';
                statusEl.classList.remove('hidden');
                statusEl.classList.add('block');
                statusEl.classList.remove('text-red-600');
                statusEl.classList.add('text-green-600');
            }
            form.reset();
            if(btn){ btn.innerHTML='<i class="fas fa-check mr-2"></i>Sent!'; btn.classList.add('bg-green-600'); }
            setTimeout(()=>{ if(btn){ btn.innerHTML=orig; btn.disabled=false; btn.classList.remove('bg-green-600'); } if(statusEl){ statusEl.classList.add('hidden'); } }, 4000);

        }catch(err){
            console.error(err);
            if(statusEl){
                statusEl.textContent='Failed to send message. Please try again or call +91 9328327366';
                statusEl.classList.remove('hidden','text-green-600');
                statusEl.classList.add('text-red-600','block');
            }
            if(btn){ btn.innerHTML=orig; btn.disabled=false; }
        }
    });
})();

// --- Newsletter ---
(function(){
    const forms=document.querySelectorAll('footer form');
    forms.forEach(form=>{
        const input=form.querySelector('input[type="email"]');
        if(!input) return;
        // Avoid double handling if it's contact form
        if(form.id==='contact-form') return;
        form.addEventListener('submit', async (e)=>{
            e.preventDefault();
            const email=input.value.trim();
            if(!email) return;
            const btn=form.querySelector('button');
            const orig=btn ? btn.innerHTML : 'Subscribe';
            if(btn) btn.innerHTML='<i class="fas fa-spinner fa-spin"></i>';
            try{
                const res=await fetch('/api/newsletter',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email }) });
                if(!res.ok) throw new Error();
                if(btn) btn.innerHTML='<i class="fas fa-check"></i>';
                input.value='';
                setTimeout(()=>{ if(btn) btn.innerHTML=orig; },2000);
            }catch(err){ if(btn) btn.innerHTML=orig; alert('Subscription failed'); }
        });
    });
})();


// --- Forgot Password - REAL IMPLEMENTATION ---
(function(){
    const forgotForm=document.getElementById('forgot-form');
    if(forgotForm){
        forgotForm.addEventListener('submit', async (e)=>{
            e.preventDefault();
            const email=document.getElementById('forgot-email')?.value?.trim();
            const btn=document.getElementById('btn-forgot');
            const status=document.getElementById('forgot-status');
            if(!email) return;
            const orig=btn ? btn.textContent : 'Send Reset Link';
            if(btn){ btn.textContent='Sending...'; btn.disabled=true; }
            if(status){ status.classList.add('hidden'); }
            try{
                const res=await fetch('/api/forgot-password',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email }) });
                const data=await res.json();
                if(!res.ok) throw new Error(data.message||'Failed');
                if(status){
                    status.textContent = data.message || 'Reset link sent! Check email (and console for debug link)';
                    status.classList.remove('hidden','text-red-600');
                    status.classList.add('block','text-green-600');
                    if(data.debugToken){
                        status.textContent += ' | DEBUG TOKEN: '+data.debugToken.substring(0,20)+'... (see console)';
                        console.log('RESET TOKEN:', data.debugToken);
                        console.log('RESET URL:', data.resetUrl);
                        // Auto-fill token field for easy testing
                        const tokenInput=document.getElementById('reset-token');
                        if(tokenInput) tokenInput.value=data.debugToken;
                    }
                }
                if(btn) btn.textContent='Email Sent! ✓';
            }catch(err){
                if(status){
                    status.textContent=err.message||'Failed to send reset email';
                    status.classList.remove('hidden','text-green-600');
                    status.classList.add('block','text-red-600');
                }
            }finally{
                setTimeout(()=>{ if(btn){ btn.textContent=orig; btn.disabled=false; } }, 3000);
            }
        });
    }

    const resetForm=document.getElementById('reset-form');
    if(resetForm){
        resetForm.addEventListener('submit', async (e)=>{
            e.preventDefault();
            const token=document.getElementById('reset-token')?.value?.trim();
            const newPass=document.getElementById('reset-new-password')?.value?.trim();
            const status=document.getElementById('reset-status');
            const btn=document.getElementById('btn-reset');
            if(!token || !newPass){
                if(status){ status.textContent='Token and new password required'; status.classList.remove('hidden','text-green-600'); status.classList.add('text-red-600','block'); }
                return;
            }
            const orig=btn ? btn.textContent : 'Reset Password';
            if(btn){ btn.textContent='Resetting...'; btn.disabled=true; }
            try{
                const res=await fetch('/api/reset-password',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ token, newPassword: newPass }) });
                const data=await res.json();
                if(!res.ok) throw new Error(data.message||'Reset failed');
                if(status){
                    status.textContent=data.message || 'Password reset successful! Please login.';
                    status.classList.remove('hidden','text-red-600');
                    status.classList.add('text-green-600','block');
                }
                setTimeout(()=> switchMode('login'), 1500);
            }catch(err){
                if(status){ status.textContent=err.message||'Reset failed – token may have expired'; status.classList.remove('hidden','text-green-600'); status.classList.add('text-red-600','block'); }
            }finally{
                if(btn){ setTimeout(()=>{ btn.textContent=orig; btn.disabled=false; }, 2000); }
            }
        });
    }
})();

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
        const id=a.getAttribute('href');
        if(id.length>1){
            const target=document.querySelector(id);
            if(target){
                e.preventDefault();
                target.scrollIntoView({ behavior:'smooth' });
            }
        }
    });
});
