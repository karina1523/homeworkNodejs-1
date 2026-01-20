import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logFilePath = path.join(__dirname, 'logs.txt');

export function log(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp} - ${message}\n`;

    try {
        fs.appendFileSync(logFilePath, logEntry, 'utf8');
        console.log(` Лог записан: ${message}`);
    } catch (error) {
        console.error(` Ошибка записи лога: ${error.message}`);
    }
}

export function readLogs() {
    try {
        if (!fs.existsSync(logFilePath)) {
            console.log('Файл logs.txt не существует');
            return null;
        }
        const content = fs.readFileSync(logFilePath, 'utf8');
        return content;
    } catch (error) {
        console.error(` Ошибка чтения логов: ${error.message}`);
        return null;
    }
}


export function readLogs() {
    try {
        if (!fs.existsSync(logFilePath)) {
            console.warn(' Файл logs.txt не найден');
            return '';
        }
        const content = fs.readFileSync(logFilePath, 'utf8');
        return content;
    } catch (error) {
        console.error(` Ошибка чтения логов: ${error.message}`);
        return '';
    }
}