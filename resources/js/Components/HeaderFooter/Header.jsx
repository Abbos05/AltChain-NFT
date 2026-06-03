import React, { useState, useEffect, useRef } from 'react';
import HeaderMenu from './HeaderMenu';
import { Link, router, usePage } from '@inertiajs/react';
import '../../../css/MainLayout.css';

const Header = ({ setIsModalOpen, setIsLogin }) => {
  const { auth: { user }, categories, filters } = usePage().props;

  // Меню категорий
  const [isStoreMenuOpen, setIsStoreMenuOpen] = useState(false);
  const storeMenuRef = useRef(null);

  // Поиск
  const [searchQuery, setSearchQuery] = useState('');

  // Кошелёк
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('topup'); // 'topup' | 'withdraw'

  // Пополнение
  const [topupAmount, setTopupAmount] = useState('');
  const [topupLoading, setTopupLoading] = useState(false);

  // Вывод
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [withdrawError, setWithdrawError] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  // Поиск
  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    const currentPath = window.location.pathname;
    let targetPath = '/';

    if (currentPath.startsWith('/admins')) targetPath = '/admins';
    else if (currentPath.startsWith('/category')) {
      targetPath = currentPath;
      router.visit(targetPath, {
        data: { search: searchQuery.trim(), price_from: filters?.price_from, price_to: filters?.price_to },
        preserveState: true,
        preserveScroll: true,
      });
      return;
    }

    router.visit(targetPath, { data: { search: searchQuery.trim() }, preserveState: true });
  };

  // Закрытие меню по клику вне
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (storeMenuRef.current && !storeMenuRef.current.contains(e.target)) {
        setIsStoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Пополнение (через Stripe — как было)
  const handleTopUp = () => {
    if (!topupAmount || topupAmount < 50) return;
    setTopupLoading(true);

    const csrf = document.querySelector('meta[name="csrf-token"]').content;

    fetch('/stripe/topup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': csrf
      },
      body: JSON.stringify({ amount: parseInt(topupAmount) }),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Stripe request failed');
        }
        return response.json();
      })
      .then(data => {
        if (data.url) {
          window.location.href = data.url;
        } else {
          throw new Error('No URL in response');
        }
      })
      .catch(error => {
        fetch('/stripe/topupImitatin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': csrf
          },
          body: JSON.stringify({ amount: parseInt(topupAmount) }),
        })
          .then(response => {
            if (response.ok) {
              alert('Пополнение успешно (имитация)');
              // Обновляем данные страницы, чтобы баланс обновился
              router.reload({ only: ['auth'] }); // Обновляем только auth данные
            } else {
              alert('Ошибка пополнения');
            }
            setTopupLoading(false);
          })
          .catch(() => {
            alert('Ошибка пополнения');
            setTopupLoading(false);
          });
      });
  };

  // ВЫВОД — с мгновенным обновлением баланса через Inertia
  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (amount < 50) return setWithdrawError('Минимум 50 ₽');
    if (amount > user.balance) return setWithdrawError('Недостаточно средств');
    if (cardNumber.length !== 16) return setWithdrawError('Номер карты — 16 цифр');

    setWithdrawLoading(true);
    setWithdrawError('');
    setWithdrawSuccess(false);

    router.post('/wallet/withdraw', {
      amount,
      card_number: cardNumber,
    }, {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => {
        setWithdrawSuccess(true);
        setWithdrawAmount('');
        setCardNumber('');
        setWithdrawError(errors.message || errors.card_number || 'Ошибка вывода');
        setActiveTab('topup');
        // Баланс обновится автоматически — Inertia перерисует компонент с новым user.balance
      },
      onError: (errors) => {
      },
      onFinish: () => setWithdrawLoading(false),
    });
  };

  // Закрытие кошелька
  const closeWallet = () => {
    setIsExpanded(false);
    setTopupAmount('');
    setWithdrawAmount('');
    setCardNumber('');
    setWithdrawError('');
    setWithdrawSuccess(false);
    setActiveTab('topup');
  };

  return (
    <header className="header">
      <div className="container">
        <ul className="header-ul">
          <li>
            <Link href="/" className="header-logo-name">
              <img src="/img/header/Logo.png" alt="logo" />
              <p>AltChain</p>
            </Link>
          </li>

          <li className="header-menu-store-container" ref={storeMenuRef}>
            <div className="header-menu-store" onClick={() => setIsStoreMenuOpen(prev => !prev)}>
              <img src="/img/header/MenuStore.png" alt="menu" />
              <p>Меню</p>
            </div>

            {isStoreMenuOpen && (
              <ul className="header-store-menu-dropdown">
                <li className="header-store-menu-item no-select" style={{ cursor: 'auto', background: '#111826' }}>
                  Категории
                </li>
                {categories?.map((category) => (
                  <li key={category.id} className="header-store-menu-item">
                    <Link href={`/category/${category.id}`} className="header-store-menu-link">
                      <img src={category.img} alt={category.name} className="header-store-menu-image" />
                      <span>{category.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <div className="header-search">
              <input
                type="text"
                placeholder="Поиск по названию или тегу..."
                maxLength="45"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <div onClick={handleSearch} className="search-btn">
                <img src="/img/header/Search.png" alt="search" />
              </div>
            </div>
          </li>

          <div className="header-wallet-block">
            <li>
              <Link href="/profiles?filter=myCart" className="header-wallet">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path fill="currentColor" fillRule="evenodd" d="M3.5 3.25a.75.75 0 0 0 0 1.5h1.12l.416 1.923a.9.9 0 0 0-.042.514l1.534 7.245a2.9 2.9 0 0 0 3.126 2.286l6.817-.683a2.9 2.9 0 0 0 2.524-2.181l1.348-5.393A1.9 1.9 0 0 0 18.5 6.1H6.446l-.489-2.259a.75.75 0 0 0-.733-.591zm4.79 10.81-.881.186zL6.985 7.9H18.5a.1.1 0 0 1 .097.125l-1.348 5.391a1.1 1.1 0 0 1-.957.829l-6.816.681a1.1 1.1 0 0 1-1.186-.866m1.67 5.575a1.265 1.265 0 1 1-2.53 0 1.265 1.265 0 0 1 2.53 0m7.15 1.265a1.265 1.265 0 1 0 0-2.53 1.265 1.265 0 0 0 0 2.53" clipRule="evenodd" />
                </svg>
                <p>Корзина</p>
              </Link>
            </li>

            {/* КОШЕЛЁК */}
            <li className="wallet-btnRelative">
              <div className="wallet-btn" onClick={() => setIsExpanded(prev => !prev)}>
                <img src="/img/header/balance_wallet.png" alt="wallet" />
                {user?.balance > 0 ? (
                  <>
                    <span>
                      {new Intl.NumberFormat('ru-RU', {
                        style: 'currency',
                        currency: 'RUB',
                        minimumFractionDigits: 2,
                      }).format(user.balance)}
                    </span>
                    <img src="/img/profiles/plus.png" alt="plus" className={`wallet-plus ${isExpanded ? 'open' : ''}`} />
                  </>
                ) : (
                  <p>Кошелёк</p>
                )}
              </div>

              {isExpanded && (
                <div className="wallet-dropdown">
                  {user ? (
                    <>
                      <div className="wallet-tabs">
                        <button className={`wallet-tab ${activeTab === 'topup' ? 'active' : ''}`} onClick={() => setActiveTab('topup')}>
                          Пополнить
                        </button>
                        <button className={`wallet-tab ${activeTab === 'withdraw' ? 'active' : ''}`} onClick={() => setActiveTab('withdraw')}>
                          Вывести
                        </button>
                      </div>

                      {/* ПОПОЛНЕНИЕ */}
                      {activeTab === 'topup' && (
                        <>
                          <h3 className="wallet-title">Пополнить кошелёк</h3>
                          <input
                            type="number"
                            value={topupAmount}
                            onChange={(e) => setTopupAmount(e.target.value)}
                            placeholder="Введите сумму"
                            min="50"
                            className="wallet-input"
                          />
                          <p className="wallet-hint">Минимум 50 ₽</p>
                          <div className="wallet-topup-btn__block">
                            <button
                              onClick={handleTopUp}
                              disabled={topupLoading || !topupAmount || topupAmount < 50}
                              className="wallet-topup-btn"
                            >
                              {topupLoading ? 'Перевод...' : 'Пополнить'}
                            </button>
                            <button onClick={closeWallet} className="wallet-close">Закрыть</button>
                          </div>
                        </>
                      )}

                      {/* ВЫВОД */}
                      {activeTab === 'withdraw' && (
                        <>
                          <h3 className="wallet-title">Вывод средств</h3>
                          <input
                            type="number"
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                            placeholder="Сумма к выводу мин: 50"
                            min="50"
                            className="wallet-input"
                            style={{ marginBottom: 12 }}
                          />
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                            placeholder="Номер карты (16 цифр)"
                            maxLength="16"
                            className="wallet-input"
                          />
                          <p className="wallet-hint">
                            Доступно: {user.balance.toLocaleString('ru-RU')} ₽
                          </p>

                          <div className="wallet-topup-btn__block">
                            <button
                              onClick={handleWithdraw}
                              disabled={withdrawLoading || !withdrawAmount || cardNumber.length !== 16 || withdrawAmount < 50 || withdrawAmount > user.balance}
                              className="wallet-topup-btn"
                            >
                              {withdrawLoading ? 'Обработка...' : 'Вывести'}
                            </button>
                            <button onClick={closeWallet} className="wallet-close">Закрыть</button>
                          </div>

                          {withdrawError && <p style={{ color: '#ff6b6b', marginTop: 10, textAlign: 'center' }}>{withdrawError}</p>}
                          {withdrawSuccess && <p style={{ color: '#4ade80', marginTop: 10, textAlign: 'center' }}>Заявка на вывод принята!</p>}
                        </>
                      )}
                    </>
                  ) : (
                   <div style={{width: '100%', textAlign: 'center'}}>
                     <Link
                    style={{color: 'white', padding: '20px'}}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsModalOpen(true);
                        setIsLogin(true);
                        setIsOpen(false);
                      }}
                    >
                      
                      Войти / Регистрация
                    </Link>
                   </div>
                  )}

                </div>
              )}
            </li>

            <HeaderMenu setIsModalOpen={setIsModalOpen} setIsLogin={setIsLogin} />
          </div>
        </ul>
      </div>
    </header>
  );
};

export default Header;