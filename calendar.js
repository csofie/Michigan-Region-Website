const chapterNames = {
    'max-fisher': 'Max Fisher AZA #337',
    'hank-greenberg': 'Hank Greenberg AZA #151',
    'al-jolson': 'Al Jolson AZA #317',
    'tzavah': 'Tzavah AZA #309',
    'emunah': 'Emunah BBG #156',
    'ahavah': 'Ahavah BBG #293',
    'dora-savage': 'Dora Savage BBG #308',
    'aliyah': 'Aliyah BBG #1208',
    'zachal': 'Zachal BBG #70',
    'hatmadah': 'Hatmadah BBYO #126',
    'yfti': 'YFTI'
};

const event_info = [
    {
        date: '2026-01-11',
        title: 'Michigan Region Rush',
        description: 'Rush brings together over 100 8th graders to explore the chapters of Michigan Region in one day.',
        event_type: 'regional',
        aza_bbg_bbyo: 'bbyo',
        time: '12:00 PM - 5:00 PM'
    },
    {
        date: '2026-01-18',
        title: 'Churros and Charms',
        description: 'Come make bracelets and eat yummy churros!',
        event_type: 'chapter',
        aza_bbg_bbyo: 'bbg',
        chapter: 'dora-savage',
        time: '4:00 PM - 6:00 PM'
    },
    {
        date: '2026-01-18',
        title: "Basketball finals",
        description: 'Join us in our basketball finals against Al Jolson.',
        event_type: 'chapter',
        aza_bbg_bbyo: 'aza',
        chapter: 'hank-greenberg',
        time: '10:00 AM - 12:00 PM'
    },
    {
        date: '2025-12-03',
        title: "Shinshim Chanukah Party",
        description: 'Join the Detroit Shinshim for a Chanukah party with lots of latkes.',
        event_type: 'regional',
        aza_bbg_bbyo: 'bbyo',
        time: '5:00 PM - 6:00 PM'
    },
    {
        date: '2025-12-06',
        title: 'Zap Zone',
        description: 'Come for a fun day at zap zone.',
        event_type: 'chapter',
        aza_bbg_bbyo: 'aza',
        chapter: 'greenberg',
        time: 'All Day'
    },
    {
        date: '2025-12-12',
        title: 'Zachal + Friends Global Shabbat',
        description: 'Celebrate Global Shabbat with Zachal and your other buddies!',
        event_type: 'chapter',
        aza_bbg_bbyo: 'bbg',
        chapter: 'zachal',
        time: '5:00 PM - 8:00 PM'
    },
    {
        date: '2025-12-12',
        title: 'Emunah Global Shabbat Dinner',
        description: 'Have dinner with Emunah to celebrate Global Shabbat.',
        event_type: 'chapter',
        aza_bbg_bbyo: 'bbg',
        chapter: 'emunah',
        time: '5:45 PM - 7:00 PM'
    },
    {
        date: '2025-12-17',
        title: 'Jolson Hanukkah Party/White Elephant',
        description: 'Open gifts and have fun with us at our Hanukkah party!',
        event_type: 'chapter',
        chapter: 'al-jolson',
        aza_bbg_bbyo: 'aza',
        time: '6:00 PM - 8:00 PM'
    },
    {
        date: '2025-12-21',
        title: 'Cocoa and Convos',
        description: 'Enjoy a chill brotherhood event with Tzavah.',
        event_type: 'chapter',
        chapter: 'tzavah',
        aza_bbg_bbyo: 'aza',
        time: '6:00 PM - 8:00 PM'
    },
    {
        date: '2025-12-13',
        title: 'Eric Hunker Global Shabbat',
        description: 'Have a meaningful Shabbat with famous songwriter Eric Hunker leading our singing.',
        event_type: 'regional',
        aza_bbg_bbyo: 'bbyo',
        time: '7:00 PM - 8:00 PM'
    }
];

const monthYearElement = document.getElementById("month-year")
const datesElement = document.getElementById("dates")
const prevMonthBtn = document.getElementById("prev-month")
const nextMonthBtn = document.getElementById("next-month")

let currentDate = new Date();

const updateCalendar = () => {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const totalDays = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();
    const lastDayIndex = lastDay.getDay();

    const monthYearString = currentDate.toLocaleString('default', {month: 'long', year:'numeric'})

    monthYearElement.textContent = monthYearString;

    let datesHTML = "";

    const today = new Date();
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    for(let i = firstDayIndex; i > 0; i--) {
        const prevDate = new Date(currentYear, currentMonth, 1 - i);
        datesHTML += `<div class="date inactive">${prevDate.getDate()}</div>`;
    }

    for(let i = 1; i <= totalDays; i++) {
        const date = new Date(currentYear, currentMonth, i);
        const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        
        const activeClass = dateString === todayString ? 'active' : '';


        //if day has events, dots
        const eventsOnThisDay = getFilteredEvents(dateString);

        let dotsHTML = '<div class="event-dots">';
        eventsOnThisDay.forEach(event => {
            dotsHTML += `<span class="event-dot ${event.event_type} ${event.aza_bbg_bbyo}"></span>`;
        });
        dotsHTML += '</div>';

        datesHTML += `<div class="date ${activeClass}" data-date="${dateString}">${i}${dotsHTML}</div>`;
    }

    const remainingCells = 7 - ((firstDayIndex + totalDays) % 7);
    if (remainingCells < 7) {
        for(let i = 1; i <= remainingCells; i++) {
            const nextDate = new Date(currentYear, currentMonth + 1, i);
            datesHTML += `<div class="date inactive">${nextDate.getDate()}</div>`;
        }
    }
    datesElement.innerHTML = datesHTML;
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateCalendar();
})

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateCalendar();
})

updateCalendar();

// click dates to show events
datesElement.addEventListener('click', (e) => {
    const dateEl = e.target.closest('.date');
    if (!dateEl || dateEl.classList.contains('inactive')) return;
    
    document.querySelectorAll('.date.selected').forEach(d => d.classList.remove('selected'));
    if (!dateEl.classList.contains('active')) dateEl.classList.add('selected');
    
    const date = dateEl.dataset.date;
    const events = getFilteredEvents(date);
    updateEventCard(date, events);
});

// update event card w/ filtered events
function updateEventCard(date, events) {
    const card = document.getElementById('event-card');
    const cardDate = document.getElementById('event-card-date');
    const cardContent = document.getElementById('event-card-content');
    
    if (events.length === 0) {
        card.classList.add('hidden');
        return;
    }
    
    const [y, m, d] = date.split('-');
    cardDate.textContent = new Date(y, m-1, d).toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'});
    
    cardContent.innerHTML = events.map(ev => `
        <div class="event-item ${ev.event_type} ${ev.aza_bbg_bbyo}">
            <h3>${ev.title}</h3>
            ${ev.chapter ? `<p><strong>Chapter:</strong> ${chapterNames[ev.chapter]}</p>` : ''}
            <p><strong>Time:</strong> ${ev.time}</p>
            <p>${ev.description}</p>
        </div>
    `).join('');
    
    card.classList.remove('hidden');
}

//filter logic
const filterTypeCheckboxes = document.querySelectorAll('.filter-type');
const filterDivisionCheckboxes = document.querySelectorAll('.filter-division');
const filterChapterCheckboxes = document.querySelectorAll('.filter-chapter');

filterDivisionCheckboxes.forEach(divisionBox => {
    divisionBox.addEventListener('change', (e) => {
        const division = e.target.value;
        const children = document.querySelectorAll(`.filter-chapter[data-division="${division}"]`);
        children.forEach(child => child.checked = e.target.checked);
        
        const selectedDate = document.querySelector('.date.selected, .date.active');
        const selectedDateString = selectedDate ? selectedDate.dataset.date : null;
        
        updateCalendar();
        
        if (selectedDateString) {
                // reselect date after cal updates
            setTimeout(() => {
                const dateToReselect = document.querySelector(`[data-date="${selectedDateString}"]`);
                if (dateToReselect && !dateToReselect.classList.contains('active')) {
                    dateToReselect.classList.add('selected');
                }
                const events = getFilteredEvents(selectedDateString);
                updateEventCard(selectedDateString, events);
            }, 0);
        }
    });
});

// update calendar & event card when a filter changes
filterTypeCheckboxes.forEach(box => box.addEventListener('change', () => {
    const selectedDate = document.querySelector('.date.selected, .date.active');
    const selectedDateString = selectedDate ? selectedDate.dataset.date : null;
    
    updateCalendar();
    
    if (selectedDateString) {
        // reselect date after cal updates
        setTimeout(() => {
            const dateToReselect = document.querySelector(`[data-date="${selectedDateString}"]`);
            if (dateToReselect && !dateToReselect.classList.contains('active')) {
                dateToReselect.classList.add('selected');
            }
            const events = getFilteredEvents(selectedDateString);
            updateEventCard(selectedDateString, events);
        }, 0);
    }
}));

filterChapterCheckboxes.forEach(box => box.addEventListener('change', () => {
    const selectedDate = document.querySelector('.date.selected, .date.active');
    const selectedDateString = selectedDate ? selectedDate.dataset.date : null;
    
    updateCalendar();
    
    if (selectedDateString) {
        // reselect date after cal updates
        setTimeout(() => {
            const dateToReselect = document.querySelector(`[data-date="${selectedDateString}"]`);
            if (dateToReselect && !dateToReselect.classList.contains('active')) {
                dateToReselect.classList.add('selected');
            }
            const events = getFilteredEvents(selectedDateString);
            updateEventCard(selectedDateString, events);
        }, 0);
    }
}));

//get filtered events for a specific date
function getFilteredEvents(dateString) {
    const checkedTypes = Array.from(document.querySelectorAll('.filter-type:checked')).map(cb => cb.value);
    const checkedDivisions = Array.from(document.querySelectorAll('.filter-division:checked')).map(cb => cb.value);
    const checkedChapters = Array.from(document.querySelectorAll('.filter-chapter:checked')).map(cb => cb.value);

    return event_info.filter(event => {
        if (event.date !== dateString) return false;
        if (!checkedTypes.includes(event.event_type)) return false;
        if (!checkedDivisions.includes(event.aza_bbg_bbyo)) return false;
  
        // If it's a chapter event then check if its chapter is selected
        if (event.event_type === 'chapter' && event.chapter) {
            if (!checkedChapters.includes(event.chapter)) return false;
        }

        return true;
    });
}