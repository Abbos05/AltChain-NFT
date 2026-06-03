## Описание проекта
AltChain - Информационная система для покупки nft.  
Разработано на **Laravel 10**, **React**, **MySQL**.

---

## Установка и запуск (пошаговая инструкция)

### 1. Клонирование репозитория
```bash
git clone https://gitlab.irkat.ru/22281/kurs-v2
cd project
```

### 2. Установка зависимостей
PHP (Composer)
```bash
composer install --optimize-autoloader --no-dev
```
JavaScript (npm)
```bash
npm install
npm run build
```

### 3. Настройка окружения

Скопируйте **.env.example** в **.env**:
```bash
cp .env.example .env
```
Отредактируйте **.env**:
```bash
APP_NAME="AltChain"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ks_4
DB_USERNAME=root
DB_PASSWORD=


GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI=http://127.0.0.1:8000/auth/google/callback

YANDEX_CLIENT_ID=your_client_id
YANDEX_CLIENT_SECRET=your_client_secret
YANDEX_REDIRECT_URI=http://127.0.0.1:8000/auth/yandex/callback

GitHub_CLIENT_ID=your_client_id
GitHub_CLIENT_SECRET=your_client_secret
GitHub_REDIRECT_URI=http://127.0.0.1:8000/auth/github/callback

STRIPE_KEY=your_client_id
STRIPE_SECRET=your_client_secret
VITE_STRIPE_PUBLISHABLE_KEY=your_client_vite
APP_URL=http://127.0.0.1:8000

```
Сгенерируйте ключ приложения:
```bash
php artisan key:generate
```

### 4. Запуск миграций и сидов
```bash
php artisan migrate --seed
```

### 5. Запуск сервера
```bash
php artisan serve
```
Доступ: http://127.0.0.1:8000

---

### Команды для разработки

```bash
npm run dev
npm run build
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
php artisan test

```

---

### Администрирование
1. Войдите как администратор:
- Email: **admin@gmail.com**
- Пароль: **admin**
2. Доступные действия:
- удаление NFT / Блокировать NFT
- Модерация продукта
- Блокировка пользователей