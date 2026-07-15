const translations = {
    vi: {
        pageTitle: 'Quản lý thông tin người nước ngoài tại Nhật',
        eyebrow: 'Hệ thống hỗ trợ quản lý hồ sơ',
        subtitle: 'Theo dõi thông tin cá nhân, giấy tờ và các việc cần làm một cách tiện lợi.',
        summaryTitle: 'Tóm tắt hồ sơ',
        summaryEmpty: 'Chưa có thông tin nào được lưu.',
        profileTitle: 'Thông tin cá nhân',
        labels: {
            name: 'Họ và tên',
            nation: 'Quốc tịch',
            passport: 'Số hộ chiếu / passport',
            visa: 'Loại visa',
            phone: 'Điện thoại',
            email: 'Email',
            addr: 'Địa chỉ cư trú tại Nhật',
            emergency: 'Liên hệ khẩn cấp',
            note: 'Ghi chú'
        },
        placeholders: {
            name: 'Nguyễn Văn A',
            nation: 'Việt Nam',
            passport: 'VN123456',
            visa: 'Work visa / Student visa',
            phone: '+81 90 1234 5678',
            email: 'example@mail.com',
            addr: 'Tokyo, Japan',
            emergency: 'Tên + số điện thoại',
            note: 'Ghi chú về lịch trình, giấy tờ, hoặc các yêu cầu quan trọng...',
            todo: 'Ví dụ: Nộp giấy tờ tại văn phòng'
        },
        buttons: {
            save: 'Lưu hồ sơ',
            clear: 'Xóa thông tin',
            addTodo: 'Thêm',
            deleteTodo: 'X'
        },
        todoTitle: 'Việc cần làm',
        footerText: 'Thiết kế đơn giản để hỗ trợ quản lý hồ sơ người nước ngoài tại Nhật hiệu quả.',
        emptyTodo: 'Chưa có việc cần làm.',
        messages: {
            saved: 'Đã lưu hồ sơ thành công.',
            cleared: 'Đã xóa thông tin hồ sơ.',
            added: 'Đã thêm việc cần làm.' 
        },
        summary: {
            name: 'Họ tên',
            nation: 'Quốc tịch',
            phone: 'Điện thoại',
            tasks: 'Số việc cần làm',
            updated: 'Cập nhật gần nhất',
            unknown: 'Chưa cập nhật',
            never: 'Chưa lưu lần nào'
        }
    },
    en: {
        pageTitle: 'Management system for foreign residents in Japan',
        eyebrow: 'Profile management support system',
        subtitle: 'Track personal information, documents, and tasks in one convenient place.',
        summaryTitle: 'Profile summary',
        summaryEmpty: 'No information has been saved yet.',
        profileTitle: 'Personal information',
        labels: {
            name: 'Full name',
            nation: 'Nationality',
            passport: 'Passport number',
            visa: 'Visa type',
            phone: 'Phone',
            email: 'Email',
            addr: 'Residence address in Japan',
            emergency: 'Emergency contact',
            note: 'Notes'
        },
        placeholders: {
            name: 'John Smith',
            nation: 'Vietnam',
            passport: 'VN123456',
            visa: 'Work visa / Student visa',
            phone: '+81 90 1234 5678',
            email: 'example@mail.com',
            addr: 'Tokyo, Japan',
            emergency: 'Name + phone number',
            note: 'Notes about schedules, documents, or important requests...',
            todo: 'Example: Submit documents at the office'
        },
        buttons: {
            save: 'Save profile',
            clear: 'Clear information',
            addTodo: 'Add',
            deleteTodo: 'X'
        },
        todoTitle: 'To-do list',
        footerText: 'A simple design to help manage information of foreign residents in Japan effectively.',
        emptyTodo: 'No tasks yet.',
        messages: {
            saved: 'Profile saved successfully.',
            cleared: 'Profile information cleared.',
            added: 'Task added.'
        },
        summary: {
            name: 'Full name',
            nation: 'Nationality',
            phone: 'Phone',
            tasks: 'Number of tasks',
            updated: 'Last updated',
            unknown: 'Not updated yet',
            never: 'Never saved'
        }
    },
    ja: {
        pageTitle: '日本の外国人居住者情報管理',
        eyebrow: 'プロフィール管理支援システム',
        subtitle: '個人情報、書類、タスクを一か所で簡単に管理できます。',
        summaryTitle: 'プロフィール概要',
        summaryEmpty: 'まだ保存された情報はありません。',
        profileTitle: '個人情報',
        labels: {
            name: '氏名',
            nation: '国籍',
            passport: 'パスポート番号',
            visa: 'ビザの種類',
            phone: '電話番号',
            email: 'メール',
            addr: '日本での居住先',
            emergency: '緊急連絡先',
            note: 'メモ'
        },
        placeholders: {
            name: '山田 太郎',
            nation: 'ベトナム',
            passport: 'VN123456',
            visa: '就労ビザ / 学生ビザ',
            phone: '+81 90 1234 5678',
            email: 'example@mail.com',
            addr: '東京都、日本',
            emergency: '名前 + 電話番号',
            note: 'スケジュール、書類、重要な依頼事項などを記入...',
            todo: '例: 事務所で書類を提出する'
        },
        buttons: {
            save: 'プロフィールを保存',
            clear: '情報を削除',
            addTodo: '追加',
            deleteTodo: 'X'
        },
        todoTitle: 'やることリスト',
        footerText: '日本の外国人居住者の情報管理を効率的に支援するシンプルなデザインです。',
        emptyTodo: 'まだタスクはありません。',
        messages: {
            saved: 'プロフィールを保存しました。',
            cleared: 'プロフィール情報を削除しました。',
            added: 'タスクを追加しました。'
        },
        summary: {
            name: '氏名',
            nation: '国籍',
            phone: '電話番号',
            tasks: 'タスク数',
            updated: '最終更新',
            unknown: '未更新',
            never: 'まだ保存なし'
        }
    }
};

const profileFields = ['name', 'nation', 'passport', 'visa', 'phone', 'email', 'addr', 'emergency', 'note'];
let currentLang = localStorage.getItem('appLang') || 'vi';

function getText() {
    return translations[currentLang] || translations.vi;
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('appLang', lang);
    document.documentElement.lang = lang;
    document.title = getText().pageTitle;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.getElementById('eyebrow').textContent = getText().eyebrow;
    document.getElementById('pageTitle').textContent = getText().pageTitle;
    document.getElementById('subtitle').textContent = getText().subtitle;
    document.getElementById('summaryTitle').textContent = getText().summaryTitle;
    document.getElementById('profileTitle').textContent = getText().profileTitle;
    document.getElementById('todoTitle').textContent = getText().todoTitle;
    document.getElementById('footerText').textContent = getText().footerText;

    document.getElementById('labelName').textContent = getText().labels.name;
    document.getElementById('labelNation').textContent = getText().labels.nation;
    document.getElementById('labelPassport').textContent = getText().labels.passport;
    document.getElementById('labelVisa').textContent = getText().labels.visa;
    document.getElementById('labelPhone').textContent = getText().labels.phone;
    document.getElementById('labelEmail').textContent = getText().labels.email;
    document.getElementById('labelAddr').textContent = getText().labels.addr;
    document.getElementById('labelEmergency').textContent = getText().labels.emergency;
    document.getElementById('labelNote').textContent = getText().labels.note;

    document.getElementById('name').placeholder = getText().placeholders.name;
    document.getElementById('nation').placeholder = getText().placeholders.nation;
    document.getElementById('passport').placeholder = getText().placeholders.passport;
    document.getElementById('visa').placeholder = getText().placeholders.visa;
    document.getElementById('phone').placeholder = getText().placeholders.phone;
    document.getElementById('email').placeholder = getText().placeholders.email;
    document.getElementById('addr').placeholder = getText().placeholders.addr;
    document.getElementById('emergency').placeholder = getText().placeholders.emergency;
    document.getElementById('note').placeholder = getText().placeholders.note;
    document.getElementById('todoInput').placeholder = getText().placeholders.todo;

    document.getElementById('saveBtn').textContent = getText().buttons.save;
    document.getElementById('clearBtn').textContent = getText().buttons.clear;
    document.getElementById('addTodoBtn').textContent = getText().buttons.addTodo;

    renderSummary();
    renderTodos();
}

function showMessage(text) {
    document.getElementById('message').textContent = text;
}

function saveProfile() {
    profileFields.forEach((field) => {
        localStorage.setItem(field, document.getElementById(field).value.trim());
    });
    localStorage.setItem('updatedAt', new Date().toLocaleString(currentLang === 'ja' ? 'ja-JP' : currentLang === 'en' ? 'en-US' : 'vi-VN'));
    showMessage(getText().messages.saved);
    renderSummary();
}

function clearProfile() {
    profileFields.forEach((field) => {
        localStorage.removeItem(field);
        document.getElementById(field).value = '';
    });
    localStorage.removeItem('updatedAt');
    showMessage(getText().messages.cleared);
    renderSummary();
}

function loadProfile() {
    profileFields.forEach((field) => {
        document.getElementById(field).value = localStorage.getItem(field) || '';
    });
    renderSummary();
    renderTodos();
}

function getTodos() {
    return JSON.parse(localStorage.getItem('todos') || '[]');
}

function setTodos(todos) {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const value = document.getElementById('todoInput').value.trim();
    if (!value) return;

    const todos = getTodos();
    todos.push({ text: value, done: false });
    setTodos(todos);
    document.getElementById('todoInput').value = '';
    showMessage(getText().messages.added);
    renderTodos();
}

function toggleTodo(index) {
    const todos = getTodos();
    todos[index].done = !todos[index].done;
    setTodos(todos);
    renderTodos();
}

function deleteTodo(index) {
    const todos = getTodos();
    todos.splice(index, 1);
    setTodos(todos);
    renderTodos();
}

function renderSummary() {
    const name = localStorage.getItem('name') || getText().summary.unknown;
    const nation = localStorage.getItem('nation') || getText().summary.unknown;
    const phone = localStorage.getItem('phone') || getText().summary.unknown;
    const updatedAt = localStorage.getItem('updatedAt') || getText().summary.never;
    const todos = getTodos();

    document.getElementById('summaryContent').innerHTML = `
        <p><strong>${getText().summary.name}:</strong> ${name}</p>
        <p><strong>${getText().summary.nation}:</strong> ${nation}</p>
        <p><strong>${getText().summary.phone}:</strong> ${phone}</p>
        <p><strong>${getText().summary.tasks}:</strong> ${todos.length}</p>
        <p><strong>${getText().summary.updated}:</strong> ${updatedAt}</p>
    `;
}

function renderTodos() {
    const list = document.getElementById('todoList');
    list.innerHTML = '';

    const todos = getTodos();
    if (todos.length === 0) {
        list.innerHTML = `<li class="empty">${getText().emptyTodo}</li>`;
        return;
    }

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        if (todo.done) li.className = 'done';

        const text = document.createElement('span');
        text.textContent = todo.text;
        text.onclick = () => toggleTodo(index);

        const button = document.createElement('button');
        button.textContent = getText().buttons.deleteTodo;
        button.onclick = (event) => {
            event.stopPropagation();
            deleteTodo(index);
        };

        li.appendChild(text);
        li.appendChild(button);
        list.appendChild(li);
    });
}

window.onload = function () {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
    setLanguage(currentLang);
    loadProfile();
};