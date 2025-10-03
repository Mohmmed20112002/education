// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initializeDashboard();
});

function initializeDashboard() {
    // Get all menu items and pages
    const menuItems = document.querySelectorAll('.menu-item');
    const pages = document.querySelectorAll('.page');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const logoutBtn = document.getElementById('logoutBtn');

    // Menu navigation
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            
            // Remove active class from all menu items
            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));
            
            // Show target page
            const targetPageElement = document.getElementById(targetPage);
            if (targetPageElement) {
                targetPageElement.classList.add('active');
            }
            
            // Update page title
            updatePageTitle(targetPage);
        });
    });

    // Sidebar toggle
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }

    // Logout functionality
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                // Simulate logout
                showNotification('تم تسجيل الخروج بنجاح', 'success');
                // In a real application, you would redirect to login page
                // window.location.href = 'login.html';
            }
        });
    }

    // Initialize exam filters
    initializeExamFilters();
    
    // Initialize grade chart
    initializeGradeChart();
    
    // Initialize form submissions
    initializeFormSubmissions();
    
    // Initialize lesson interactions
    initializeLessonInteractions();
}

function updatePageTitle(pageId) {
    const pageTitles = {
        'dashboard': 'الرئيسية',
        'settings': 'الإعدادات',
        'lessons': 'الشروحات',
        'exams': 'الامتحانات',
        'payment': 'الدفع',
        'grades': 'الدرجات'
    };
    
    const pageTitleElement = document.getElementById('pageTitle');
    if (pageTitleElement && pageTitles[pageId]) {
        pageTitleElement.textContent = pageTitles[pageId];
    }
}

function initializeExamFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const examCards = document.querySelectorAll('.exam-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class from all filter buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter exam cards
            examCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                } else if (filter === 'upcoming') {
                    if (card.classList.contains('upcoming')) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                } else if (filter === 'completed') {
                    if (card.classList.contains('completed')) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}

function initializeGradeChart() {
    const canvas = document.getElementById('gradeChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Sample data for the chart
    const data = {
        labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4', 'الأسبوع 5', 'الأسبوع 6'],
        datasets: [{
            label: 'الدرجات',
            data: [75, 80, 85, 82, 88, 85],
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4
        }]
    };

    // Simple chart drawing (in a real app, you'd use Chart.js or similar)
    drawSimpleChart(ctx, data);
}

function drawSimpleChart(ctx, data) {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Set up colors
    ctx.strokeStyle = '#667eea';
    ctx.fillStyle = 'rgba(102, 126, 234, 0.1)';
    ctx.lineWidth = 3;
    
    // Draw grid lines
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw chart line
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const maxValue = Math.max(...data.datasets[0].data);
    const minValue = Math.min(...data.datasets[0].data);
    const valueRange = maxValue - minValue;
    
    data.datasets[0].data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.labels.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw data points
    ctx.fillStyle = '#667eea';
    data.datasets[0].data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.labels.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
}

function initializeFormSubmissions() {
    // Settings form submission
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('تم حفظ الإعدادات بنجاح', 'success');
        });
    }

    // Password form submission
    const passwordForm = document.querySelector('.password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('تم تغيير كلمة المرور بنجاح', 'success');
        });
    }
}

function initializeLessonInteractions() {
    // Lesson card interactions
    const lessonCards = document.querySelectorAll('.lesson-card');
    
    lessonCards.forEach(card => {
        card.addEventListener('click', function() {
            const lessonTitle = this.querySelector('h4').textContent;
            
            // Check if lesson is available
            const isLocked = this.querySelector('.fa-lock');
            if (isLocked) {
                showNotification('هذا الدرس غير متاح حالياً', 'warning');
                return;
            }
            
            // Simulate lesson start
            showNotification(`بدء الدرس: ${lessonTitle}`, 'info');
        });
    });

    // Exam button interactions
    const examButtons = document.querySelectorAll('.exam-actions .btn');
    
    examButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const buttonText = this.textContent.trim();
            const examCard = this.closest('.exam-card');
            const examTitle = examCard.querySelector('h4').textContent;
            
            if (buttonText === 'بدء الامتحان') {
                if (confirm(`هل تريد بدء ${examTitle}؟`)) {
                    showNotification(`تم بدء ${examTitle}`, 'success');
                }
            } else if (buttonText === 'مراجعة') {
                showNotification(`مراجعة ${examTitle}`, 'info');
            } else if (buttonText === 'عرض النتائج') {
                showNotification(`عرض نتائج ${examTitle}`, 'info');
            }
        });
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#28a745',
        'error': '#dc3545',
        'warning': '#ffc107',
        'info': '#17a2b8'
    };
    return colors[type] || '#17a2b8';
}

// Search functionality
function initializeSearch() {
    const searchInputs = document.querySelectorAll('input[type="text"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const container = this.closest('.lessons-container, .exams-container');
            
            if (container) {
                const items = container.querySelectorAll('.lesson-card, .exam-card');
                
                items.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            }
        });
    });
}

// Initialize search when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
});

// Add some sample data interactions
function addSampleInteractions() {
    // Add click handlers for lesson progress
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        bar.addEventListener('click', function() {
            const progress = this.querySelector('.progress');
            const currentWidth = parseInt(progress.style.width) || 0;
            const newWidth = Math.min(currentWidth + 10, 100);
            progress.style.width = newWidth + '%';
            
            if (newWidth === 100) {
                showNotification('تم إكمال الدرس!', 'success');
            }
        });
    });
}

// Initialize sample interactions
document.addEventListener('DOMContentLoaded', function() {
    addSampleInteractions();
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Alt + number keys for quick navigation
    if (e.altKey && e.key >= '1' && e.key <= '6') {
        const pageIndex = parseInt(e.key) - 1;
        const menuItems = document.querySelectorAll('.menu-item');
        
        if (menuItems[pageIndex]) {
            menuItems[pageIndex].click();
        }
    }
    
    // Escape key to close notifications
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        });
    }
});

// Add responsive sidebar behavior
function handleResponsiveSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
        } else {
            sidebar.classList.remove('collapsed');
        }
    }
    
    // Check on load
    checkScreenSize();
    
    // Check on resize
    window.addEventListener('resize', checkScreenSize);
}

// Initialize responsive behavior
document.addEventListener('DOMContentLoaded', function() {
    handleResponsiveSidebar();
});