import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "~/hooks/useCart";
import Modal from "~/components/ui/Modal";
import Button from "~/components/ui/Button";

export function meta() {
  return [{ title: "Оформление заказа | TomYumBar" }];
}

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-lg font-bold text-retro-300 mb-6">Нечего оформлять</h2>
        <Link
          to="/menu"
          className="text-xs text-retro-200 border-b border-retro-200 hover:text-retro-300"
        >
          Перейти в меню
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert("Заполните имя и телефон");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsModalOpen(true);
    }, 2000);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-retro-200 mb-8 text-center">
        Оформление заказа
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-retro-300 text-xs mb-2">Ваше имя *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-retro-800 border-2 border-retro-600 text-retro-200 px-4 py-3 text-xs focus:outline-none focus:border-retro-300 font-bold"
            placeholder="Иван Иванов"
          />
        </div>
        <div>
          <label className="block text-retro-300 text-xs mb-2">Телефон *</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full bg-retro-800 border-2 border-retro-600 text-retro-200 px-4 py-3 text-xs focus:outline-none focus:border-retro-300 font-bold"
            placeholder="+7 (923) 182-28-88"
          />
        </div>
        <div>
          <label className="block text-retro-300 text-xs mb-2">Комментарий к заказу</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-retro-800 border-2 border-retro-600 text-retro-200 px-4 py-3 text-xs focus:outline-none focus:border-retro-300 font-bold"
            rows={3}
            placeholder="Пожелания, аллергии..."
          />
        </div>
        <div>
          <label className="block text-retro-300 text-xs mb-2">Способ оплаты</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-retro-200">
              <input
                type="radio"
                value="card"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
              />
              Картой онлайн
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs text-retro-200">
              <input
                type="radio"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={() => setPaymentMethod("cash")}
              />
              Наличными
            </label>
          </div>
        </div>
        <div className="bg-retro-800 border-2 border-retro-600 p-5">
          <h3 className="font-bold text-retro-200 text-xs mb-3">Ваш заказ:</h3>
          {items.map((item) => (
            <div
              key={item.menuItem.id}
              className="flex justify-between text-xs text-retro-300 py-1"
            >
              <span>{item.menuItem.name} × {item.quantity}</span>
              <span>{item.menuItem.price * item.quantity} ₽</span>
            </div>
          ))}
          <div className="border-t border-retro-600 mt-3 pt-3 flex justify-between font-bold text-sm text-retro-200">
            <span>Итого:</span>
            <span>{totalAmount} ₽</span>
          </div>
        </div>
        <Button
          type="submit"
          disabled={isProcessing}
          className="w-full py-4"
        >
          {isProcessing ? "Обработка..." : "Оплатить заказ"}
        </Button>
      </form>
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Заказ оформлен!"
      >
        <div className="text-center py-4">
          <p className="text-xs text-retro-200 mb-2">Спасибо, {name}!</p>
          <p className="text-xs text-retro-300 mb-6 leading-loose">
            Ваш заказ на сумму {totalAmount} ₽ принят.
            Мы свяжемся с вами по телефону {phone}.
          </p>
          <Button onClick={handleCloseModal} className="w-full">
            На главную
          </Button>
        </div>
      </Modal>
    </div>
  );
}