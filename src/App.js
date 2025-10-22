import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";

export default function App() {
  const [gifts, setGifts] = useState([]);
  const [reservations, setReservations] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGifts();
    fetchReservations();
  }, []);

  async function fetchGifts() {
    const res = await fetch("/gifts_from_excel.json");
    const data = await res.json();
    setGifts(data);
  }

  async function fetchReservations() {
    const snapshot = await getDocs(collection(db, "reservations"));
    const map = {};
    snapshot.forEach((docu) => {
      map[docu.data().giftId] = docu.id;
    });
    setReservations(map);
    setLoading(false);
  }

  async function reserveGift(giftId) {
    if (reservations[giftId]) return alert("Этот подарок уже забронирован.");
    await addDoc(collection(db, "reservations"), { giftId });
    fetchReservations();
    alert("Подарок забронирован анонимно!");
  }

  async function cancelReservation(giftId) {
    if (!reservations[giftId]) return;
    await deleteDoc(doc(db, "reservations", reservations[giftId]));
    fetchReservations();
    alert("Бронь отменена.");
  }

  if (loading) return <div className="p-10 text-center text-gray-600">Загрузка...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-sky-50 to-violet-50">
      <header className="text-center py-12">
        <h1 className="text-4xl font-bold">🎁 Вишлист ко дню рождения</h1>
        <p className="text-gray-600 mt-2">Идеи для моих подарков • 11 ноября 2025</p>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-6 md:grid-cols-3">
        {gifts.map((gift) => (
          <div key={gift.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {gift.image && <img src={gift.image} alt={gift.title} className="w-full h-48 object-cover" />}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{gift.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{gift.desc}</p>
              <p className="text-sm text-gray-700 mb-2">{gift.price}</p>
              {gift.link && (
                <a href={gift.link} target="_blank" rel="noreferrer" className="text-violet-600 underline text-sm">
                  Ссылка на подарок
                </a>
              )}
              <div className="mt-4">
                {!reservations[gift.id] ? (
                  <button
                    onClick={() => reserveGift(gift.id)}
                    className="w-full py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition"
                  >
                    Забронировать анонимно
                  </button>
                ) : (
                  <button
                    onClick={() => cancelReservation(gift.id)}
                    className="w-full py-2 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition"
                  >
                    Отменить бронь
                  </button>
                )}
              </div>
              {reservations[gift.id] && (
                <p className="text-xs text-emerald-600 mt-2">Забронировано кем-то анонимно</p>
              )}
            </div>
          </div>
        ))}
      </main>

      <footer className="text-center py-10 text-gray-500 text-sm">
        Сделано с любовью • Firebase Sync • © 2025
      </footer>
    </div>
  );
}
