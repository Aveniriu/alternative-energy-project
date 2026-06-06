document.addEventListener('DOMContentLoaded', () => {
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Аккордеон
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Закрыть все остальные
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Открыть текущий, если он был закрыт
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Калькулятор
    const powerInput = document.getElementById('power');
    const yearlyOutputEl = document.getElementById('yearly-output');
    const dailyOutputEl = document.getElementById('daily-output');
    const savingsEl = document.getElementById('savings');
    const paybackEl = document.getElementById('payback');

    const KIUM = 0.18;
    const HOURS_IN_YEAR = 8760;
    const DIESEL_COST_PER_KWH = 50;
    const EQUIPMENT_COST = 150000;

    function calculateEnergy() {
        const power = parseFloat(powerInput.value);
        
        if (isNaN(power) || power <= 0) {
            return;
        }

        const yearlyOutput = power * HOURS_IN_YEAR * KIUM;
        const dailyOutput = yearlyOutput / 365;
        const savings = yearlyOutput * DIESEL_COST_PER_KWH;
        const paybackYears = EQUIPMENT_COST / savings;

        yearlyOutputEl.textContent = `${Math.round(yearlyOutput).toLocaleString('ru-RU')} кВт·ч`;
        dailyOutputEl.textContent = `${dailyOutput.toFixed(1)} кВт·ч`;
        savingsEl.textContent = `${Math.round(savings).toLocaleString('ru-RU')} руб.`;
        paybackEl.textContent = `~${paybackYears.toFixed(1)} года`;
    }

    powerInput.addEventListener('input', calculateEnergy);
    calculateEnergy();
});