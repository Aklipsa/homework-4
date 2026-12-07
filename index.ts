// Способ получения: только два допустимых значения
type DeliveryMethod = "pickup" | "courier";

// Форма заказа
interface Order {
  name: string; // название товара
  price: number; // цена одной единицы, руб.
  quantity: number; // количество
  delivery: DeliveryMethod; // способ получения
  urgent: boolean; // срочность
}

// Результат расчёта одного заказа
interface OrderCalculation {
  subtotal: number; // подытог
  delivery: number; // стоимость доставки
  urgency: number; // доплата за срочность
  total: number; // итог
}

// Тарифы: доставка и доплата за срочность
const DELIVERY_PRICES: Record<DeliveryMethod, number> = {
  pickup: 0,
  courier: 300,
};

const URGENT_FEE = 500;

// Короткая запись для заполнения таблицы сценариев
function makeOrder(
  name: string,
  price: number,
  quantity: number,
  delivery: DeliveryMethod,
  urgent: boolean,
): Order {
  return { name, price, quantity, delivery, urgent };
}

function calculateOrder(order: Order): OrderCalculation {
  const subtotal = order.price * order.quantity;
  const delivery = DELIVERY_PRICES[order.delivery];
  const urgency = order.urgent ? URGENT_FEE : 0;
  return { subtotal, delivery, urgency, total: subtotal + delivery + urgency };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim().length === 0) {
    return "название не может быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

// Строка отчёта по заказу
function formatOrder(order: Order, calc: OrderCalculation): string {
  return (
    `${order.name} | подытог: ${calc.subtotal} | доставка: ${calc.delivery} | ` +
    `срочность: ${calc.urgency} | итого: ${calc.total}`
  );
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }
  console.log(formatOrder(order, calculateOrder(order)));
}

// Проверочные заказы — в порядке строк таблицы задания
const orders: Order[] = [
  makeOrder("Набор стикеров", 250, 4, "pickup", false),
  makeOrder("Футболка", 1200, 2, "courier", true),
  makeOrder("Значок", 150, 0, "pickup", false),
  makeOrder("Плакат", -100, 1, "courier", false),
];

for (const order of orders) {
  printOrder(order);
}
