"use client";

import { useState } from "react";
import {
  Gift,
  Wallet,
  User,
  History,
  ShoppingBag,
  Star,
  Sparkles,
} from "lucide-react";

const gifts = [
  { id: 1, name: "Роза", emoji: "🌹", price: 15 },
  { id: 2, name: "Мишка", emoji: "🧸", price: 35 },
  { id: 3, name: "Ракета", emoji: "🚀", price: 75 },
  { id: 4, name: "Корона", emoji: "👑", price: 120 },
  { id: 5, name: "Алмаз", emoji: "💎", price: 200 },
  { id: 6, name: "Звезда", emoji: "⭐", price: 300 },
];

export default function Home() {
  const [balance, setBalance] = useState(500);
  const [message, setMessage] = useState("");

  function buyGift(name: string, price: number) {
    if (balance < price) {
      setMessage("Недостаточно звёзд на балансе");
      return;
    }

    setBalance((old) => old - price);
    setMessage(`Ты приобрёл подарок: ${name}!`);
  }

  return (
    <main className="app">
      <header className="header">
        <div className="logo">
          RUB<span>STAR</span>
        </div>

        <div className="balance">
          ⭐ {balance}
        </div>
      </header>

      <section className="hero">
        <Sparkles size={27} />
        <h1>Мир Telegram-подарков</h1>
        <p>
          Выбирай любимые подарки, собирай коллекцию
          и открывай новые возможности вместе с RUBSTAR.
        </p>

        <button
          className="primary-button"
          onClick={() => setMessage("Пополнение пока работает в демо-режиме")}
        >
          <Wallet size={16} /> Пополнить баланс
        </button>
      </section>

      {message && (
        <p
          style={{
            padding: 12,
            borderRadius: 12,
            background: "#261e3b",
          }}
        >
          {message}
        </p>
      )}

      <div className="section-title">
        <Gift size={21} /> Каталог подарков
      </div>

      <section className="gift-grid">
        {gifts.map((gift) => (
          <article className="gift-card" key={gift.id}>
            <div className="gift-image">
              {gift.emoji}
            </div>

            <h3>{gift.name}</h3>

            <div className="gift-price">
              ⭐ {gift.price}
            </div>

            <button
              className="buy-button"
              onClick={() => buyGift(gift.name, gift.price)}
            >
              Купить
            </button>
          </article>
        ))}
      </section>

      <nav className="nav">
        <div className="nav-item active">
          <ShoppingBag size={21} />
          <div>Магазин</div>
        </div>

        <div className="nav-item">
          <Wallet size={21} />
          <div>Баланс</div>
        </div>

        <div className="nav-item">
          <History size={21} />
          <div>История</div>
        </div>

        <div className="nav-item">
          <User size={21} />
          <div>Профиль</div>
        </div>
      </nav>
    </main>
  );
}
