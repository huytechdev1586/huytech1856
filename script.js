// Xử lý sự kiện scroll để đổi màu Header
const header = document.querySelector('.glass-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(5, 5, 16, 0.95)';
    } else {
        header.style.background = 'rgba(5, 5, 16, 0.7)';
    }
});

// Chức năng Modal
const modal = document.getElementById("unlockModal");
const closeModalBtn = document.querySelector(".close-modal");

function openUnlockModal() {
    modal.style.display = "block";
}

closeModalBtn.onclick = function () {
    modal.style.display = "none";
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Chức năng Tabs trong Modal
function switchTab(tabName) {
    const tabs = document.querySelectorAll('.tab-btn');
    const deviceInput = document.getElementById('deviceType');

    tabs.forEach(tab => {
        tab.classList.remove('active');
    });

    // Tìm tab được click và active nó
    // (Trong trường hợp thực tế nên pass 'this' hoặc dùng event listener, nhưng đây là cách đơn giản thông qua onclick html)
    event.currentTarget.classList.add('active');

    deviceInput.value = tabName;
}

// Xử lý Form Submit
const unlockForm = document.getElementById('unlockForm');
unlockForm.addEventListener('submit', function (e) {
    e.preventDefault();
    // Giả lập gửi thông tin
    alert("Yêu cầu đã được gửi thành công! HuyTech Dev sẽ liên hệ lại sớm nhất.");
    modal.style.display = "none";
    unlockForm.reset();
});

// Chức năng liên hệ dịch vụ khác
function contactService(serviceName) {
    // Scroll xuống footer (phần liên hệ)
    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });

    // Hiển thị thông báo hướng dẫn
    showToast(`Vui lòng nhắn tin Fanpage để mua ${serviceName}`);
}

// Toast
function showToast(message) {
    const toast = document.getElementById("toast");
    // Nếu có message custom thì update nội dung
    if (message) {
        toast.querySelector('span').innerText = message;
    }

    toast.className = "toast show";
    setTimeout(function () {
        toast.className = toast.className.replace("show", "");
    }, 3000);
}

// Hiệu ứng smooth scroll cho các link anchor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
