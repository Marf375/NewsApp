#  Flux - Сервис для просмотра и поиска новостей
Современный веб-сервис для агрегации, поиска и фильтрации новостей из различных источников через World News API.
##  Возможности

###  Поиск и фильтрация
- **Умный поиск** по заголовкам и содержанию новостей

### Просмотр новостей
- **Адаптивная сетка** статей с preview

##  Технологический стек

### Backend
- **Laravel 11** - PHP фреймворк
- **World News API** - источник новостей
### Frontend
- **React 18** - UI библиотека
- **TypeScript** - типизация
- **Vite** - сборка и dev-сервер
- **Tailwind CSS** - стилизация
  
#  Быстрый старт
### Предварительные требования
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8.0+
- Redis

### Установка Backend

```bash
# Клонирование репозитория
git clone https://github.com/Marf375/NewsApp.git
cd NewsApp

# Установка зависимостей
composer install

# Настройка окружения
cp .env.example .env
php artisan key:generate


# World News API ключ
$token = your_api_key_here

# Запуск сервера
php artisan serve
```
```bash
# Установка зависимостей
npm install

# Настройка окружения
cp .env.example .env.local

# Запуск dev сервера
npm run dev

# Сборка для production
npm run build
 ```
### Contributors
- Marf375
- etodx
