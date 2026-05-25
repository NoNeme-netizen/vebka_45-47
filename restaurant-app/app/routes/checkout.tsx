// Импортируем хуки React: useState для хранения состояния формы, FormEvent для типизации события отправки
import { useState, type FormEvent } from "react";
// Импортируем Link для навигации и useNavigate для программного редиректа
import { Link, useNavigate } from "react-router";
// Импортируем хук корзины для доступа к товарам, сумме и очистке
import { useCart } from "~/hooks/useCart";
// Импортируем модальное окно для отображения успешного заказа
import Modal from "~/components/ui/Modal";
// Импортируем переиспользуемый компонент кнопки
import Button from "~/components/ui/Button";

// Мета-теги для страницы оформления заказа
export function meta() {
  return [{ title: "Оформление заказа | TomYumBar" }];
}

// Главный компонент страницы оформления заказа
export default function CheckoutPage() {
  // Получаем данные из корзины: товары, общую сумму и функцию очистки
  const { items, totalAmount, clearCart } = useCart();
  // Хук для программной навигации (редирект после оформления)
  const navigate = useNavigate();

  // Состояния формы заказа
  const [name, setName] = useState("");           // Имя клиента
  const [phone, setPhone] = useState("");         // Телефон клиента
  const [comment, setComment] = useState("");     // Комментарий к заказу
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card"); // Способ оплаты
  const [isModalOpen, setIsModalOpen] = useState(false);   // Видимость модального окна
  const [isProcessing, setIsProcessing] = useState(false); // Флаг обработки платежа

  // Проверка: если корзина пуста, показываем сообщение и ссылку на меню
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

  // Обработчик отправки формы
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Отменяем стандартную отправку формы (перезагрузку страницы)
    
    // Простая валидация: имя и телефон не должны быть пустыми или состоять из пробелов
    if (!name.trim() || !phone.trim()) {
      alert("Заполните имя и телефон"); // В реальном проекте лучше использовать более дружелюбное уведомление
      return;
    }
    
    // Имитация отправки заказа на сервер (2 секунды)
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);      // Завершаем "обработку"
      setIsModalOpen(true);       // Показываем модальное окно с подтверждением
    }, 2000);
  };

  // Обработчик закрытия модального окна
  const handleCloseModal = () => {
    setIsModalOpen(false); // Закрываем модалку
    clearCart();           // Очищаем корзину (заказ оформлен)
    navigate("/");         // Редирект на главную страницу
  };

  // Основной рендеринг формы оформления заказа
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-retro-200 mb-8 text-center">
        Оформление заказа
      </h1>
      
      {/* Форма с полями ввода данных клиента */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Поле "Имя" */}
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
        
        {/* Поле "Телефон" */}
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
        
        {/* Поле "Комментарий" (опционально) */}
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
        
        {/* Радио-кнопки выбора способа оплаты */}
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
        
        {/* Блок с деталями заказа: список товаров с ценами и итоговая сумма */}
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
        
        {/* Кнопка отправки заказа */}
        <Button
          type="submit"
          disabled={isProcessing}  // Блокируем кнопку во время "обработки"
          className="w-full py-4"
        >
          {isProcessing ? "Обработка..." : "Оплатить заказ"}
        </Button>
      </form>
      
      {/* Модальное окно с подтверждением успешного заказа */}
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