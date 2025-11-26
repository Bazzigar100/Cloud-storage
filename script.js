// Simple client-side demo logic. This is a static, local demo using localStorage.
// NOT secure — for demo purposes only. Replace with real backend/auth for production.

const qs = sel => document.querySelector(sel);

// Elements
const suName = qs('#suName');
const suEmail = qs('#suEmail');
const suPwd = qs('#suPwd');
const btnSignUp = qs('#btnSignUp');

const liEmail = qs('#liEmail');
const liPwd = qs('#liPwd');
const btnLogin = qs('#btnLogin');

const dashboard = qs('#dashboard');
const auth = qs('#auth');
const welcome = qs('#welcome');
const filesList = qs('#filesList');
const storageInfo = qs('#storageInfo');
const fileInput = qs('#fileInput');
const btnLogout = qs('#btnLogout');
const btnBuyPremium = qs('#btnBuyPremium');
const unlockCode = qs('#unlockCode');
const btnEnterCode = qs('#btnEnterCode');

const USERS_KEY = 'cb_users_v1';
const SESS_KEY = 'cb_session_v1';

function loadUsers(){
	return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}
function saveUsers(u){
	localStorage.setItem(USERS_KEY, JSON.stringify(u));
}

function setSession(email){
	localStorage.setItem(SESS_KEY, email);
}
function clearSession(){
	localStorage.removeItem(SESS_KEY);
}
function getSession(){
	return localStorage.getItem(SESS_KEY);
}

function findUser(email){
	return loadUsers().find(u => u.email === email);
}

btnSignUp.addEventListener('click', ()=>{
	const name = suName.value.trim();
	const email = suEmail.value.trim().toLowerCase();
	const pwd = suPwd.value;
	if(!name || !email || !pwd){ alert('Fill all sign-up fields'); return; }
	const users = loadUsers();
	if(users.some(u=>u.email===email)){ alert('Email already exists'); return; }
	users.push({name, email, pwd, premium:false, files:[], usedBytes:0});
	saveUsers(users);
	alert('Account created — you can login now');
	suName.value = suEmail.value = suPwd.value = '';
});

btnLogin.addEventListener('click', ()=>{
	const email = liEmail.value.trim().toLowerCase();
	const pwd = liPwd.value;
	const user = findUser(email);
	if(!user || user.pwd !== pwd){ alert('Invalid credentials'); return; }
	setSession(email);
	liEmail.value = liPwd.value = '';
	updateUI();
});

btnLogout.addEventListener('click', ()=>{
	clearSession();
	updateUI();
});

fileInput.addEventListener('change', (e)=>{
	const files = Array.from(e.target.files);
	const email = getSession();
	if(!email){ alert('Login first'); fileInput.value = ''; return; }
	const users = loadUsers();
	const user = users.find(u=>u.email===email);
	files.forEach(f=>{
		// For demo, we store small files metadata. Don't store big files in localStorage.
		const meta = {name:f.name, size:f.size, type:f.type, time:Date.now()};
		user.files.push(meta);
		user.usedBytes = (user.usedBytes || 0) + f.size;
	});
	saveUsers(users);
	fileInput.value = '';
	updateUI();
});

btnBuyPremium.addEventListener('click', ()=>{
	const email = getSession();
	if(!email){ alert('Login first'); return; }
	const users = loadUsers();
	const user = users.find(u=>u.email===email);
	// Simulate purchase success
	user.premium = true;
	saveUsers(users);
	alert('Premium activated — thank you!');
	updateUI();
});

btnEnterCode.addEventListener('click', ()=>{
	const code = (unlockCode.value||'').trim();
	const email = getSession();
	if(!email){ alert('Login first'); return; }
	const users = loadUsers();
	const user = users.find(u=>u.email===email);
	if(code === '100'){
		user.premium = true;
		saveUsers(users);
		alert('Code accepted — premium features unlocked');
		unlockCode.value='';
		updateUI();
	} else {
		alert('Invalid code — try 100');
	}
});

function humanBytes(b){
	if(b===0) return '0 B';
	const units = ['B','KB','MB','GB','TB','PB'];
	const i = Math.floor(Math.log(b)/Math.log(1024));
	return (b/Math.pow(1024,i)).toFixed(2)+' '+units[i];
}

function updateUI(){
	const email = getSession();
	if(!email){
		auth.classList.remove('hidden');
		dashboard.classList.add('hidden');
		qs('#userArea').innerHTML = '';
		return;
	}
	auth.classList.add('hidden');
	dashboard.classList.remove('hidden');
	const user = findUser(email);
	const usedTB = (user.usedBytes || 0) / (1024**4); // bytes -> TB (approx)
	const usedDisplay = usedTB.toFixed(4);
	storageInfo.textContent = `Used: ${usedDisplay} / 100 TB`;

	// Welcome + premium badge
	welcome.innerHTML = `<strong>${user.name}</strong> <span class="email">(${user.email})</span>` + (user.premium? ' <span class="badge">PREMIUM</span>':'');

	// Files list
	filesList.innerHTML = '';
	if((user.files||[]).length===0){
		filesList.textContent = 'No files uploaded yet.';
	} else {
		const ul = document.createElement('ul');
		user.files.forEach(f=>{
			const li = document.createElement('li');
			li.textContent = `${f.name} — ${humanBytes(f.size || 0)} — ${new Date(f.time).toLocaleString()}`;
			ul.appendChild(li);
		});
		filesList.appendChild(ul);
	}

	// Unlock premium demo items if premium
	if(user.premium){
		btnBuyPremium.disabled = true;
		btnBuyPremium.textContent = 'Premium active';
	} else {
		btnBuyPremium.disabled = false;
		btnBuyPremium.textContent = 'Buy Premium — $399';
	}
}

// Initialize
if(!localStorage.getItem(USERS_KEY)){
	// Create a sample admin account
	saveUsers([{name:'Demo User', email:'demo@example.com', pwd:'demo', premium:false, files:[], usedBytes:0}]);
}
updateUI();
