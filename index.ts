// Способ получения: только два допустимых значения
type DeliveryMethod = "pickup" | "courier";

// Форма заказа
interface Order {
  name: string;              // название товара
  price: number;             // цена одной единицы, руб.
  quantity: number;          // количество
  delivery: DeliveryMethod;  // способ получения
  urgent: boolean;           // срочность
}

const DELIVERY_PRICES: Record<DeliveryMethod, number> = {
  pickup: 0,
  courier: 300,
};

const URGENT_FEE = 500;

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const delivery = DELIVERY_PRICES[order.delivery];
  const urgency = order.urgent ? URGENT_FEE : 0;
  return {
    subtotal,
    delivery,
    urgency,
    total: subtotal + delivery + urgency,
  };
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

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }
  const calc = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${calc.subtotal} | доставка: ${calc.delivery} | ` +
      `срочность: ${calc.urgency} | итого: ${calc.total}`
  );
}

// Проверочные заказы
const stickersOrder: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false,
};

const tshirtOrder: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true,
};

const badgeOrder: Order = {
  name: "Значок",
  price: 150,
  quantity: 0,
  delivery: "pickup",
  urgent: false,
};

const posterOrder: Order = {
  name: "Плакат",
  price: -100,
  quantity: 1,
  delivery: "courier",
  urgent: false,
};

printOrder(stickersOrder);
printOrder(tshirtOrder);
printOrder(badgeOrder);
printOrder(posterOrder);
