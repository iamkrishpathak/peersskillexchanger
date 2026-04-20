// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Connect button functionality
document.querySelectorAll('.connect-btn').forEach(button => {
    button.addEventListener('click', function() {
        alert('Connection request sent!');
    });
});

// Add more skills dynamically (example)
const skillsList = document.querySelector('.skills-list');
if (skillsList) {
    const newSkills = ['Node.js', 'Python', 'UI/UX Design'];
    newSkills.forEach(skill => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${skill}</span>
            <div class="skill-actions">
                <button class="view-btn" data-skill="${skill}">View</button>
                <button class="apply-btn" data-skill="${skill}">Apply</button>
            </div>
        `;
        skillsList.appendChild(li);
    });
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Skill Details Data
const skillDetailsData = {
    'HTML5': {
        description: 'Learn the latest web markup language with semantic elements.',
        mentor: 'John Doe',
        duration: '4 weeks',
        level: 'Beginner to Intermediate',
        details: 'Master HTML5 fundamentals including forms, multimedia, and accessibility.'
    },
    'CSS3': {
        description: 'Advanced styling and responsive design techniques.',
        mentor: 'Jane Smith',
        duration: '5 weeks',
        level: 'Beginner to Advanced',
        details: 'Learn CSS Grid, Flexbox, animations, and modern CSS techniques.'
    },
    'JavaScript': {
        description: 'Core JavaScript programming and modern ES6+ features.',
        mentor: 'Mike Johnson',
        duration: '6 weeks',
        level: 'Beginner to Advanced',
        details: 'Master JavaScript fundamentals, async programming, and best practices.'
    },
    'ReactJS': {
        description: 'Building dynamic user interfaces with React.',
        mentor: 'Sarah Williams',
        duration: '6 weeks',
        level: 'Intermediate to Advanced',
        details: 'Learn React hooks, state management, and component architecture.'
    },
    'Node.js': {
        description: 'Backend development with Node.js and Express.',
        mentor: 'Tom Brown',
        duration: '5 weeks',
        level: 'Intermediate',
        details: 'Build scalable server-side applications with Node.js.'
    },
    'Python': {
        description: 'Python programming for beginners and intermediate developers.',
        mentor: 'Lisa Garcia',
        duration: '6 weeks',
        level: 'Beginner to Advanced',
        details: 'Learn Python basics, data structures, and practical applications.'
    },
    'UI/UX Design': {
        description: 'User interface and user experience design principles.',
        mentor: 'Alex Martinez',
        duration: '7 weeks',
        level: 'Beginner to Intermediate',
        details: 'Master design thinking, wireframing, and prototyping.'
    }
};

// Modal functionality
const applicationModal = document.getElementById('applicationModal');
const skillDetailsModal = document.getElementById('skillDetailsModal');
const applicationForm = document.getElementById('applicationForm');
const closeButtons = document.querySelectorAll('.close');

// Close modals when clicking close button
closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        applicationModal.classList.remove('active');
        skillDetailsModal.classList.remove('active');
    });
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === applicationModal) {
        applicationModal.classList.remove('active');
    }
    if (event.target === skillDetailsModal) {
        skillDetailsModal.classList.remove('active');
    }
});

// View button functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-btn')) {
        const skill = e.target.getAttribute('data-skill');
        openSkillDetailsModal(skill);
    }
});

// Apply button functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('apply-btn')) {
        const skill = e.target.getAttribute('data-skill');
        openApplicationModal(skill);
    }
});

function openApplicationModal(skill) {
    document.getElementById('skillName').textContent = skill;
    applicationModal.classList.add('active');
}

function openSkillDetailsModal(skill) {
    const details = skillDetailsData[skill];
    if (details) {
        document.getElementById('detailsSkillName').textContent = skill;
        document.getElementById('skillDetails').innerHTML = `
            <p><strong>Mentor:</strong> ${details.mentor}</p>
            <p><strong>Duration:</strong> ${details.duration}</p>
            <p><strong>Level:</strong> ${details.level}</p>
            <p><strong>Description:</strong> ${details.description}</p>
            <p><strong>Details:</strong> ${details.details}</p>
            <button class="apply-btn" onclick="openApplicationModal('${skill}')" style="width: 100%; margin-top: 1rem;">Apply for this Skill</button>
        `;
        skillDetailsModal.classList.add('active');
    }
}

// Application form submission
applicationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const experience = document.getElementById('experience').value;
    const message = document.getElementById('message').value;
    const skill = document.getElementById('skillName').textContent;

    // Here you could send this data to a server
    console.log('Application submitted:', {
        fullName,
        email,
        phone,
        experience,
        message,
        skill
    });

    alert(`Thank you for applying for ${skill}! We will review your application and get back to you soon.`);
    applicationForm.reset();
    applicationModal.classList.remove('active');
});