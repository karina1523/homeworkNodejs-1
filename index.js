import { log, readLogs } from './logger.js';

log('App started');

setTimeout(() => {
    log('First timeout event');
}, 2000);

let count = 0;
const intervalId = setInterval(() => {
    log('Interval tick');
    count++;
    if (count >= 3) {
        clearInterval(intervalId);
        console.log('✓ Интервал остановлен (3 раза)');
    }
}, 1000);

setTimeout(() => {
    console.log('\n Чтение всех логов:');
    const logs = readLogs();
    if (logs) {
        console.log('Начало логов');
        console.log(logs);
        console.log(' Конец логов ');
    } else {
        console.log('Логи отсутствуют');
    }
}, 6000);